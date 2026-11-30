

(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const r6 = (v) => +(+v).toFixed(6);
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

const F = (a, b) => { const g = gcd(a, b), p = a / g, q = b / g; return q === 1 ? String(p) : "\\frac{" + p + "}{" + q + "}"; };
const FS = (a, b) => (gcd(a, b) > 1 ? "\\frac{" + a + "}{" + b + "} = " + F(a, b) : F(a, b));
const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
const Qv = (q, value, sol, o = {}) => { const x = { q, spec: { kind: "value", value }, sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx }; if (o.fig) x.fig = o.fig; return x; };
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const FA = " (fraction acceptée)";


const tree = (a, b, la, lb) => {
const W = 300, H = 30 + Math.min(a * b, 12) * 13, sa = Math.min(a, 4), sb = Math.min(b, 3);
let g = '<circle cx="20" cy="' + H / 2 + '" r="4" class="f-dot"/>', y = 0;
const tot = sa * sb, step = (H - 20) / tot;
for (let i = 0; i < sa; i++) {
const yi = 10 + step * (i * sb + (sb - 1) / 2) + step / 2;
g += '<line x1="20" y1="' + H / 2 + '" x2="120" y2="' + yi + '" class="f-line"/><circle cx="120" cy="' + yi + '" r="3" class="f-dot"/>';
for (let j = 0; j < sb; j++) { y = 10 + step * (i * sb + j) + step / 2; g += '<line x1="120" y1="' + yi + '" x2="220" y2="' + y + '" class="f-line"/><circle cx="220" cy="' + y + '" r="3" class="f-dot"/>'; }
}
const txt = (x, yy, s) => '<text x="' + x + '" y="' + yy + '" class="f-txt" text-anchor="middle" font-size="11">' + s + "</text>";
g += txt(120, H - 2, la + (a > sa ? " (…)" : "")) + txt(222, H - 2, lb + (b > sb ? " (…)" : ""));
return '<svg viewBox="0 0 ' + W + " " + (H + 6) + '" role="img" aria-label="arbre de choix" class="fig">' + g + "</svg>";
};


const DN = {
1: [
() => { const x = pk([["Un restaurant propose", "entrées", "plats", "desserts", "menus différents (entrée, plat, dessert)", "menu"], ["Pour t'habiller, tu as", "pantalons", "t-shirts", "paires de baskets", "tenues différentes (un de chaque)", "tenue"], ["Une pizzeria propose", "pâtes", "sauces", "garnitures", "pizzas différentes (une pâte, une sauce, une garniture)", "pizza"]]),
a = R.int(2, 5), b = R.int(3, 6), c = R.int(2, 4), n = a * b * c;
return Qv(x[0] + " " + M(a) + " " + x[1] + ", " + M(b) + " " + x[2] + " et " + M(c) + " " + x[3] + ". Combien de " + x[4] + " peut-on composer ?", n,
"Arbre : " + M(a + " \\cdot " + b + " \\cdot " + c + " = " + n) + ".",
{ ctx: x[5], guide: [GS("Nombre de choix pour les deux premiers éléments (" + x[1] + " et " + x[2] + ") ?", a * b, M(a + " \\cdot " + b + " = " + a * b) + "."), GS("Avec les " + x[3] + " ?", n, M(a * b + " \\cdot " + c + " = " + n) + ".")],
traps: [TR(a + b + c, "On ne les additionne pas : chaque choix se combine avec tous les autres (arbre), on multiplie."), TR(a * b, "N'oublie pas le 3e choix (" + x[3] + ").")] }); },
() => { const n = pk([4, 5, 6, 10]), k = pk([3, 4]), v = n ** k, x = pk([["Un cadenas a " + M(k) + " molettes portant chacune les chiffres de " + M(1) + " à " + M(n), "cadenas"], ["Un code secret est formé de " + M(k) + " symboles, chacun choisi parmi " + M(n) + " (on peut répéter)", "code"]]);
if (n === 10 && k === 4) return null;
return Qv(x[0] + ". Combien de codes différents existe-t-il ?", v, M(Array(k).fill(n).join(" \\cdot ") + " = " + n + "^" + k + " = " + v) + " codes.",
{ ctx: x[1], guide: [GS("Nombre de choix pour chaque position ?", n, M(n) + " (on peut répéter)."), GS("Nombre de codes : " + M(n + "^" + k) + " = ?", v, M(v) + ".")],
traps: [TR(n * k, "On ne multiplie pas par le nombre de molettes : chaque molette multiplie les possibilités par " + n + "."), TR(k ** n, "C'est " + n + "^" + k + " : " + k + " positions, " + n + " choix chacune.")] }); },
() => { const a = R.int(2, 4), b = R.int(3, 5), x = pk([["Pour aller de A à B, il y a " + M(a) + " chemins ; de B à C, il y a " + M(b) + " chemins. Combien de trajets différents de A à C passant par B ?", "chemins", "A → B", "B → C", "trajet"], ["Une glace : on choisit un cornet parmi " + M(a) + " et un parfum parmi " + M(b) + ". Combien de glaces différentes ?", "glaces", "cornet", "parfum", "glace"]]);
return Qv(x[0], a * b, M(a + " \\cdot " + b + " = " + a * b) + " " + x[1] + ".",
{ ctx: x[4], guide: [GS("Chaque choix de la 1re étape se combine avec chaque choix de la 2e : on multiplie. " + M(a + " \\cdot " + b) + " = ?", a * b, M(a * b) + ".")], traps: [TR(a + b, "Chaque choix de la 1re étape se combine avec chaque choix de la 2e : on multiplie.")] }); },
],
2: [
() => { const n = R.int(6, 12), v = n * (n - 1) * (n - 2);
return Qv(M(n) + " coureurs participent à une course. Combien de podiums différents (or, argent, bronze) sont possibles ?", v, M(n + " \\cdot " + (n - 1) + " \\cdot " + (n - 2) + " = " + v) + " (un coureur ne peut pas avoir deux médailles).",
{ ctx: "podium", guide: [GS("Choix pour l'or ?", n, M(n) + "."), GS("Pour l'argent (l'or est déjà pris) ?", n - 1, M(n - 1) + "."), GS("Podiums : " + M(n + " \\cdot " + (n - 1) + " \\cdot " + (n - 2)) + " = ?", v, M(v) + ".")],
traps: [TR(n ** 3, "Sans répétition : un coureur déjà médaillé ne peut plus l'être, le nombre de choix diminue."), TR(3 * n, "On multiplie les choix à chaque étape.")] }); },
() => { const n = R.int(18, 26), v = n * (n - 1);
return Qv("Une classe de " + M(n) + " élèves élit un délégué et un suppléant (deux personnes différentes). Combien de choix sont possibles ?", v, M(n + " \\cdot " + (n - 1) + " = " + v) + ".",
{ ctx: "election", guide: [GS("Choix du délégué ?", n, M(n) + "."), GS("Choix du suppléant ?", n - 1, M(n - 1) + "."), GS("Total ?", v, M(v) + ".")],
traps: [TR(n * n, "Le suppléant est une autre personne : il reste " + (n - 1) + " choix."), TR(v / 2, "Délégué et suppléant sont des rôles différents : l'ordre compte, on ne divise pas par 2.")] }); },
() => { const k = R.int(4, 6), f = [1, 1, 2, 6, 24, 120, 720][k], x = pk([["livres différents sur une étagère", "livres"], ["amis dans une file d'attente", "file"], ["coureurs d'un relais (ordre de passage)", "relais"]]);
return Qv("De combien de façons peut-on ranger " + M(k) + " " + x[0] + " ?", f, M(Array.from({ length: k }, (_, i) => k - i).join(" \\cdot ") + " = " + f) + ".",
{ ctx: x[1], guide: [GS("Choix pour la 1re place ?", k, M(k) + "."), GS("Pour la 2e place ?", k - 1, M(k - 1) + "."), GS("Total " + M(Array.from({ length: k }, (_, i) => k - i).join(" \\cdot ")) + " = ?", f, M(f) + ".")],
traps: [TR(k * k, "À chaque place, il reste une possibilité de moins."), TR(k ** k, "Un même objet ne peut pas occuper deux places.")] }); },
() => { const n = pk([5, 6, 7, 8, 9]), v = n * (n - 1) * (n - 2);
return Qv("Un code de " + M(3) + " chiffres utilise les chiffres de " + M(1) + " à " + M(n) + ", tous différents. Combien de codes sont possibles ?", v, M(n + " \\cdot " + (n - 1) + " \\cdot " + (n - 2) + " = " + v) + ".",
{ ctx: "code-diff", guide: [GS("Choix du 1er chiffre ?", n, M(n) + "."), GS("Du 2e (différent du 1er) ?", n - 1, M(n - 1) + "."), GS("Total ?", v, M(v) + ".")],
traps: [TR(n ** 3, "Les chiffres sont tous différents : le nombre de choix diminue."), TR(v / 6, "Ici, l'ordre compte (123 et 321 sont deux codes différents).")] }); },
],
3: [
() => { const n = R.int(6, 15), v = (n * (n - 1)) / 2;
return Qv(M(n) + " personnes se serrent toutes la main une fois. Combien de poignées de main y a-t-il ?", v, "Chacun serre " + M(n - 1) + " mains ; chaque poignée est comptée deux fois : " + M("\\frac{" + n + " \\cdot " + (n - 1) + "}{2} = " + v) + ".",
{ ctx: "poignees", guide: [GS("Combien de mains serre chaque personne ?", n - 1, M(n - 1) + "."), GS(M(n + " \\cdot " + (n - 1)) + " compte chaque poignée deux fois. Total ?", v, M(v) + ".")],
traps: [TR(n * (n - 1), "Une poignée entre A et B est la même que entre B et A : divise par 2."), TR(n * n, "On ne se serre pas la main à soi-même.")] }); },
() => { const n = R.int(6, 12), v = (n * (n - 3)) / 2;
return Qv("Combien de diagonales a un polygone convexe à " + M(n) + " côtés ?", v, "De chaque sommet partent " + M(n - 3) + " diagonales ; chacune est comptée deux fois : " + M("\\frac{" + n + " \\cdot " + (n - 3) + "}{2} = " + v) + ".",
{ ctx: "diagonales", guide: [GS("Depuis un sommet, combien de diagonales (pas vers lui-même ni ses 2 voisins) ?", n - 3, M(n - 3) + "."), GS("Total (chaque diagonale comptée deux fois) ?", v, M(v) + ".")],
traps: [TR(n * (n - 3), "Chaque diagonale a deux extrémités : elle est comptée deux fois."), TR((n * (n - 1)) / 2, "Les côtés ne sont pas des diagonales.")] }); },
() => { const n = R.int(5, 12), ar = R.rand() < 0.5, v = ar ? n * (n - 1) : (n * (n - 1)) / 2;
return Qv("Un tournoi réunit " + M(n) + " équipes. Chaque équipe rencontre chacune des autres " + (ar ? "deux fois (match aller et match retour)" : "une seule fois") + ". Combien de matchs faut-il organiser ?", v,
M("\\frac{" + n + " \\cdot " + (n - 1) + "}{2} = " + (n * (n - 1)) / 2) + " paires d'équipes" + (ar ? ", deux matchs chacune : " + M(v) : "") + ".",
{ ctx: ar ? "tournoi-ar" : "tournoi", guide: [GS("Nombre de paires d'équipes ?", (n * (n - 1)) / 2, M("\\frac{" + n + " \\cdot " + (n - 1) + "}{2} = " + (n * (n - 1)) / 2) + "."), GS("Nombre de matchs ?", v, M(v) + ".")],
traps: [TR(ar ? (n * (n - 1)) / 2 : n * (n - 1), ar ? "Chaque paire joue deux fois." : "Le match A contre B est le même que B contre A."), TR(n * n, "Une équipe ne joue pas contre elle-même.")] }); },
() => { const n = pk([5, 6, 8, 10]), all = n ** 3, diff = n * (n - 1) * (n - 2), v = all - diff;
return Qv("Codes de " + M(3) + " chiffres choisis parmi " + M(n) + " (répétition permise). Combien de codes contiennent au moins deux chiffres identiques ?", v,
"Tous : " + M(n + "^3 = " + all) + " ; tous différents : " + M(n + " \\cdot " + (n - 1) + " \\cdot " + (n - 2) + " = " + diff) + " ; au moins une répétition : " + M(all + " - " + diff + " = " + v) + ".",
{ ctx: "complement", guide: [GS("Nombre total de codes ?", all, M(n + "^3 = " + all) + "."), GS("Codes aux chiffres tous différents ?", diff, M(diff) + "."), GS("Au moins une répétition (le reste) ?", v, M(v) + ".")],
traps: [TR(diff, "Ça, ce sont les codes sans répétition ; on demande le reste."), TR(all, "Il faut retirer les codes aux chiffres tous différents.")] }); },
],
};


const PB = {
1: [
() => { const c = { rouges: R.int(2, 6), bleues: R.int(2, 6), vertes: R.int(1, 4) }, n = c.rouges + c.bleues + c.vertes, col = pk(["rouges", "bleues", "vertes"]), f = c[col];
return Qv("Une urne contient " + M(c.rouges) + " boules rouges, " + M(c.bleues) + " bleues et " + M(c.vertes) + " vertes. On tire une boule au hasard. Quelle est la probabilité qu'elle soit " + col.slice(0, -1) + " ?" + FA, f / n,
"Cas favorables sur cas possibles : " + M(FS(f, n)) + ".",
{ ctx: "urne", guide: [GS("Nombre de boules en tout (cas possibles) ?", n, M(n) + "."), GS("Probabilité" + FA + " ?", f / n, M(FS(f, n)) + ".")],
traps: [TR(f / (n - f), "On divise par le nombre TOTAL de boules, pas par les autres."), TR(1 / 3, "Les couleurs n'ont pas la même chance : il y a plus de boules de certaines couleurs.")] }); },
() => { const fc = pk([6, 8, 12, 20]), ev = pk([["un nombre pair", (k) => k % 2 === 0, "pair"], ["un multiple de 3", (k) => k % 3 === 0, "mult3"], ["un nombre premier", (k) => [2, 3, 5, 7, 11, 13, 17, 19].includes(k), "premier"], ["un nombre supérieur à 4", (k) => k > 4, "sup4"]]);
const fav = Array.from({ length: fc }, (_, i) => i + 1).filter(ev[1]), f = fav.length;
if (f * 2 === fc && ev[2] === "pair" && fc === 6) return null;
return Qv("On lance un dé équilibré à " + M(fc) + " faces numérotées de " + M(1) + " à " + M(fc) + ". Quelle est la probabilité d'obtenir " + ev[0] + " ?" + FA, f / fc,
"Cas favorables : " + fav.join(", ") + " (" + f + ") sur " + fc + " : " + M(FS(f, fc)) + ".",
{ ctx: "de-" + ev[2], guide: [GS("Combien de faces conviennent ?", f, fav.join(", ") + " : " + M(f) + "."), GS("Probabilité" + FA + " ?", f / fc, M(FS(f, fc)) + ".")],
traps: [TR(f / 6, "Ce dé a " + fc + " faces, pas 6."), TR(1 / fc, "Plusieurs faces conviennent : compte-les toutes.")] }); },
() => { const w = pk(["MATHEMATIQUES", "PROBABILITE", "GENEVE", "STATISTIQUE", "ALGEBRE", "GEOMETRIE"]), voy = [...w].filter((c) => "AEIOUY".includes(c)).length, n = w.length;
return Qv("On écrit chaque lettre du mot " + w + " sur un carton, et on tire un carton au hasard. Quelle est la probabilité de tirer une voyelle ?" + FA, voy / n,
M(voy) + " voyelles sur " + M(n) + " lettres : " + M(FS(voy, n)) + ".",
{ ctx: "mot", guide: [GS("Nombre de cartons ?", n, M(n) + "."), GS("Nombre de voyelles (avec les répétitions) ?", voy, M(voy) + "."), GS("Probabilité" + FA + " ?", voy / n, M(FS(voy, n)) + ".")],
traps: [TR(6 / 26, "On tire parmi les lettres du mot, pas parmi l'alphabet."), TR(voy / (n - voy), "Favorables sur TOUS les cas possibles.")] }); },
() => { const n = pk([20, 25, 40, 50, 100, 200]), g = R.int(2, Math.floor(n / 4)), x = pk([["Une tombola compte " + M(n) + " billets, dont " + M(g) + " gagnants. Tu achètes un billet. Quelle est la probabilité de ne PAS gagner ?", "tombola"], ["Dans un lot de " + M(n) + " ampoules, " + M(g) + " sont défectueuses. On en prend une au hasard. Quelle est la probabilité qu'elle fonctionne ?", "ampoules"]]);
return Qv(x[0] + FA, (n - g) / n, "Événement contraire : " + M("1 - " + F(g, n) + " = " + F(n - g, n)) + ".",
{ ctx: x[1], guide: [GS("Probabilité de l'événement contraire" + FA + " ?", g / n, M(FS(g, n)) + "."), GS("Donc la probabilité cherchée " + M("1 - p") + " ?", (n - g) / n, M(F(n - g, n)) + ".")],
traps: [TR(g / n, "Ça, c'est la probabilité de l'événement contraire ; on demande l'autre."), TR(1 - 1 / g, "Utilise 1 − (cas contraires ÷ total).")] }); },
],
2: [
() => { const s = pk([3, 4, 5, 6, 8, 9, 10, 11]), c = 6 - Math.abs(7 - s);
return Qv("On lance deux dés équilibrés et on additionne les points. Quelle est la probabilité d'obtenir " + M(s) + " ?" + FA, c / 36,
"Tableau 6 × 6 : " + M(c) + " cases donnent " + M(s) + " sur 36 : " + M(FS(c, 36)) + ".",
{ ctx: "somme", guide: [GS("Nombre d'issues (tableau 6 × 6) ?", 36, M(36) + "."), GS("Nombre de couples de somme " + s + " ?", c, M(c) + "."), GS("Probabilité" + FA + " ?", c / 36, M(FS(c, 36)) + ".")],
traps: [TR(1 / 11, "Les sommes 2 à 12 n'ont pas toutes la même chance (7 se fait de 6 façons, 2 d'une seule)."), TR(Math.ceil(c / 2) / 36, "(1 ; 2) et (2 ; 1) sont deux issues différentes.")] }); },
() => { const [p, c] = pk([[6, 4], [12, 4], [4, 3], [8, 2], [24, 2], [18, 2], [10, 2]]);
return Qv("On lance deux dés équilibrés et on multiplie les points. Quelle est la probabilité que le produit vaille " + M(p) + " ?" + FA, c / 36,
M(c) + " cases sur 36 donnent " + M(p) + " : " + M(FS(c, 36)) + ".",
{ ctx: "produit", guide: [GS("Nombre de couples (dé 1 ; dé 2) de produit " + p + " ?", c, M(c) + "."), GS("Probabilité" + FA + " ?", c / 36, M(FS(c, 36)) + ".")],
traps: [TR(Math.ceil(c / 2) / 36, "Compte (a ; b) et (b ; a) séparément."), TR(c / 12, "Il y a 36 issues, pas 12.")] }); },
() => { const k = pk([3, 4]), m = R.int(1, k - 1), C = [1, k, (k * (k - 1)) / 2, k === 3 ? 1 : 4, 1][m], tot = 2 ** k;
return Qv("On lance " + M(k) + " pièces équilibrées. Quelle est la probabilité d'obtenir exactement " + M(m) + " fois pile ?" + FA, C / tot,
M(tot) + " issues (arbre) ; " + M(C) + " contiennent exactement " + m + " pile : " + M(FS(C, tot)) + ".",
{ ctx: "pieces", guide: [GS("Nombre d'issues (" + M("2^" + k) + ") ?", tot, M(tot) + "."), GS("Combien d'issues ont exactement " + m + " pile ?", C, M(C) + "."), GS("Probabilité" + FA + " ?", C / tot, M(FS(C, tot)) + ".")],
traps: [TR(1 / (k + 1), "Les nombres de piles (0 à " + k + ") ne sont pas équiprobables."), TR(1 / tot, "Plusieurs issues conviennent (la position des piles varie).")] }); },
() => { const r = R.int(2, 5), b = R.int(2, 6), n = r + b;
return Qv("Une urne contient " + M(r) + " boules rouges et " + M(b) + " bleues. On tire une boule, on la remet, puis on en tire une deuxième. Quelle est la probabilité d'obtenir deux rouges ?" + FA, (r * r) / (n * n),
"Avec remise : " + M("\\frac{" + r + "}{" + n + "} \\cdot \\frac{" + r + "}{" + n + "} = " + FS(r * r, n * n)) + ".",
{ ctx: "remise", guide: [GS("Probabilité d'une rouge au 1er tirage" + FA + " ?", r / n, M(FS(r, n)) + "."), GS("Deux rouges (on multiplie sur l'arbre)" + FA + " ?", (r * r) / (n * n), M(FS(r * r, n * n)) + ".")],
traps: [TR((2 * r) / n, "Sur un arbre, on multiplie les probabilités le long d'un chemin."), TR((r * (r - 1)) / (n * (n - 1)), "La boule est remise : le 2e tirage se fait avec la même urne.")] }); },
],
3: [
() => { const r = R.int(3, 6), b = R.int(2, 5), n = r + b;
return Qv("Une urne contient " + M(r) + " boules rouges et " + M(b) + " vertes. On tire deux boules sans remise. Quelle est la probabilité d'obtenir deux boules rouges ?" + FA, (r * (r - 1)) / (n * (n - 1)),
M("\\frac{" + r + "}{" + n + "} \\cdot \\frac{" + (r - 1) + "}{" + (n - 1) + "} = " + FS(r * (r - 1), n * (n - 1))) + ".",
{ ctx: "sans-remise-rr", guide: [GS("1re rouge" + FA + " ?", r / n, M(FS(r, n)) + "."), GS("2e rouge sachant la 1re rouge (il reste " + (n - 1) + " boules)" + FA + " ?", (r - 1) / (n - 1), M(FS(r - 1, n - 1)) + "."), GS("Deux rouges" + FA + " ?", (r * (r - 1)) / (n * (n - 1)), M(FS(r * (r - 1), n * (n - 1))) + ".")],
traps: [TR((r * r) / (n * n), "Sans remise : au 2e tirage, il reste une rouge et une boule de moins."), TR((r / n) + ((r - 1) / (n - 1)), "Le long d'un chemin de l'arbre, on multiplie.")] }); },
() => { const r = R.int(2, 6), b = R.int(2, 5), n = r + b, v = (2 * r * b) / (n * (n - 1));
return Qv("Une urne contient " + M(r) + " boules rouges et " + M(b) + " vertes. On tire deux boules sans remise. Quelle est la probabilité d'obtenir une boule de chaque couleur ?" + FA, v,
"Rouge puis verte ou verte puis rouge : " + M("2 \\cdot \\frac{" + r + " \\cdot " + b + "}{" + n + " \\cdot " + (n - 1) + "} = " + FS(2 * r * b, n * (n - 1))) + ".",
{ ctx: "sans-remise-rv", guide: [GS("Rouge puis verte" + FA + " ?", (r * b) / (n * (n - 1)), M("\\frac{" + r + "}{" + n + "} \\cdot \\frac{" + b + "}{" + (n - 1) + "} = " + FS(r * b, n * (n - 1))) + "."), GS("Verte puis rouge : même valeur. Total" + FA + " ?", v, M(FS(2 * r * b, n * (n - 1))) + ".")],
traps: [TR((r * b) / (n * (n - 1)), "Il y a deux chemins : rouge-verte ET verte-rouge."), TR((2 * r * b) / (n * n), "Sans remise : le 2e tirage se fait parmi " + (n - 1) + " boules.")] }); },
() => { const r = R.int(3, 6), b = R.int(2, 5), n = r + b, num = r * (r - 1) + b * (b - 1), den = n * (n - 1);
if (r === b) return null;
return Qv("Une urne contient " + M(r) + " boules rouges et " + M(b) + " bleues. On tire deux boules sans remise. Quelle est la probabilité d'obtenir deux boules de la même couleur ?" + FA, num / den,
"Deux rouges ou deux bleues : " + M("\\frac{" + r * (r - 1) + " + " + b * (b - 1) + "}{" + den + "} = " + FS(num, den)) + ".",
{ ctx: "meme-couleur", guide: [GS("Deux rouges" + FA + " ?", (r * (r - 1)) / den, M(FS(r * (r - 1), den)) + "."), GS("Deux bleues" + FA + " ?", (b * (b - 1)) / den, M(FS(b * (b - 1), den)) + "."), GS("Total" + FA + " ?", num / den, M(FS(num, den)) + ".")],
traps: [TR((r * (r - 1)) / den, "N'oublie pas le cas « deux bleues »."), TR((r * r + b * b) / (n * n), "Sans remise : le dénominateur est " + n + " · " + (n - 1) + ".")] }); },
() => { const x = pk([["On lance deux dés équilibrés. Quelle est la probabilité d'obtenir au moins un 6 ?", 25, 36, "aucun 6 : " + M("\\frac{5}{6} \\cdot \\frac{5}{6} = \\frac{25}{36}"), "de2"], ["On lance trois pièces équilibrées. Quelle est la probabilité d'obtenir au moins une fois pile ?", 1, 8, "aucun pile : " + M("\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}"), "pieces3"], ["On lance trois dés équilibrés. Quelle est la probabilité d'obtenir au moins un 6 ?", 125, 216, "aucun 6 : " + M("\\left(\\frac{5}{6}\\right)^3 = \\frac{125}{216}"), "de3"]]);
const v = 1 - x[1] / x[2];
return Qv(x[0] + FA, v, "Contraire de « au moins un » = « aucun » ; " + x[3] + ", donc " + M("1 - " + F(x[1], x[2]) + " = " + F(x[2] - x[1], x[2])) + ".",
{ ctx: "au-moins-" + x[4], guide: [GS("Probabilité de l'événement contraire (« aucun »)" + FA + " ?", x[1] / x[2], x[3] + "."), GS("Au moins un : " + M("1 - p") + FA + " ?", v, M(F(x[2] - x[1], x[2])) + ".")],
traps: [TR(x[1] / x[2], "Ça, c'est « aucun » ; on demande le contraire."), TR(x[4] === "de2" ? 2 / 6 : x[4] === "de3" ? 3 / 6 : 1 / 2, "On n'additionne pas les probabilités de chaque lancer : passe par le contraire.")] }); },
],
};

const PROBS = {
denombr: [
() => P("Un digicode a 4 touches (A, B, C, D) ; le code a 3 lettres.", [["a) Nombre de codes (répétition permise)", 64], ["b) Nombre de codes aux lettres toutes différentes", 24], ["c) Nombre de codes avec au moins une lettre répétée", 40]], ["Chaque position : 4 choix.", "Sans répétition : 4 · 3 · 2 ; puis le reste."], "a) " + M("4^3 = 64") + " ; b) " + M("4 \\cdot 3 \\cdot 2 = 24") + " ; c) " + M("64 - 24 = 40") + "."),
() => P("Un club de 10 membres organise son assemblée.", [["a) Nombre de façons d'élire un président et un secrétaire", 90], ["b) Nombre de poignées de main si chacun salue tout le monde", 45], ["c) Nombre de matchs d'un tournoi aller-retour entre les membres", 90]], ["Rôles différents : l'ordre compte.", "Poignées : chaque paire une fois, on divise par 2."], "a) " + M("10 \\cdot 9 = 90") + " ; b) " + M("\\frac{10 \\cdot 9}{2} = 45") + " ; c) " + M("45 \\cdot 2 = 90") + "."),
],
proba: [
() => P("Une urne contient 5 boules rouges et 3 vertes. On tire deux boules sans remise." + FA, [["a) P(deux rouges)", 20 / 56], ["b) P(deux vertes)", 6 / 56], ["c) P(une de chaque couleur)", 30 / 56]], ["Arbre : 5/8 puis 4/7 pour deux rouges.", "c) = 1 − a) − b)."], "a) " + M("\\frac{5}{8} \\cdot \\frac{4}{7} = \\frac{5}{14}") + " ; b) " + M("\\frac{3}{8} \\cdot \\frac{2}{7} = \\frac{3}{28}") + " ; c) " + M("1 - \\frac{5}{14} - \\frac{3}{28} = \\frac{15}{28}") + "."),
() => P("On lance deux dés équilibrés et on additionne les points." + FA, [["a) P(somme = 7)", 6 / 36], ["b) P(somme ≥ 10)", 6 / 36], ["c) P(somme ≠ 7)", 30 / 36]], ["Tableau 6 × 6 : 36 issues.", "c) contraire de a)."], "a) " + M("\\frac{6}{36} = \\frac{1}{6}") + " ; b) 10 : 3, 11 : 2, 12 : 1, soit " + M("\\frac{6}{36} = \\frac{1}{6}") + " ; c) " + M("1 - \\frac{1}{6} = \\frac{5}{6}") + "."),
],
};


PB[2].push(() => { const s = R.pick([4, 5]), w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]), A = [2, 4, 6], Bv = [1, 2, 3, 4, 5, 6].filter((x) => x >= s), U = [...new Set([...A, ...Bv])].sort((x, y) => x - y);
return Qv("On lance un dé équilibré à 6 faces. " + w + " calcule la probabilité d'obtenir un nombre pair <b>ou</b> au moins " + s + " : « " + M("\\frac{3}{6} + \\frac{" + Bv.length + "}{6} = \\frac{" + (3 + Bv.length) + "}{6}") + " ». Trouve l'erreur, puis donne la bonne probabilité (fraction).", U.length / 6,
"Erreur : " + A.filter((x) => x >= s).join(" et ") + (A.filter((x) => x >= s).length > 1 ? " sont" : " est") + " à la fois pair" + (A.filter((x) => x >= s).length > 1 ? "s" : "") + " et au moins " + s + " : " + w + " les a comptés deux fois. Issues favorables : " + U.join(", ") + ", soit " + M("\\frac{" + U.length + "}{6} = " + frac(U.length, 6)) + ".",
{ ctx: "erreur", guide: [GS("Liste les issues paires ou au moins " + s + ", sans répéter : combien y en a-t-il ?", U.length, U.join(", ") + "."), GS("Probabilité ?", U.length / 6, M(frac(U.length, 6)) + ".")],
traps: [TRAP((3 + Bv.length) / 6, "C'est le calcul de " + w + " : les issues communes aux deux événements sont comptées deux fois.")] }); });
const ALL = { denombr: DN, proba: PB };
globalThis.PRB_BASE = ALL;
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
denombr: "Fais un arbre : on multiplie le nombre de choix à chaque étape. Sans répétition, le nombre de choix diminue ; pour des paires (poignées de main), on divise par 2.",
proba: "P = cas favorables ÷ cas possibles. Sur un arbre, on multiplie le long d'un chemin et on additionne les chemins. « Au moins un » : passe par le contraire.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
denombr: ["Dénombrer avec un arbre, codes", "Dénombrer sans répétition", "Paires, diagonales, complément"],
proba: ["Probabilité simple, contraire", "Deux dés, pièces, avec remise", "Sans remise, au moins un"],
});
})();


(function () {
if (typeof VARX === "undefined") return;
for (const id of ["denombr", "proba"]) for (const lv of [1, 2, 3]) {
const f = () => (typeof PRB11 === "function" ? PRB11(id, lv) : null); f.co = [11]; f.only = true;
VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]);
}
})();




(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const sh = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dsum = (n) => String(n).split("").reduce((s, c) => s + +c, 0);
const lst = (ns) => ns.map((n) => M(n)).join(" ; ");
const inf = (v) => (v === Infinity ? "+\\infty" : v === -Infinity ? "-\\infty" : String(v));

const IT = (ivs) => ivs.map(([a, ac, b, bc]) => (ac ? "[" : "]") + inf(a) + " \\,;\\, " + inf(b) + (bc ? "]" : "[")).join(" \\cup ");
const RM = (vals) => "\\mathbb{R} \\setminus \\{" + vals.join(" \\,;\\, ") + "\\}";
const sans = (vals) => { const v = [...vals].sort((a, b) => a - b), out = []; let lo = -Infinity; for (const x of v) { out.push([lo, false, x, false]); lo = x; } out.push([lo, false, Infinity, false]); return out; };
const xm = (r) => (r === 0 ? "x" : r > 0 ? "x - " + r : "x + " + -r);
const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? (b < 0 ? " - " + -b : " + " + b) : "");
const tri = (b, c) => "x^2" + (b ? (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" : "") + (c ? (c < 0 ? " - " : " + ") + Math.abs(c) : "");

const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { const c = SolSet.show(tr.spec.ivs, false);
try { if (seen.has(c) || tr.spec.kind !== spec.kind || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status !== "wrong") return false; } catch (e) { return false; }
seen.add(c); return true; }
return isFinite(tr.v) && Math.abs(tr.v - spec.value) > 1e-9; }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const QN = (q, value, sol, o) => mk(q, { kind: "value", value }, sol, o);
const QX = (q, expr, sol, o) => mk(q, { kind: "expr", expr }, sol, Object.assign({}, o, { traps: (o.traps || []).filter((tr) => { try { return !Expr.equivalent(Expr.parse(tr.e), Expr.parse(expr)); } catch (e) { return false; } }) }));
const QS = (q, ivs, sol, o) => mk(q, solsetSpec(ivs), sol, Object.assign({ canon: SolSet.show(ivs, false) }, o));
const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
const TS = (ivs, m) => ({ spec: solsetSpec(ivs), m });
const TX = (e, m) => ({ e, m });
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });


const TE = {
1: [
() => { const a = R.int(2, 9), b = R.int(2, 9), v = 2 * (a + b);
return QN("Calcule le double de la somme de " + M(a) + " et " + M(b) + ".", v, M("2 \\cdot (" + a + " + " + b + ") = 2 \\cdot " + (a + b) + " = " + v) + " : on calcule d'abord la somme.",
{ ctx: "double-somme", guide: [GS("D'abord la somme de " + M(a) + " et " + M(b) + " ?", a + b, M(a + b) + "."), GS("Son double ?", v, M(v) + ".")], traps: [TR(2 * a + b, "« Le double de la somme » : toute la somme est doublée, il faut des parenthèses.")] }); },
() => { const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9), v = a + b * c;
return QN("Calcule la somme de " + M(a) + " et du produit de " + M(b) + " par " + M(c) + ".", v, M(a + " + " + b + " \\cdot " + c + " = " + v) + ".",
{ ctx: "somme-produit", guide: [GS("Le produit de " + M(b) + " par " + M(c) + " ?", b * c, M(b * c) + "."), GS("La somme ?", v, M(v) + ".")], traps: [TR((a + b) * c, "C'est une somme dont un terme est un produit : " + a + " + (" + b + " · " + c + ").")] }); },
() => { const b = R.int(2, 9), a = b + R.int(2, 9), v = 3 * (a - b);
return QN("Calcule le triple de la différence entre " + M(a) + " et " + M(b) + ".", v, M("3 \\cdot (" + a + " - " + b + ") = " + v) + ".",
{ ctx: "triple-diff", guide: [GS("La différence ?", a - b, M(a - b) + "."), GS("Son triple ?", v, M(v) + ".")], traps: [TR(3 * a - b, "Toute la différence est triplée : parenthèses."), TR(a - 3 * b, "On triple la différence, pas seulement " + b + ".")] }); },
() => { const c = R.int(3, 9), s = c * R.int(2, 9), a = R.int(1, s - 1), b = s - a; if (b % c === 0) return null;
return QN("Calcule le quotient de la somme de " + M(a) + " et " + M(b) + " par " + M(c) + ".", s / c, M("(" + a + " + " + b + ") : " + c + " = " + s + " : " + c + " = " + s / c) + ".",
{ ctx: "quotient-somme", guide: [GS("La somme ?", s, M(s) + "."), GS("Divisée par " + M(c) + " ?", s / c, M(s / c) + ".")], traps: [TR(a + b / c, "Toute la somme est divisée : " + M("(" + a + " + " + b + ") : " + c) + ".")] }); },
],
2: [
() => { const a = R.int(3, 9), b = R.int(3, 9), e = R.int(2, 6), c = e * R.int(2, 5), v = a * b - c / e;
return QN("Calcule la différence entre le produit de " + M(a) + " par " + M(b) + " et le quotient de " + M(c) + " par " + M(e) + ".", v, M(a + " \\cdot " + b + " - " + c + " : " + e + " = " + a * b + " - " + c / e + " = " + v) + ".",
{ ctx: "diff-prod-quot", guide: [GS("Le produit ?", a * b, M(a * b) + "."), GS("Le quotient ?", c / e, M(c / e) + "."), GS("La différence ?", v, M(v) + ".")], traps: [TR(c / e - a * b, "« La différence entre A et B » : A − B, dans cet ordre.")] }); },
() => { const a = 2 * R.int(2, 6), b = R.int(2, 9), c = R.int(2, 9), v = (a * (b + c)) / 2;
return QN("Calcule la moitié du produit de " + M(a) + " par la somme de " + M(b) + " et " + M(c) + ".", v, M("\\frac{" + a + " \\cdot (" + b + " + " + c + ")}{2} = \\frac{" + a * (b + c) + "}{2} = " + v) + ".",
{ ctx: "moitie-produit", guide: [GS("La somme ?", b + c, M(b + c) + "."), GS("Le produit par " + M(a) + " ?", a * (b + c), M(a * (b + c)) + "."), GS("La moitié ?", v, M(v) + ".")], traps: [TR((a * b + c) / 2, "Le produit porte sur toute la somme : " + a + " · (" + b + " + " + c + ")."), TR(a * (b + c), "N'oublie pas de prendre la moitié.")] }); },
() => { const a = R.int(2, 7), b = R.int(2, 7), d = R.int(2, 6), c = d + R.int(2, 6), v = (a + b) * (c - d);
return QN("Calcule le produit de la somme de " + M(a) + " et " + M(b) + " par la différence entre " + M(c) + " et " + M(d) + ".", v, M("(" + a + " + " + b + ") \\cdot (" + c + " - " + d + ") = " + (a + b) + " \\cdot " + (c - d) + " = " + v) + ".",
{ ctx: "prod-somme-diff", guide: [GS("La somme ?", a + b, M(a + b) + "."), GS("La différence ?", c - d, M(c - d) + "."), GS("Le produit ?", v, M(v) + ".")], traps: [TR(a + b * c - d, "Deux groupes : deux paires de parenthèses.")] }); },
() => { const k = R.int(2, 5), b = R.int(2, 9), x = pk([["le " + ["", "", "double", "triple", "quadruple", "quintuple"][k] + " de la somme de " + M("x") + " et " + M(b), k + "*(x+" + b + ")", k + "*x+" + b, k + " \\cdot (x + " + b + ")"], ["la somme du " + ["", "", "double", "triple", "quadruple", "quintuple"][k] + " de " + M("x") + " et de " + M(b), k + "*x+" + b, k + "*(x+" + b + ")", k + "x + " + b]]);
return QX("Traduis en expression : " + x[0] + ".", x[1], M(x[3]) + ".",
{ ctx: "litteral", guide: [GX("Écris l'expression", x[1], M(x[3]) + ".")], traps: [TX(x[2], "Regarde le premier mot : il dit quelle opération se fait en dernier.")] }); },
],
3: [
() => { const a = R.int(2, 6), b = R.int(2, 6), c = R.int(2, 7), v = (a + b) ** 2 - 3 * c;
return QN("Calcule le carré de la somme de " + M(a) + " et " + M(b) + ", diminué du triple de " + M(c) + ".", v, M("(" + a + " + " + b + ")^2 - 3 \\cdot " + c + " = " + (a + b) ** 2 + " - " + 3 * c + " = " + v) + ".",
{ ctx: "carre-somme", guide: [GS("Le carré de la somme ?", (a + b) ** 2, M((a + b) ** 2) + "."), GS("Moins le triple de " + M(c) + " ?", v, M(v) + ".")], traps: [TR(a * a + b * b - 3 * c, "Le carré de la somme n'est pas la somme des carrés.")] }); },
() => { const a = R.int(2, 9), b = R.int(2, 9), sum = R.rand() < 0.5, v = sum ? a * a + b * b : (a + b) ** 2;
return QN("Calcule " + (sum ? "la somme des carrés" : "le carré de la somme") + " de " + M(a) + " et " + M(b) + ".", v, M(sum ? a + "^2 + " + b + "^2 = " + a * a + " + " + b * b + " = " + v : "(" + a + " + " + b + ")^2 = " + (a + b) + "^2 = " + v) + ".",
{ ctx: sum ? "somme-carres" : "carre-somme2", guide: [GS(sum ? "Les deux carrés, additionnés ?" : "D'abord la somme ?", sum ? v : a + b, sum ? M(v) + "." : M(a + b) + "."), GS("Résultat ?", v, M(v) + ".")], traps: [TR(sum ? (a + b) ** 2 : a * a + b * b, sum ? "« La somme des carrés » : on élève chacun au carré, puis on additionne." : "« Le carré de la somme » : on additionne d'abord, puis on élève au carré.")] }); },
() => { const b = R.int(2, 9), x = pk([["le carré de la différence entre " + M("x") + " et " + M(b), "(x-" + b + ")^2", "x^2-" + b, "(x - " + b + ")^2", "carre-diff"], ["la différence entre le carré de " + M("x") + " et " + M(b), "x^2-" + b, "(x-" + b + ")^2", "x^2 - " + b, "diff-carre"], ["la moitié du carré de " + M("x") + ", diminuée de " + M(b), "x^2/2-" + b, "(x^2-" + b + ")/2", "\\frac{x^2}{2} - " + b, "moitie-carre"]]);
return QX("Traduis en expression : " + x[0] + ".", x[1], M(x[3]) + ".",
{ ctx: x[4], guide: [GX("Écris l'expression", x[1], M(x[3]) + ".")], traps: [TX(x[2], "Lis la phrase de gauche à droite : le premier mot est la dernière opération faite.")] }); },
],
};


const DC = {
1: [
() => { const k = pk([3, 9]); let ns; do ns = [0, 0, 0, 0].map(() => R.int(101, 998)); while (ns.filter((n) => n % k === 0).length !== 1 || new Set(ns).size < 4); const ok = ns.find((n) => n % k === 0);
return QN("Lequel de ces nombres est divisible par " + M(k) + " ? " + lst(ns), ok, "Somme des chiffres de " + M(ok) + " : " + M(String(ok).split("").join(" + ") + " = " + dsum(ok)) + ", divisible par " + M(k) + ".",
{ ctx: "lequel-" + k, guide: [GS("Somme des chiffres de " + M(ok) + " ?", dsum(ok), M(dsum(ok)) + "."), GS("Le nombre divisible par " + M(k) + " ?", ok, M(ok) + ".")], traps: ns.filter((n) => n !== ok).map((n) => TR(n, "Somme des chiffres de " + n + " : " + dsum(n) + ", pas un multiple de " + k + ".")) }); },
() => { let n; do n = R.int(1000, 9990); while ([2, 3, 5, 9, 10].filter((d) => n % d === 0).length < 2); const ok = [2, 3, 5, 9, 10].filter((d) => n % d === 0);
return QN("Par combien des nombres " + lst([2, 3, 5, 9, 10]) + " le nombre " + M(n) + " est-il divisible ?", ok.length, "Divisible par " + ok.join(", ") + " (unités : " + (n % 10) + " ; somme des chiffres : " + dsum(n) + ") : " + M(ok.length) + ".",
{ ctx: "combien-crit", guide: [GS("Somme des chiffres de " + M(n) + " ?", dsum(n), M(dsum(n)) + "."), GS("Nombre de diviseurs de la liste ?", ok.length, ok.join(", ") + ".")], traps: [TR(ok.length + 1, "Pour 3 et 9, c'est la somme des chiffres qui compte."), TR(ok.length - 1, "Vérifie chaque critère : 2 (pair), 3, 5, 9, 10.")] }); },
() => { let a, c; do { a = R.int(1, 9); c = R.int(0, 9); } while ((a + c) % 3 === 0); const x0 = (3 - ((a + c) % 3)) % 3;

const big = x0 === 1 || R.rand() < 0.4, x = big ? x0 + 6 : x0, mot = big ? "grand" : "petit";
return QN("Quel est le plus " + mot + " chiffre à écrire à la place de ■ pour que " + M(a + "\\,■\\," + c) + " soit divisible par " + M(3) + " ?", x, "Somme " + M(a + " + " + c + " + ■") + " multiple de 3 : ■ peut valoir " + [x0, x0 + 3, x0 + 6].join(", ") + " ; le plus " + mot + " est " + M(x) + " (" + M(a + c + x) + ").",
{ ctx: "chiffre-3", guide: [GS("Somme des chiffres connus ?", a + c, M(a + c) + "."), GS("Plus " + mot + " chiffre ■ ?", x, M(x) + ".")], traps: [TR(big ? x0 : x0 + 3, big ? "Ça marche aussi, mais on demande le plus grand." : "Ça marche aussi, mais on demande le plus petit."), TR((3 - (c % 3)) % 3 + (big ? 6 : 0), "C'est la somme de TOUS les chiffres qui doit être un multiple de 3.")] }); },
() => { let a, c; do { a = R.int(1, 9); c = R.int(0, 9); } while ((a + c) % 9 === 0 || (a + c) % 9 === 8); const x = 9 - ((a + c) % 9);
return QN("Quel chiffre faut-il écrire à la place de ■ pour que " + M(a + "\\,■\\," + c) + " soit divisible par " + M(9) + " ?", x, "La somme des chiffres doit être un multiple de 9 : " + M(a + " + " + c + " + " + x + " = " + (a + c + x)) + ".",
{ ctx: "chiffre-9", guide: [GS("Somme des chiffres connus ?", a + c, M(a + c) + "."), GS("Chiffre ■ ?", x, M(x) + ".")], traps: [TR(x > 3 ? x - 3 : x + 3, "Pour 9, il faut un multiple de 9 (pas seulement de 3).")] }); },
],
2: [
() => { const [k, txt, why] = pk([[6, "à la fois par 2 et par 3", "pair et somme des chiffres multiple de 3"], [15, "à la fois par 3 et par 5", "finit par 0 ou 5 et somme multiple de 3"], [4, "par 4", "le nombre formé par les deux derniers chiffres est divisible par 4"], [25, "par 25", "finit par 00, 25, 50 ou 75"]]); let ns; do ns = [0, 0, 0, 0, 0].map(() => (R.rand() < 0.5 ? k * R.int(26, 249) : R.int(101, 998))); while (new Set(ns).size < 5 || ns.filter((n) => n % k === 0).length < 1 || ns.filter((n) => n % k === 0).length > 3); const ok = ns.filter((n) => n % k === 0);
return QN("Combien de ces nombres sont divisibles " + txt + " ? " + lst(ns), ok.length, "Critère : " + why + ". Conviennent : " + ok.join(", ") + ", soit " + ok.length + " nombre" + (ok.length > 1 ? "s" : "") + ".",
{ ctx: "compte-" + k, guide: [GS("Critère : " + why + ". Combien ?", ok.length, ok.join(", ") + ".")], traps: [TR(ns.filter((n) => n % (k === 6 ? 2 : k === 15 ? 5 : k === 4 ? 2 : 5) === 0).length, k === 4 ? "Pair ne suffit pas : regarde les deux derniers chiffres." : k === 25 ? "Finir par 5 ne suffit pas." : "Il faut les deux critères à la fois.")] }); },
() => { const a = R.int(1, 9), b = R.int(0, 9), cand = [0, 2, 4, 6, 8].filter((x) => (a + b + x) % 3 === 0); if (!cand.length) return null; const x = cand[0];
return QN("Quel est le plus petit chiffre ■ pour que " + M(a + "\\," + b + "\\,■") + " soit divisible par " + M(6) + " ?", x, "Divisible par 6 = pair ET divisible par 3 : ■ pair et " + M(a + " + " + b + " + ■") + " multiple de 3 → " + M(x) + ".",
{ ctx: "chiffre-6", guide: [GS("Somme des deux premiers chiffres ?", a + b, M(a + b) + "."), GS("Plus petit chiffre pair qui rend la somme multiple de 3 ?", x, M(x) + ".")], traps: [TR((3 - ((a + b) % 3)) % 3, "Divisible par 6 : le nombre doit aussi être pair.")] }); },
() => { const [k, txt] = pk([[30, "par 2, par 3 et par 5"], [18, "par 2 et par 9"], [45, "par 5 et par 9"], [12, "par 3 et par 4"]]), L = R.int(130, 870), v = Math.floor(L / k) * k + k;
return QN("Quel est le plus petit nombre strictement supérieur à " + M(L) + " divisible " + txt + " ?", v, "Divisible " + txt + " = divisible par " + M(k) + " : " + M(v) + ".",
{ ctx: "plus-petit-" + k, guide: [GS("Divisible " + txt + " revient à divisible par… ?", k, M(k) + "."), GS("Premier multiple de " + M(k) + " après " + M(L) + " ?", v, M(v) + ".")], traps: [TR(v - k, "Strictement supérieur à " + L + "."), TR(Math.floor(L / 6) * 6 + 6, "Vérifie tous les critères.")] }); },
],
3: [
() => { const a = R.int(1, 9), b = R.int(0, 9), k = pk([3, 9]), c = [...Array(10).keys()].filter((x) => (a + b + x) % k === 0).length;
return QN("Combien de chiffres ■ (de 0 à 9) rendent " + M(a + "\\,■\\," + b) + " divisible par " + M(k) + " ?", c, "La somme " + M(a + " + " + b + " + ■") + " doit être un multiple de " + k + " : ■ ∈ {" + [...Array(10).keys()].filter((x) => (a + b + x) % k === 0).join(" ; ") + "}, soit " + M(c) + ".",
{ ctx: "combien-chiffres-" + k, guide: [GS("Plus petit ■ qui convient ?", [...Array(10).keys()].find((x) => (a + b + x) % k === 0), "On ajoute ensuite " + k + " à chaque fois."), GS("Nombre de chiffres ?", c, M(c) + ".")], traps: [TR(1, "Plusieurs chiffres conviennent : on peut ajouter " + k + " à ■ tant qu'on reste ≤ 9.")] }); },
() => { const a = R.int(1, 9), b = R.int(0, 9), cand = [...Array(10).keys()].filter((x) => (a * 100 + b * 10 + x) % 12 === 0); if (!cand.length) return null; const x = cand[0];
return QN("Quel est le plus petit chiffre ■ pour que " + M(a + "\\," + b + "\\,■") + " soit divisible par " + M(12) + " ?", x, "Divisible par 12 = par 3 et par 4 : " + M(b + "■") + " divisible par 4 et somme des chiffres multiple de 3 → " + M(a * 100 + b * 10 + x) + " : le chiffre est " + x + ".",
{ ctx: "chiffre-12", guide: [GS("12 = 3 · 4. Plus petit ■ qui marche ?", x, M(a * 100 + b * 10 + x) + " = " + M("12 \\cdot " + (a * 100 + b * 10 + x) / 12) + ".")], traps: [TR([...Array(10).keys()].find((y) => (a + b + y) % 3 === 0 && y % 2 === 0 && y !== x), "Pair ne suffit pas pour 4 : les deux derniers chiffres doivent former un multiple de 4.")] }); },
() => { const k = pk([6, 15, 18]), lo = R.int(100, 400), hi = lo + R.int(40, 90), c = Math.floor(hi / k) - Math.floor((lo - 1) / k);
return QN("Combien de nombres entre " + M(lo) + " et " + M(hi) + " (compris) sont divisibles à la fois par " + (k === 6 ? M(2) + " et " + M(3) : k === 15 ? M(3) + " et " + M(5) : M(2) + " et " + M(9)) + " ?", c, "Ce sont les multiples de " + M(k) + " : de " + M(Math.ceil(lo / k) * k) + " à " + M(Math.floor(hi / k) * k) + ", soit " + M(c) + ".",
{ ctx: "compte-intervalle-" + k, guide: [GS("Divisible par les deux revient à divisible par… ?", k, M(k) + "."), GS("Premier multiple de " + M(k) + " ≥ " + M(lo) + " ?", Math.ceil(lo / k) * k, M(Math.ceil(lo / k) * k) + "."), GS("Combien de multiples jusqu'à " + M(hi) + " ?", c, M(c) + ".")], traps: [TR(c + 1, "Compte bien : du premier au dernier multiple, pas à pas de " + k + "."), TR(Math.floor((hi - lo) / k), "Compte les multiples réellement présents (le premier n'est pas forcément " + lo + ").")] }); },
],
};


const RC = {
1: [
() => { const n = R.int(5, 150), f = Math.floor(Math.sqrt(n)); if (f * f === n) return null; const lo = R.rand() < 0.5;
return QN("Le nombre " + M("\\sqrt{" + n + "}") + " est compris entre deux entiers consécutifs. Quel est le plus " + (lo ? "petit" : "grand") + " des deux ?", lo ? f : f + 1, M(f * f + " < " + n + " < " + (f + 1) ** 2) + ", donc " + M(f + " < \\sqrt{" + n + "} < " + (f + 1)) + ".",
{ ctx: lo ? "encadre-bas" : "encadre-haut", guide: [GS("Plus grand carré parfait inférieur à " + M(n) + " ?", f * f, M(f * f + " = " + f + "^2") + "."), GS("Donc l'entier cherché ?", lo ? f : f + 1, M(f + " < \\sqrt{" + n + "} < " + (f + 1)) + ".")], traps: [TR(Math.round(n / 2), "La racine n'est pas la moitié."), TR(lo ? f + 1 : f, lo ? "On demande le plus petit des deux." : "On demande le plus grand des deux.")] }); },
() => { const k = R.int(4, 12), d = pk([1, 2, -1, -2]), n = k * k + d; const near = k;
return QN("Quel est l'entier le plus proche de " + M("\\sqrt{" + n + "}") + " ?", near, M(n) + " est tout près de " + M(k * k + " = " + k + "^2") + " : " + M("\\sqrt{" + n + "} \\approx " + k) + ".",
{ ctx: "proche", guide: [GS("Carré parfait le plus proche de " + M(n) + " ?", k * k, M(k * k) + "."), GS("Entier le plus proche ?", k, M(k) + ".")], traps: [TR(d > 0 ? k + 1 : k - 1, M(n) + " est bien plus proche de " + k * k + " que de " + (d > 0 ? (k + 1) ** 2 : (k - 1) ** 2) + "."), TR(Math.round(n / 2), "La racine n'est pas la moitié.")] }); },
() => { const k = R.int(3, 12), n = k * k + pk([-3, -2, -1, 1, 2, 3]), big = R.rand() < 0.5, rb = n > k * k;
return QN("Quel est le plus " + (big ? "grand" : "petit") + " de ces deux nombres : " + M(k) + " ou " + M("\\sqrt{" + n + "}") + " ?", rb === big ? Math.sqrt(n) : k, M(k + " = \\sqrt{" + k * k + "}") + " et " + M(k * k + (rb ? " < " : " > ") + n) + ", donc " + M(k + (rb ? " < " : " > ") + "\\sqrt{" + n + "}") + ".",
{ ctx: "comparer", guide: [GS(M(k + "^2") + " = ?", k * k, M(k * k) + "."), GS("Le plus " + (big ? "grand" : "petit") + " ?", rb === big ? Math.sqrt(n) : k, rb === big ? M("\\sqrt{" + n + "}") + "." : M(k) + ".")], traps: [TR(rb === big ? k : Math.sqrt(n), "Compare les carrés : " + k * k + " et " + n + ".")] }); },
],
2: [
() => { const n = R.int(5, 12), k = n * n + R.int(1, 2 * n), mid = Math.sqrt(k);
return QN("On range " + M("\\sqrt{" + k + "}") + ", " + M(n) + " et " + M(n + 1) + " dans l'ordre croissant. Lequel est au milieu ?", mid, M(n * n + " < " + k + " < " + (n + 1) ** 2) + ", donc " + M(n + " < \\sqrt{" + k + "} < " + (n + 1)) + ".",
{ ctx: "ranger", guide: [GS(M(n + "^2") + " = ?", n * n, M(n * n) + "."), GS(M((n + 1) + "^2") + " = ?", (n + 1) ** 2, M((n + 1) ** 2) + "."), GS("Au milieu ?", mid, M("\\sqrt{" + k + "}") + ".")], traps: [TR(n, M(n) + " est plus petit que " + M("\\sqrt{" + k + "}") + "."), TR(n + 1, M(n + 1) + " est plus grand.")] }); },
() => { const n = pk([2, 3, 5, 6, 7, 10, 11, 13]), v = Math.floor(Math.sqrt(n) * 10) / 10; if (Math.abs(Math.sqrt(n) * 10 - Math.round(Math.sqrt(n) * 10)) < 0.05) return null;
return QN("Encadre " + M("\\sqrt{" + n + "}") + " au dixième : quel est le nombre " + M("a") + " (à un chiffre après la virgule) tel que " + M("a < \\sqrt{" + n + "} < a + 0{,}1") + " ?", v,
M(String(v).replace(".", "{,}") + "^2 = " + String(+(v * v).toFixed(2)).replace(".", "{,}") + " < " + n + " < " + String(+((v + 0.1) ** 2).toFixed(2)).replace(".", "{,}") + " = " + String(+(v + 0.1).toFixed(1)).replace(".", "{,}") + "^2") + ".",
{ ctx: "dixieme", guide: [GS("Entier juste en dessous de " + M("\\sqrt{" + n + "}") + " ?", Math.floor(Math.sqrt(n)), M(Math.floor(Math.sqrt(n))) + "."), GS("Essaie les carrés de " + M(Math.floor(Math.sqrt(n)) + "{,}1") + ", " + M(Math.floor(Math.sqrt(n)) + "{,}2") + "… Valeur de " + M("a") + " ?", v, M(String(v).replace(".", "{,}")) + ".")], traps: [TR(+(v + 0.1).toFixed(1), "C'est la borne du dessus (son carré dépasse " + n + ")."), TR(n / 2, "La racine n'est pas la moitié.")] }); },
() => { const a = pk([2, 3, 5]), b = pk([2, 3, 5, 6, 7]), A = a * a * b, d = pk([-1, 1, 2, -2]), C = A + d; if (C <= 0) return null; const big = A > C;
return QN("Quel est le plus grand : " + M(a + "\\sqrt{" + b + "}") + " ou " + M("\\sqrt{" + C + "}") + " ?", big ? a * Math.sqrt(b) : Math.sqrt(C), M(a + "\\sqrt{" + b + "} = \\sqrt{" + a * a + " \\cdot " + b + "} = \\sqrt{" + A + "}") + ", et " + M(A + (big ? " > " : " < ") + C) + " : le plus grand est " + M(big ? a + "\\sqrt{" + b + "}" : "\\sqrt{" + C + "}") + ".",
{ ctx: "comparer-coef", guide: [GS("Écris " + M(a + "\\sqrt{" + b + "}") + " sous la forme " + M("\\sqrt{n}") + " : " + M("n") + " = ?", A, M(a + "^2 \\cdot " + b + " = " + A) + "."), GS("Le plus grand ?", big ? a * Math.sqrt(b) : Math.sqrt(C), big ? M(a + "\\sqrt{" + b + "}") + "." : M("\\sqrt{" + C + "}") + ".")], traps: [TR(big ? Math.sqrt(C) : a * Math.sqrt(b), M(a + "\\sqrt{" + b + "}") + " vaut " + M("\\sqrt{" + A + "}") + " (on élève " + a + " au carré pour le rentrer).")] }); },
],
3: [
() => { const a = R.int(3, 12);
return QN("Combien y a-t-il de nombres entiers " + M("n") + " tels que " + M(a + " < \\sqrt{n} < " + (a + 1)) + " ?", 2 * a, "Il faut " + M(a * a + " < n < " + (a + 1) ** 2) + " : de " + M(a * a + 1) + " à " + M((a + 1) ** 2 - 1) + ", soit " + M(2 * a) + " entiers.",
{ ctx: "compte-n", guide: [GS("Borne du bas (" + M(a + "^2") + ") ?", a * a, M(a * a) + "."), GS("Borne du haut (" + M((a + 1) + "^2") + ") ?", (a + 1) ** 2, M((a + 1) ** 2) + "."), GS("Entiers strictement entre les deux ?", 2 * a, M((a + 1) ** 2 + " - " + a * a + " - 1 = " + 2 * a) + ".")], traps: [TR(2 * a + 1, "Les bornes sont exclues (inégalités strictes)."), TR(1, "Il y a beaucoup d'entiers entre " + a * a + " et " + (a + 1) ** 2 + ".")] }); },
() => { const p = R.int(10, 40), q = p + R.int(40, 90), lo = Math.ceil(Math.sqrt(p) + 1e-9), hi = Math.floor(Math.sqrt(q) - 1e-9), c = hi - lo + 1; if (Number.isInteger(Math.sqrt(p)) || Number.isInteger(Math.sqrt(q)) || c < 2) return null;
return QN("Combien de nombres entiers sont compris entre " + M("\\sqrt{" + p + "}") + " et " + M("\\sqrt{" + q + "}") + " ?", c, M(lo - 1 + " < \\sqrt{" + p + "} < " + lo) + " et " + M(hi + " < \\sqrt{" + q + "} < " + (hi + 1)) + " : les entiers de " + M(lo) + " à " + M(hi) + ", soit " + M(c) + ".",
{ ctx: "entre-racines", guide: [GS("Premier entier après " + M("\\sqrt{" + p + "}") + " ?", lo, M(lo) + " (" + M(lo + "^2 = " + lo * lo) + ")."), GS("Dernier entier avant " + M("\\sqrt{" + q + "}") + " ?", hi, M(hi) + "."), GS("Combien ?", c, M(c) + ".")], traps: [TR(q - p - 1, "On compte les entiers entre les racines, pas entre " + p + " et " + q + "."), TR(c + 1, "Compte de " + lo + " à " + hi + " inclus.")] }); },
() => { const k = R.int(4, 12), v = Math.ceil((k + 0.5) ** 2) - 1;
return QN("Quel est le plus grand entier " + M("n") + " tel que " + M("\\sqrt{n} < " + k + "{,}5") + " ?", v, M("\\sqrt{n} < " + k + "{,}5 \\iff n < " + k + "{,}5^2 = " + String((k + 0.5) ** 2).replace(".", "{,}")) + " : " + M("n = " + v) + ".",
{ ctx: "plus-grand-n", guide: [GS(M(k + "{,}5^2") + " = ?", (k + 0.5) ** 2, M(String((k + 0.5) ** 2).replace(".", "{,}")) + "."), GS("Plus grand entier en dessous ?", v, M(v) + ".")], traps: [TR(k * k, "C'est pour √n < " + k + " ; ici la borne est " + k + ",5."), TR(2 * k + 1, "On élève au carré, on ne double pas.")] }); },
],
};


const EN = {
1: [
() => { const a = R.int(-9, -1), b = R.int(1, 9);
return QN("Combien de nombres entiers l'intervalle " + M("[" + a + " \\,;\\, " + b + "]") + " contient-il ?", b - a + 1, "De " + M(a) + " à " + M(b) + ", bornes comprises : " + M(b + " - (" + a + ") + 1 = " + (b - a + 1)) + ".",
{ ctx: "compte-ferme", guide: [GS("Combien d'entiers de " + M(a) + " à " + M(-1) + " ?", -a, M(-a) + "."), GS("En comptant " + M(0) + " et les positifs jusqu'à " + M(b) + ", total ?", b - a + 1, M(b - a + 1) + ".")], traps: [TR(b - a, "Bornes comprises : n'oublie pas de compter les deux bouts (et 0)."), TR(b + a, "On compte de " + a + " à " + b + " : " + b + " − (" + a + ") + 1.")] }); },
() => { const a = R.int(-9, -1), b = R.int(1, 9), t = R.int(0, 2), I = [["]", "]", b - a], ["[", "[", b - a], ["]", "[", b - a - 1]][t];
return QN("Combien de nombres entiers l'intervalle " + M(I[0] + a + " \\,;\\, " + b + I[1]) + " contient-il ?", I[2], (t === 0 ? "La borne " + M(a) + " est exclue" : t === 1 ? "La borne " + M(b) + " est exclue" : "Les deux bornes sont exclues") + " : " + M(I[2]) + " entiers.",
{ ctx: "compte-ouvert", guide: [GS("Combien d'entiers si les deux bornes étaient comprises ?", b - a + 1, M(b - a + 1) + "."), GS("Moins les bornes exclues ?", I[2], M(I[2]) + ".")], traps: [TR(b - a + 1, "Crochet tourné vers l'extérieur : la borne est exclue.")] }); },
() => { const a = R.int(-8, 3), b = a + R.int(2, 9), t = R.int(0, 3), w = [["\\le", "<", true, false], ["<", "\\le", false, true], ["\\le", "\\le", true, true], ["<", "<", false, false]][t];
return QS("Écris sous forme d'intervalle l'ensemble des " + M("x") + " tels que " + M(a + " " + w[0] + " x " + w[1] + " " + b) + ".", [[a, w[2], b, w[3]]], M(IT([[a, w[2], b, w[3]]])) + " : crochet tourné vers le nombre s'il est compris.",
{ ctx: "ecrire-int", guide: [GSS("Intervalle ?", [[a, w[2], b, w[3]]], M(IT([[a, w[2], b, w[3]]])) + ".")], traps: [TS([[a, !w[2], b, !w[3]]], "« ≤ » : borne comprise, crochet tourné vers le nombre ; « < » : crochet tourné vers l'extérieur.")] }); },
() => { const a = R.int(-9, 5), b = a + R.int(3, 9), lo = R.rand() < 0.5;
return QN("Quel est le plus " + (lo ? "petit" : "grand") + " entier de l'intervalle " + M(lo ? "]" + a + " \\,;\\, " + b + "]" : "[" + a + " \\,;\\, " + b + "[") + " ?", lo ? a + 1 : b - 1, (lo ? M(a) + " est exclu : le plus petit entier est " + M(a + 1) : M(b) + " est exclu : le plus grand entier est " + M(b - 1)) + ".",
{ ctx: lo ? "plus-petit-entier" : "plus-grand-entier", guide: [GS("Réponse ?", lo ? a + 1 : b - 1, M(lo ? a + 1 : b - 1) + ".")], traps: [TR(lo ? a : b, "Le crochet est tourné vers l'extérieur : cette borne est exclue.")] }); },
],
2: [
() => { const a = R.int(-9, -3), c = a + R.int(2, 4), b = c + R.int(2, 6), d = b + R.int(2, 5);
return QN("Combien de nombres entiers appartiennent à la fois à " + M("[" + a + " \\,;\\, " + b + "]") + " et à " + M("]" + c + " \\,;\\, " + d + "[") + " ?", b - c, "L'intersection est " + M("]" + c + " \\,;\\, " + b + "]") + " : de " + M(c + 1) + " à " + M(b) + ", soit " + M(b - c) + " entiers.",
{ ctx: "inter-compte", guide: [GSS("Intersection ?", [[c, false, b, true]], M("]" + c + " \\,;\\, " + b + "]") + "."), GS("Nombre d'entiers ?", b - c, M(b - c) + ".")], traps: [TR(b - c + 1, M(c) + " est exclu (crochet ouvert)."), TR(d - a, "Ça, c'est la réunion ; on veut les nombres communs.")] }); },
() => { const a = R.int(-9, -2), c = a + R.int(1, 4), b = c + R.int(2, 6), d = b + R.int(1, 5), ac = R.rand() < 0.5, bc = R.rand() < 0.5, cc = R.rand() < 0.5, dc = R.rand() < 0.5, A = [a, ac, b, bc], B = [c, cc, d, dc];
return QS("Écris " + M(IT([A]) + " \\cap " + IT([B])) + " sous forme d'intervalle.", [[c, cc, b, bc]], "Partie commune : de " + M(c) + " (borne de la 2e) à " + M(b) + " (borne de la 1re) : " + M(IT([[c, cc, b, bc]])) + ".",
{ ctx: "inter", guide: [GSS("Intersection ?", [[c, cc, b, bc]], M(IT([[c, cc, b, bc]])) + ".")], traps: [TS([[a, ac, d, dc]], "« ∩ » : les nombres communs aux deux (pas la réunion)."), TS([[a, ac, c, cc]], "Regarde où les deux intervalles se chevauchent.")] }); },
() => { const a = R.int(-9, -2), c = a + R.int(1, 4), b = c + R.int(2, 6), d = b + R.int(1, 5);
return QS("Écris " + M("[" + a + " \\,;\\, " + b + "] \\cup [" + c + " \\,;\\, " + d + "[") + " sous forme d'un seul intervalle.", [[a, true, d, false]], "Les deux intervalles se chevauchent : la réunion va de " + M(a) + " à " + M(d) + " : " + M("[" + a + " \\,;\\, " + d + "[") + ".",
{ ctx: "union", guide: [GSS("Réunion ?", [[a, true, d, false]], M("[" + a + " \\,;\\, " + d + "[") + ".")], traps: [TS([[c, true, b, true]], "Ça, c'est l'intersection ; « ∪ » réunit tout.")] }); },
() => { const a = R.int(-9, 9), cl = R.rand() < 0.5, right = R.rand() < 0.5, I = right ? [a, cl, Infinity, false] : [-Infinity, false, a, cl], C = right ? [-Infinity, false, a, !cl] : [a, !cl, Infinity, false];
return QS("Écris le complémentaire de " + M(IT([I])) + " dans " + M("\\mathbb{R}") + " (tous les réels qui n'y sont pas).", [C], "Tout le reste de la droite : " + M(IT([C])) + " ; la borne change de camp.",
{ ctx: "complement", guide: [GSS("Complémentaire ?", [C], M(IT([C])) + ".")], traps: [TS([right ? [-Infinity, false, a, cl] : [a, cl, Infinity, false]], "La borne " + a + " est déjà dans l'intervalle de départ : elle n'est pas dans le complémentaire (ou l'inverse).")] }); },
],
3: [
() => { const a = pk([2, 3, 4]), b = R.int(-5, 5), lo = R.int(-6, 0), hi = lo + R.int(2, 6), L = a * lo + b, H = a * hi + b;
return QS("Écris sous forme d'intervalle l'ensemble des " + M("x") + " tels que " + M(L + " < " + lin(a, b) + " \\le " + H) + ".", [[lo, false, hi, true]], M(L + (b ? (b > 0 ? " - " + b : " + " + -b) : "") + " < " + a + "x \\le " + H + (b ? (b > 0 ? " - " + b : " + " + -b) : "")) + ", puis on divise par " + M(a) + " : " + M(IT([[lo, false, hi, true]])) + ".",
{ ctx: "double-ineq", guide: [GS("Après avoir " + (b > 0 ? "soustrait " + b : b < 0 ? "ajouté " + -b : "rien fait") + ", borne de gauche pour " + M(a + "x") + " ?", L - b, M(L - b) + "."), GSS("Intervalle pour " + M("x") + " ?", [[lo, false, hi, true]], M(IT([[lo, false, hi, true]])) + ".")], traps: [TS([[L, false, H, true]], "Il faut isoler x : enlève " + b + " puis divise par " + a + "."), TS([[lo, true, hi, false]], "Garde les mêmes symboles : < à gauche (exclu), ≤ à droite (compris).")] }); },
() => { const c = R.int(-6, 6), r = R.int(1, 6), le = R.rand() < 0.5;
return QS("Écris sous forme d'intervalle l'ensemble des " + M("x") + " dont la distance à " + M(c) + " est " + (le ? "au plus" : "strictement inférieure à") + " " + M(r) + " (" + M("|" + xm(c) + "| " + (le ? "\\le" : "<") + " " + r) + ").", [[c - r, le, c + r, le]], "De " + M(c + " - " + r) + " à " + M(c + " + " + r) + " : " + M(IT([[c - r, le, c + r, le]])) + ".",
{ ctx: "distance", guide: [GS("Borne de gauche (" + M(c + " - " + r) + ") ?", c - r, M(c - r) + "."), GSS("Intervalle ?", [[c - r, le, c + r, le]], M(IT([[c - r, le, c + r, le]])) + ".")], traps: [TS([[-r, le, r, le]], "L'intervalle est centré en " + c + ", pas en 0."), TS([[c - r, !le, c + r, !le]], le ? "« Au plus » : bornes comprises." : "« Strictement » : bornes exclues.")] }); },
() => { const b = R.int(-3, 8), c = b - R.int(3, 9), bc = R.rand() < 0.5, cc = R.rand() < 0.5, n = b - c + 1 - (bc ? 0 : 1) - (cc ? 0 : 1);
return QN("Combien de nombres entiers appartiennent à " + M("]-\\infty \\,;\\, " + b + (bc ? "]" : "[") + " \\cap " + (cc ? "[" : "]") + c + " \\,;\\, +\\infty[") + " ?", n, "L'intersection est " + M((cc ? "[" : "]") + c + " \\,;\\, " + b + (bc ? "]" : "[")) + " : " + M(n) + " entiers.",
{ ctx: "inter-infini", guide: [GSS("Intersection ?", [[c, cc, b, bc]], M((cc ? "[" : "]") + c + " \\,;\\, " + b + (bc ? "]" : "[")) + "."), GS("Nombre d'entiers ?", n, M(n) + ".")], traps: [TR(b - c + 1, "Vérifie si chaque borne est comprise ou exclue.")] }); },
],
};


const DO = {
1: [
() => { const r = nz(-7, 7), k = nz(-9, 9);
return QS("Détermine le domaine de définition de " + M("f(x) = \\frac{" + k + "}{" + xm(r) + "}") + ".", sans([r]), "On ne divise pas par 0 : " + M(xm(r) + " = 0 \\iff x = " + r) + ", donc " + M("D = " + RM([r])) + ".",
{ ctx: "frac", guide: [GS("Valeur interdite (le dénominateur s'annule) ?", r, M(xm(r) + " = 0 \\iff x = " + r) + "."), GSS("Domaine ?", sans([r]), M(RM([r])) + ".")], traps: [TS(sans([-r]), "Résous " + xm(r) + " = 0 : attention au signe.")] }); },
() => { const r = nz(-7, 7);
return QS("Détermine le domaine de définition de " + M("f(x) = \\sqrt{" + xm(r) + "}") + ".", [[r, true, Infinity, false]], "Sous une racine, il faut " + M(xm(r) + " \\ge 0") + " : " + M("D = [" + r + " \\,;\\, +\\infty[") + ".",
{ ctx: "racine", guide: [GS("Valeur où " + M(xm(r)) + " s'annule ?", r, M(r) + "."), GSS("Domaine (sous la racine ≥ 0) ?", [[r, true, Infinity, false]], M("[" + r + " \\,;\\, +\\infty[") + ".")], traps: [TS([[r, false, Infinity, false]], "√0 = 0 existe : la borne est comprise."), TS([[-Infinity, false, r, true]], "Il faut " + xm(r) + " ≥ 0, donc x ≥ " + r + "."), TS(sans([r]), "Pour une racine, on exige un nombre positif ou nul, pas seulement ≠ 0.")] }); },
() => { const a = pk([2, 3, 4, 5]), z = nz(-5, 5), b = -a * z, k = nz(-9, 9);
return QS("Détermine le domaine de définition de " + M("f(x) = \\frac{" + k + "}{" + lin(a, b) + "}") + ".", sans([z]), M(lin(a, b) + " = 0 \\iff x = " + z) + " : " + M("D = " + RM([z])) + ".",
{ ctx: "frac-lin", guide: [GS("Valeur interdite ?", z, M(a + "x = " + -b + " \\iff x = " + z) + "."), GSS("Domaine ?", sans([z]), M(RM([z])) + ".")], traps: [TS(sans([-b]), "Il faut diviser par " + a + " : " + a + "x = " + -b + "."), TS(sans([-z]), "Attention au signe.")] }); },
],
2: [
() => { const k = R.int(1, 7);
return QS("Détermine le domaine de définition de " + M("f(x) = \\frac{x}{x^2 - " + k * k + "}") + ".", sans([-k, k]), M("x^2 - " + k * k + " = 0 \\iff x = \\pm " + k) + " : " + M("D = " + RM([-k, k])) + ".",
{ ctx: "frac-carre", guide: [GS("Valeur interdite positive ?", k, M("x^2 = " + k * k + " \\iff x = \\pm " + k) + "."), GSS("Domaine ?", sans([-k, k]), M(RM([-k, k])) + ".")], traps: [TS(sans([k]), "x² = " + k * k + " a deux solutions : " + k + " et −" + k + "."), TS(sans([k * k]), "On cherche x tel que x² = " + k * k + ".")] }); },
() => { const a = -R.int(2, 5), z = nz(-4, 4), b = -a * z;
return QS("Détermine le domaine de définition de " + M("f(x) = \\sqrt{" + lin(a, b) + "}") + ".", [[-Infinity, false, z, true]], M(lin(a, b) + " \\ge 0 \\iff " + a + "x \\ge " + -b + " \\iff x \\le " + z) + " (division par " + M(a) + " : on retourne le signe) : " + M("D = ]-\\infty \\,;\\, " + z + "]") + ".",
{ ctx: "racine-neg", guide: [GS("Valeur où " + M(lin(a, b)) + " s'annule ?", z, M(z) + "."), GSS("Domaine ?", [[-Infinity, false, z, true]], M("]-\\infty \\,;\\, " + z + "]") + " (sens retourné).")], traps: [TS([[z, true, Infinity, false]], "En divisant par " + a + " (négatif), on retourne le sens de l'inégalité.")] }); },
() => { const r = nz(-7, 7);
return QS("Détermine le domaine de définition de " + M("f(x) = \\frac{1}{\\sqrt{" + xm(r) + "}}") + ".", [[r, false, Infinity, false]], "Racine : " + M(xm(r) + " \\ge 0") + " ; dénominateur non nul : " + M(xm(r) + " \\ne 0") + ". Donc " + M(xm(r) + " > 0") + " : " + M("D = ]" + r + " \\,;\\, +\\infty[") + ".",
{ ctx: "inv-racine", guide: [GS("Valeur où " + M(xm(r)) + " s'annule ?", r, M(r) + "."), GSS("Domaine (strictement positif) ?", [[r, false, Infinity, false]], M("]" + r + " \\,;\\, +\\infty[") + ".")], traps: [TS([[r, true, Infinity, false]], "En " + r + ", le dénominateur vaut √0 = 0 : borne exclue.")] }); },
() => { const p = nz(-6, 5), q = p + R.int(1, 7);
return QS("Détermine le domaine de définition de " + M("f(x) = \\frac{3}{(" + xm(p) + ")(" + xm(q) + ")}") + ".", sans([p, q]), "Un produit est nul si l'un des facteurs est nul : " + M("x = " + p) + " ou " + M("x = " + q) + ". " + M("D = " + RM([p, q])) + ".",
{ ctx: "frac-produit", guide: [GS("Plus petite valeur interdite ?", p, M(p) + "."), GSS("Domaine ?", sans([p, q]), M(RM([p, q])) + ".")], traps: [TS(sans([-p, -q]), "Résous chaque facteur = 0 : attention aux signes."), TS(sans([p]), "Il y a deux valeurs interdites.")] }); },
],
3: [
() => { const r = nz(-6, 4), s = r + R.int(1, 6);
return QS("Détermine le domaine de définition de " + M("f(x) = \\frac{\\sqrt{" + xm(r) + "}}{" + xm(s) + "}") + ".", [[r, true, s, false], [s, false, Infinity, false]], "Il faut " + M("x \\ge " + r) + " et " + M("x \\ne " + s) + " : " + M("D = " + IT([[r, true, s, false], [s, false, Infinity, false]])) + ".",
{ ctx: "racine-frac", guide: [GSS("Condition de la racine ?", [[r, true, Infinity, false]], M("x \\ge " + r) + "."), GS("Valeur interdite du dénominateur ?", s, M(s) + "."), GSS("Domaine ?", [[r, true, s, false], [s, false, Infinity, false]], M(IT([[r, true, s, false], [s, false, Infinity, false]])) + ".")], traps: [TS([[r, true, Infinity, false]], "N'oublie pas d'exclure " + s + " (dénominateur nul)."), TS(sans([s]), "N'oublie pas la condition de la racine : x ≥ " + r + ".")] }); },
() => { const p = nz(-6, 4), q = p + R.int(1, 6), ext = R.rand() < 0.5, sg = ext ? "" : "-";
const expr = ext ? tri(-(p + q), p * q) : "-" + "(" + xm(p) + ")(" + xm(q) + ")", ivs = ext ? [[-Infinity, false, p, true], [q, true, Infinity, false]] : [[p, true, q, true]];
return QS("Détermine le domaine de définition de " + M("f(x) = \\sqrt{" + expr + "}") + ".", ivs, (ext ? M(tri(-(p + q), p * q) + " = (" + xm(p) + ")(" + xm(q) + ")") + " est positif à l'extérieur des racines" : "Le produit " + M("(" + xm(p) + ")(" + xm(q) + ")") + " est négatif entre les racines, donc son opposé y est positif") + " : " + M("D = " + IT(ivs)) + ".",
{ ctx: ext ? "racine-tri-ext" : "racine-tri-int", guide: [GS("Plus petit zéro de l'expression sous la racine ?", p, M(p) + "."), GS("L'autre zéro ?", q, M(q) + "."), GSS("Domaine (expression ≥ 0) ?", ivs, M(IT(ivs)) + ".")], traps: [TS(ext ? [[p, true, q, true]] : [[-Infinity, false, p, true], [q, true, Infinity, false]], ext ? "a > 0 : la parabole est positive à l'extérieur des racines." : "Avec le signe −, l'expression est positive entre les racines."), TS(ext ? [[-Infinity, false, p, false], [q, false, Infinity, false]] : [[p, false, q, false]], "≥ 0 : les zéros sont compris.")] }); },
() => { const p = nz(-6, 4), q = p + R.int(1, 6);
return QS("Détermine le domaine de définition de " + M("f(x) = \\frac{x + 1}{" + tri(-(p + q), p * q) + "}") + ".", sans([p, q]), "On factorise : " + M(tri(-(p + q), p * q) + " = (" + xm(p) + ")(" + xm(q) + ")") + ", nul pour " + M("x = " + p) + " ou " + M("x = " + q) + " : " + M("D = " + RM([p, q])) + ".",
{ ctx: "frac-tri", guide: [GS("Somme des deux valeurs interdites (" + M("-b") + ") ?", p + q, M(p + q) + "."), GS("Plus petite valeur interdite ?", p, M(p) + "."), GSS("Domaine ?", sans([p, q]), M(RM([p, q])) + ".")], traps: [TS(sans([-p, -q]), "Les zéros de (x − p)(x − q) sont p et q : attention aux signes."), TS([[p, false, q, false]], "Le dénominateur doit seulement être non nul : on retire deux points, pas un intervalle.")] }); },
],
};

const PROBS = {
tradexpr: [
() => P("Un nombre " + M("x") + " vaut " + M(4) + ".", [["a) Le double de la somme de x et 3", 14], ["b) La somme du double de x et de 3", 11], ["c) Le carré de la différence entre x et 7", 9]], ["Le premier mot dit la dernière opération.", "c) (4 − 7)² = (−3)²."], "a) " + M("2 \\cdot (4 + 3) = 14") + " ; b) " + M("2 \\cdot 4 + 3 = 11") + " ; c) " + M("(4 - 7)^2 = 9") + "."),
],
divcrit: [
() => P("On cherche le nombre " + M("74\\,■\\,■") + " (deux chiffres à trouver).", [["a) Chiffre des unités pour être divisible par 10", 0], ["b) Puis le chiffre des dizaines pour être divisible par 9", 7], ["c) Combien de nombres 74■0 sont divisibles par 3 ?", 3]], ["Par 10 : finit par 0.", "Par 9 : 7 + 4 + ■ + 0 multiple de 9."], "a) 0 ; b) " + M("7 + 4 + 7 = 18") + " ; c) ■ ∈ {1 ; 4 ; 7} : 3 nombres."),
],
racenc: [
() => P("On étudie " + M("\\sqrt{70}") + ".", [["a) Entier juste en dessous", 8], ["b) Entier juste au-dessus", 9], ["c) Combien d'entiers n vérifient 8 < √n < 9 ?", 16]], ["64 < 70 < 81.", "c) de 65 à 80."], "a) 8 ; b) 9 ; c) de 65 à 80 : 16 entiers."),
],
ensembles: [
() => P("A = [−4 ; 6[ et B = ]1 ; 10].", [["a) Nombre d'entiers de A", 10], ["b) Nombre d'entiers de A ∩ B", 4], ["c) Nombre d'entiers de A ∪ B", 15]], ["A : de −4 à 5.", "A ∩ B = ]1 ; 6[ ; A ∪ B = [−4 ; 10]."], "a) 10 ; b) 2, 3, 4, 5 : 4 ; c) de −4 à 10 : 15."),
],
domaine: [
() => P("f(x) = √(x + 3) / (x − 2).", [["a) Plus petite valeur de x permise par la racine", -3], ["b) Valeur interdite par le dénominateur", 2], ["c) Combien d'entiers de [−5 ; 5] sont dans le domaine ?", 8]], ["x + 3 ≥ 0.", "x ≠ 2."], "a) −3 ; b) 2 ; c) −3, −2, −1, 0, 1, 3, 4, 5 : 8."),
],
};

const ALL = { tradexpr: TE, divcrit: DC, racenc: RC, ensembles: EN, domaine: DO };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
tradexpr: "Le premier mot de la phrase dit l'opération faite en dernier : « le double de la somme » = 2 · (… + …).",
divcrit: "Par 2 : pair ; par 5 : 0 ou 5 ; par 4 : deux derniers chiffres ; par 3 ou 9 : somme des chiffres. Par 6 = 2 et 3 ; par 12 = 3 et 4.",
racenc: "Encadre par deux carrés parfaits : 49 < 50 < 64, donc 7 < √50 < 8. Pour comparer, compare les carrés.",
ensembles: "Crochet tourné vers le nombre : compris ; vers l'extérieur : exclu. ∩ = partie commune, ∪ = tout réunir.",
domaine: "Interdit : diviser par 0, racine d'un négatif. Cherche les valeurs qui annulent le dénominateur, puis où l'expression sous la racine est ≥ 0.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
tradexpr: ["Traduire une phrase en calcul", "Phrases à deux opérations, expressions", "Carrés, sommes de carrés, expressions"],
divcrit: ["Critères par 2, 3, 5, 9, 10", "Par 4, 6, 15, 25 : combiner", "Chiffres manquants, compter"],
racenc: ["Encadrer, comparer à un entier", "Ranger, au dixième, a√b", "Compter des entiers, plus grand n"],
ensembles: ["Intervalles et entiers", "Intersection, réunion, complémentaire", "Inégalités, distance, infini"],
domaine: ["Fraction, racine simple", "Deux valeurs interdites, sens retourné", "Racine et fraction, trinôme"],
});
})();




(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const den = (v) => { for (let d = 1; d <= 120; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; };
const fS = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(+v.toFixed(6)); return Math.round(v * d) + "/" + d; };
const fT = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(+v.toFixed(4)).replace(".", "{,}"); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
const sg = (v) => (v < 0 ? " - " + -v : " + " + v);
const xm = (r) => (r === 0 ? "x" : r > 0 ? "x - " + r : "x + " + -r);
const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? sg(b) : "");
const tri = (a, b, c) => (a === 1 ? "" : a === -1 ? "-" : a) + "x^2" + (b ? (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" : "") + (c ? sg(c) : "");
const IT = (ivs) => ivs.map(([a, ac, b, bc]) => (ac ? "[" : "]") + (a === -Infinity ? "-\\infty" : a) + " \\,;\\, " + (b === Infinity ? "+\\infty" : b) + (bc ? "]" : "[")).join(" \\cup ");

const show = (spec) => spec.kind === "pair" ? spec.values.map(fS).join(" ; ") : spec.kind === "set" ? spec.values.map(fS).join(" ; ") : SolSet.show(spec.ivs, false);
const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { let c; try { c = show(tr.spec); if (seen.has(c) || tr.spec.kind !== spec.kind || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status === "correct") return false; } catch (e) { return false; }
seen.add(c); return true; }
return isFinite(tr.v) && Math.abs(tr.v - spec.value) > 1e-9; }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const QN = (q, value, sol, o) => mk(q, { kind: "value", value }, sol, o);
const QP = (q, vals, sol, o) => mk(q, { kind: "pair", values: vals }, sol, Object.assign({ canon: vals.map(fS).join(" ; ") }, o));
const QSet = (q, vals, sol, o) => mk(q, { kind: "set", values: [...new Set(vals)] }, sol, o);
const QX = (q, expr, sol, o) => mk(q, { kind: "expr", expr }, sol, Object.assign({}, o, { traps: (o.traps || []).filter((tr) => { try { return !Expr.equivalent(Expr.parse(tr.e), Expr.parse(expr)); } catch (e) { return false; } }) }));
const QS = (q, ivs, sol, o) => mk(q, solsetSpec(ivs), sol, Object.assign({ canon: SolSet.show(ivs, false) }, o));
const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals)] }, sol });
const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
const TP = (vals, m) => ({ spec: { kind: "pair", values: vals }, m });
const TSet = (vals, m) => ({ spec: { kind: "set", values: [...new Set(vals)] }, m });
const TS = (ivs, m) => ({ spec: solsetSpec(ivs), m });
const TX = (e, m) => ({ e, m });
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const FA = " (fraction acceptée)";
const PL = (fns, o = {}) => FIG.plot(fns, [], Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6] }, o));


const FI = {
1: [
() => { const b = nz(-5, 5), c = nz(-6, 6), x = -R.int(1, 4), v = x * x + b * x + c;
return QN("Soit " + M("f(x) = " + tri(1, b, c)) + ". Calcule " + M("f(" + x + ")") + ".", v, M(par(x) + "^2" + (b < 0 ? " - " + -b : " + " + b) + " \\cdot " + par(x) + sg(c) + " = " + x * x + sg(b * x) + sg(c) + " = " + v) + ".",
{ ctx: "image-poly", guide: [GS(M(par(x) + "^2") + " = ?", x * x, M(x * x) + " (un carré est positif)."), GS(M(b + " \\cdot " + par(x)) + " = ?", b * x, M(b * x) + "."), GS(M("f(" + x + ")") + " = ?", v, M(v) + ".")],
traps: [TR(-x * x + b * x + c, M(par(x) + "^2 = " + x * x) + " : avec les parenthèses, le carré est positif."), TR(x * x - b * x + c, "Attention au signe de " + b + " · (" + x + ").")] }); },
() => { const a = nz(-4, 5), b = nz(-8, 8), y = R.int(-15, 15), x = (y - b) / a; if (!Number.isInteger(x) || a === 1) return null;
return QN("Soit " + M("f(x) = " + lin(a, b)) + ". Détermine la préimage de " + M(y) + ".", x, M(lin(a, b) + " = " + y + " \\iff " + a + "x = " + (y - b) + " \\iff x = " + x) + ".",
{ ctx: "preimage-aff", guide: [GS("On résout " + M(lin(a, b) + " = " + y) + ". D'abord " + M(a + "x") + " = ?", y - b, M(y - b) + "."), GS(M("x") + " = ?", x, M(x) + ".")],
traps: [TR(a * y + b, "Ça, c'est l'image de " + y + " ; on cherche x tel que f(x) = " + y + "."), TR((y + b) / a, "On soustrait " + b + " des deux côtés.")] }); },
() => { const a = pk([0.5, 1, -1, -0.5]), p = R.int(-3, 0), q = p + R.int(2, 4), f = (x) => a * (x - p) * (x - q), xs = [-3, -2, -1, 0, 1, 2, 3, 4].filter((x) => Number.isInteger(f(x)) && Math.abs(f(x)) <= 5 && Math.abs(f(x)) !== 1 && x !== p && x !== q && x !== 0); if (!xs.length) return null; const x = pk(xs);
return QN("La courbe représente une fonction " + M("f") + ". Lis " + M("f(" + x + ")") + " sur le graphique.", f(x), "On part de " + M("x = " + x) + " sur l'axe horizontal, on monte (ou descend) jusqu'à la courbe, puis on lit l'ordonnée : " + M("f(" + x + ") = " + f(x)) + ".",
{ ctx: "lire-image", fig: PL([{ f }]), guide: [GS("Ordonnée du point de la courbe d'abscisse " + M(x) + " ?", f(x), M(f(x)) + ".")], traps: [TR(x, "f(" + x + ") est une ordonnée (hauteur), pas une abscisse."), TR(-f(x), "Vérifie si le point est au-dessus ou en dessous de l'axe.")] }); },
],
2: [
() => { const k = R.int(-5, 5), r = R.int(2, 7);
return QN("Soit " + M("f(x) = \\sqrt{" + xm(-k) + "}") + ". Calcule " + M("f(" + (r * r - k) + ")") + ".", r, M("\\sqrt{" + (r * r - k) + sg(k) + "} = \\sqrt{" + r * r + "} = " + r) + ".",
{ ctx: "image-racine", guide: [GS("Sous la racine, " + M((r * r - k) + sg(k)) + " = ?", r * r, M(r * r) + "."), GS("Racine ?", r, M(r) + ".")], traps: [TR(Math.sqrt(r * r - k) + k, "On calcule d'abord tout ce qui est sous la racine."), TR(r * r, "N'oublie pas la racine.")] }); },
() => { const c = R.int(-6, 4), v = R.int(2, 7), y = v * v + c;
return QSet("Soit " + M("f(x) = x^2" + (c ? sg(c) : "")) + ". Détermine les préimages de " + M(y) + ".", [v, -v], M("x^2" + (c ? sg(c) : "") + " = " + y + " \\iff x^2 = " + v * v) + " : " + M("x = " + v) + " ou " + M("x = -" + v) + ".",
{ ctx: "preimage-carre", guide: [GS(M("x^2") + " = ?", v * v, M(v * v) + "."), GSet("Préimages ?", [v, -v], M(v) + " et " + M(-v) + ".")], traps: [TSet([v], "Un carré a deux racines : " + v + " et −" + v + "."), TSet([y * y + c], "On cherche x tel que f(x) = " + y + ", pas f(" + y + ").")] }); },
() => { const p = R.int(-4, 1), q = p + R.int(2, 5), f = (x) => 0.5 * (x - p) * (x - q), xs = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].filter((x) => x < (p + q) / 2 && Number.isInteger(f(x)) && f(x) > 0 && f(x) <= 5); if (!xs.length) return null; const x1 = pk(xs), k = f(x1), x2 = p + q - x1;
return QSet("La courbe représente une fonction " + M("f") + ". Lis les solutions de " + M("f(x) = " + k) + " (la droite " + M("y = " + k) + " est en pointillé).", [x1, x2], "La droite horizontale " + M("y = " + k) + " coupe la courbe en " + M("x = " + x1) + " et " + M("x = " + x2) + ".",
{ ctx: "lire-preimages", fig: PL([{ f }], { hlines: [k] }), guide: [GS("Abscisse du point d'intersection de gauche ?", x1, M(x1) + "."), GSet("Solutions ?", [x1, x2], M(x1) + " et " + M(x2) + ".")], traps: [TSet([x1], "La droite coupe la courbe deux fois."), TSet([p, q], "Ça, ce sont les zéros (f(x) = 0) ; on cherche f(x) = " + k + ".")] }); },
],
3: [
() => { const p = nz(-5, 4), q = p + R.int(1, 6), y = nz(-8, 8), b = -(p + q), c = p * q + y;
return QSet("Soit " + M("f(x) = " + tri(1, b, c)) + ". Détermine les préimages de " + M(y) + ".", [p, q], M(tri(1, b, c) + " = " + y + " \\iff " + tri(1, b, p * q) + " = 0 \\iff (" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + ".",
{ ctx: "preimage-tri", guide: [GX("Ramène à « … = 0 » : expression ?", "x^2" + (b < 0 ? "-" + -b : "+" + b) + "*x" + (p * q < 0 ? "-" + -p * q : "+" + p * q), M(tri(1, b, p * q) + " = 0") + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Les zéros de (x − p)(x − q) sont p et q : attention aux signes.")] }); },
() => { const a = nz(-3, 3), b = nz(-5, 5), x = R.int(-3, 4), fx = a * x + b, v = a * fx + b; if (a === 1 || Math.abs(v) > 60) return null;
return QN("Soit " + M("f(x) = " + lin(a, b)) + ". Calcule " + M("f(f(" + x + "))") + ".", v, M("f(" + x + ") = " + fx) + ", puis " + M("f(" + fx + ") = " + a + " \\cdot " + par(fx) + sg(b) + " = " + v) + ".",
{ ctx: "compose", guide: [GS("D'abord " + M("f(" + x + ")") + " ?", fx, M(fx) + "."), GS("Puis " + M("f(" + fx + ")") + " ?", v, M(v) + ".")], traps: [TR(fx, "Il faut appliquer f deux fois."), TR(fx * fx, "f(f(x)) n'est pas f(x)².")] }); },
() => { const a = nz(-4, 5), x = pk([2, 3, -2, -1]), y = a * x * x, r = pk([1, 4, -3, 5].filter((t) => t !== x));
return QN("Soit " + M("f(x) = ax^2") + " avec " + M("f(" + x + ") = " + y) + ". Calcule " + M("f(" + r + ")") + ".", a * r * r, M(a + " \\cdot " + par(x) + "^2 = " + y) + " donne " + M("a = " + a) + " ; " + M("f(" + r + ") = " + a + " \\cdot " + par(r) + "^2 = " + a * r * r) + ".",
{ ctx: "parametre", guide: [GS("Valeur de " + M("a") + " ?", a, M(y + " : " + par(x * x) + " = " + a) + "."), GS(M("f(" + r + ")") + " ?", a * r * r, M(a * r * r) + ".")], traps: [TR(y / x, "f(" + x + ") = a · " + x + "², donc a = " + y + " ÷ " + x * x + "."), TR(-a * r * r, "Un carré est positif : (" + r + ")² = " + r * r + ".")] }); },
],
};


const LG = {
1: [
() => { const a = pk([0.5, -0.5, 1, -1]), p = R.int(-4, 1), q = p + (Math.abs(a) === 1 ? pk([2, 3, 4]) : pk([2, 3, 4, 5, 6])); if (q > 5) return null; const big = R.rand() < 0.5;
return QN("La courbe représente une fonction " + M("f") + ". Quel est son plus " + (big ? "grand" : "petit") + " zéro ?", big ? q : p, "La courbe coupe l'axe des " + M("x") + " en " + M(p) + " et en " + M(q) + ".",
{ ctx: "zero", fig: PL([{ f: (x) => a * (x - p) * (x - q) }]), guide: [GS("Plus " + (big ? "grand" : "petit") + " zéro ?", big ? q : p, M(big ? q : p) + ".")], traps: [TR(a * p * q, "Ça, c'est l'ordonnée à l'origine (axe vertical) ; un zéro se lit sur l'axe horizontal."), TR(big ? p : q, "On demande le plus " + (big ? "grand" : "petit") + ".")] }); },
() => { const a = pk([-1, 1, 0.5]), p = R.int(-3, 0), q = p + 2 * R.int(1, 2), f = (x) => a * (x - p) * (x - q), y0 = f(0); if (!Number.isInteger(y0) || Math.abs(y0) > 5 || y0 === 0) return null;
return QN("La courbe représente une fonction " + M("f") + ". Quelle est son ordonnée à l'origine " + M("f(0)") + " ?", y0, "La courbe coupe l'axe vertical en " + M(y0) + ".",
{ ctx: "ordonnee", fig: PL([{ f }]), guide: [GS("Où la courbe coupe-t-elle l'axe vertical ?", y0, M(y0) + ".")], traps: [TR(p, "Ça, c'est un zéro (axe horizontal)."), TR(-y0, "Au-dessus ou en dessous de l'axe ?")] }); },
() => { const m = R.int(-1, 1), s = pk([1, 1.5]), c = pk([-3, -2, 0, 2, 3]), f = cubicF(m, s, c), xs = [], hi = 2 * s + c, lo = -2 * s + c; const n = hi > 0 && lo < 0 ? 3 : 1; if (hi === 0 || lo === 0) return null;
return QN("La courbe représente une fonction " + M("f") + " (elle continue de monter à droite et de descendre à gauche). Combien de zéros " + M("f") + " a-t-elle ?", n, "La courbe coupe l'axe horizontal " + M(n) + " fois.",
{ ctx: "nb-zeros", fig: PL([{ f }]), guide: [GS("Nombre de points d'intersection avec l'axe horizontal ?", n, M(n) + ".")], traps: [TR(n === 3 ? 1 : 3, "Compte les passages de la courbe sur l'axe horizontal (y = 0)."), TR(2, "Compte bien tous les points.")] }); },
],
2: [
() => { const m = R.int(-3, 3), s = pk([1, 1.5]), c = R.int(-1, 1), mx = R.rand() < 0.5; if (Math.abs(mx ? m - 1 : m + 1) <= 1) return null;
return QN("La courbe représente une fonction " + M("f") + ". " + (mx ? "Pour quelle valeur de " + M("x") + " atteint-elle son maximum local (le sommet de la « bosse ») ?" : "Elle est décroissante entre deux valeurs de " + M("x") + ". Quelle est la plus grande des deux ?"), mx ? m - 1 : m + 1, "La courbe monte jusqu'en " + M("x = " + (m - 1)) + ", descend jusqu'en " + M("x = " + (m + 1)) + ", puis remonte.",
{ ctx: mx ? "max-local" : "decroissance", fig: PL([{ f: cubicF(m, s, c) }]), guide: [GS("Abscisse de la bosse ?", m - 1, M(m - 1) + "."), GS("Réponse ?", mx ? m - 1 : m + 1, M(mx ? m - 1 : m + 1) + ".")], traps: [TR(mx ? 2 * s + c : m - 1, mx ? "Ça, c'est la valeur du maximum (ordonnée) ; on demande l'abscisse." : "La courbe descend après la bosse, jusqu'au creux."), TR(mx ? m + 1 : -2 * s + c, mx ? "C'est le creux (minimum local)." : "On demande une valeur de x, pas une ordonnée.")] }); },
() => { const m = R.int(-2, 2), s = pk([1, 1.5]), c = R.int(-1, 1), hi = 2 * s + c, lo = -2 * s + c; let k; do k = R.int(-5, 5); while (k === hi || k === lo); const n = k < hi && k > lo ? 3 : 1;
return QN("La courbe représente une fonction " + M("f") + " (elle continue de monter à droite et de descendre à gauche). Combien de solutions l'équation " + M("f(x) = " + k) + " a-t-elle ? La droite " + M("y = " + k) + " est tracée en pointillé.", n, "La droite horizontale " + M("y = " + k) + " coupe la courbe en " + M(n) + " point" + (n > 1 ? "s" : "") + ".",
{ ctx: "nb-solutions", fig: PL([{ f: cubicF(m, s, c) }], { hlines: [k] }), guide: [GS("Points d'intersection avec la droite ?", n, M(n) + ".")], traps: [TR(n === 3 ? 1 : 3, "Compte les points d'intersection de la courbe avec la droite pointillée."), TR(k, "On demande un nombre de solutions.")] }); },
() => { const h = R.int(-3, 3), k = R.int(2, 5), down = R.rand() < 0.5, a = down ? -1 : 1, kk = down ? k : -k, f = (x) => a * (x - h) ** 2 + kk;
return QN("La courbe représente une fonction " + M("f") + ". Quelle est la valeur " + (down ? "maximale" : "minimale") + " de " + M("f") + " ?", kk, "Le sommet de la parabole est " + M("(" + h + " ; " + kk + ")") + " : la valeur " + (down ? "maximale" : "minimale") + " est " + M(kk) + ".",
{ ctx: down ? "valeur-max" : "valeur-min", fig: PL([{ f }]), guide: [GP("Sommet ? (« x ; y »)", [h, kk], M("(" + h + " ; " + kk + ")") + "."), GS("Valeur " + (down ? "maximale" : "minimale") + " ?", kk, M(kk) + ".")], traps: [TR(h, "La valeur d'une fonction est une ordonnée ; " + h + " est l'abscisse où elle est atteinte.")] }); },
],
3: [
() => { const p = R.int(-4, 0), q = p + R.int(2, 5), up = R.rand() < 0.5, a = up ? 0.5 : -0.5, f = (x) => a * (x - p) * (x - q), pos = R.rand() < 0.5, inside = up !== pos, ivs = inside ? [[p, false, q, false]] : [[-Infinity, false, p, false], [q, false, Infinity, false]];
if (q > 5) return null;
return QS("La courbe représente une fonction " + M("f") + ". Résous " + M("f(x) " + (pos ? ">" : "<") + " 0") + " (où la courbe est-elle " + (pos ? "au-dessus" : "en dessous") + " de l'axe ?).", ivs, "La courbe est " + (pos ? "au-dessus" : "en dessous") + " de l'axe " + (inside ? "entre les zéros" : "à l'extérieur des zéros") + " " + M(p) + " et " + M(q) + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "signe-graph", fig: PL([{ f }]), guide: [GS("Plus petit zéro ?", p, M(p) + "."), GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(inside ? [[-Infinity, false, p, false], [q, false, Infinity, false]] : [[p, false, q, false]], "Regarde où la courbe est " + (pos ? "au-dessus" : "en dessous") + " de l'axe horizontal."), TS(inside ? [[p, true, q, true]] : [[-Infinity, false, p, true], [q, true, Infinity, false]], "Inégalité stricte : les zéros sont exclus.")] }); },
() => { const h = R.int(-3, 3), k = R.int(-4, 2), up = R.rand() < 0.5, f = (x) => (up ? 0.5 : -0.5) * (x - h) ** 2 + k, inc = R.rand() < 0.5, ivs = up === inc ? [[h, true, Infinity, false]] : [[-Infinity, false, h, true]];
return QS("La courbe représente une fonction " + M("f") + ". Sur quel intervalle " + M("f") + " est-elle " + (inc ? "croissante" : "décroissante") + " ?", ivs, "La parabole " + (up ? "descend puis monte" : "monte puis descend") + ", avec son sommet en " + M("x = " + h) + " : " + M(IT(ivs)) + ".",
{ ctx: "variations", fig: PL([{ f }]), guide: [GS("Abscisse du sommet ?", h, M(h) + "."), GSS("Intervalle ?", ivs, M(IT(ivs)) + ".")], traps: [TS(up === inc ? [[-Infinity, false, h, true]] : [[h, true, Infinity, false]], "Croissante = la courbe monte quand on va vers la droite."), TS(up === inc ? [[k, true, Infinity, false]] : [[-Infinity, false, k, true]], "Un intervalle de variation se lit sur l'axe des x.")] }); },
() => { const p = R.int(-3, 0), q = p + R.int(2, 4), m = pk([1, -1, 0.5]), b0 = R.int(-2, 2), f = (x) => 0.5 * (x - p) * (x - q) + m * x + b0, g = (x) => m * x + b0; if (q > 4 || Math.abs(g(p)) > 5 || Math.abs(g(q)) > 5 || !Number.isInteger(g(p)) || !Number.isInteger(g(q))) return null;
return QSet("On a tracé les graphes de " + M("f") + " (courbe) et " + M("g") + " (droite). Résous " + M("f(x) = g(x)") + ".", [p, q], "Les deux graphes se coupent en " + M("x = " + p) + " et " + M("x = " + q) + ".",
{ ctx: "f-egal-g", fig: PL([{ f }, { f: g }]), guide: [GS("Abscisse du point d'intersection de gauche ?", p, M(p) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([g(p), g(q)], "On demande les abscisses x, pas les ordonnées."), TSet([p], "Les graphes se coupent deux fois.")] }); },
],
};


const RI = {
1: [
() => { const a = pk([1, -1]) * R.int(2, 12), x = nz(-6, 6); if (Number.isInteger(a / x) && Math.abs(x) === 1) return null;
return QN("Soit " + M("f(x) = \\frac{" + a + "}{x}") + ". Calcule " + M("f(" + x + ")") + FA + ".", a / x, M("\\frac{" + a + "}{" + x + "} = " + fT(a / x)) + ".",
{ ctx: "image-inv", guide: [GS("Image" + FA + " ?", a / x, M(fT(a / x)) + ".")], traps: [TR(x / a, "C'est " + a + " divisé par x, pas l'inverse."), TR(a * x, "On divise par x.")] }); },
() => { const a = pk([1, -1]) * R.int(2, 12), y = pk([2, 3, 4, 6, -2, -3, 5]);
return QN("Soit " + M("f(x) = \\frac{" + a + "}{x}") + ". Détermine la préimage de " + M(y) + FA + ".", a / y, M("\\frac{" + a + "}{x} = " + y + " \\iff x = \\frac{" + a + "}{" + y + "} = " + fT(a / y)) + ".",
{ ctx: "preimage-inv", guide: [GS("On résout " + M("\\frac{" + a + "}{x} = " + y) + " : " + M("x") + FA + " ?", a / y, M(fT(a / y)) + ".")], traps: [TR(y / a, "x = " + a + " ÷ " + y + " (on multiplie par x puis divise par " + y + ")."), TR(a * y, "Ça, c'est a · y ; il faut diviser.")] }); },
() => { const c = nz(-5, 5), r = R.int(2, 9);
return QN("Soit " + M("f(x) = \\sqrt{x}" + sg(c)) + ". Calcule " + M("f(" + r * r + ")") + ".", r + c, M("\\sqrt{" + r * r + "}" + sg(c) + " = " + r + sg(c) + " = " + (r + c)) + ".",
{ ctx: "image-sqrt", guide: [GS(M("\\sqrt{" + r * r + "}") + " = ?", r, M(r) + "."), GS("Image ?", r + c, M(r + c) + ".")], traps: [TR(Math.sqrt(r * r + c), "La racine porte seulement sur x : on ajoute " + c + " après."), TR(r * r + c, "N'oublie pas la racine.")] }); },
],
2: [
() => { const t = R.int(2, 5), c = t * t - t;
return QSet("Résous " + M("\\sqrt{x} = x - " + c) + ". (Attention aux solutions parasites.)", [t * t], "On élève au carré : " + M("x = (x - " + c + ")^2") + ", d'où " + M(t * t) + " et " + M((1 - t) ** 2) + ". Vérification : seule " + M("x = " + t * t) + " convient.",
{ ctx: "sqrt-lin", guide: [GSet("Solutions de " + M("x = (x - " + c + ")^2") + " ?", [t * t, (1 - t) ** 2], M(t * t) + " et " + M((1 - t) ** 2) + "."), GSet("Celles qui vérifient l'équation de départ ?", [t * t], M("\\sqrt{" + (1 - t) ** 2 + "} = " + (t - 1) + " \\ne " + ((1 - t) ** 2 - c)) + " : seule " + M(t * t) + ".")], traps: [TSet([t * t, (1 - t) ** 2], "Vérifie chaque solution : élever au carré peut ajouter des solutions parasites.")] }); },
() => { const k = nz(-6, 8), m = R.int(2, 7), x = m * m - k;
return QN("Résous " + M("\\sqrt{" + xm(-k) + "} = " + m) + ".", x, "On élève au carré : " + M(xm(-k) + " = " + m * m) + ", donc " + M("x = " + x) + ".",
{ ctx: "sqrt-const", guide: [GS("Après avoir élevé au carré : " + M(xm(-k)) + " = ?", m * m, M(m * m) + "."), GS(M("x") + " = ?", x, M(x) + ".")], traps: [TR(m - k, "Il faut élever au carré pour enlever la racine."), TR(m * m + k, "Attention au signe : " + xm(-k) + " = " + m * m + ".")] }); },
() => { const r = R.int(2, 6), k = r * r, a = R.rand() < 0.5 ? 1 : 4, kk = k * a;
return QSet("Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = \\frac{" + kk + "}{x}") + " et " + M("g(x) = " + (a === 1 ? "" : a) + "x") + " se coupent-ils ?", [r, -r], M("\\frac{" + kk + "}{x} = " + (a === 1 ? "" : a) + "x \\iff x^2 = " + k) + " : " + M("x = \\pm " + r) + ".",
{ ctx: "inv-lin", guide: [GS("Après avoir multiplié par x : " + M("x^2") + " = ?", k, M(k) + "."), GSet("Solutions ?", [r, -r], M(r) + " et " + M(-r) + ".")], traps: [TSet([r], "x² = " + k + " a deux solutions."), TSet([k, -k], "On cherche x tel que x² = " + k + ".")] }); },
],
3: [
() => { let p, q; do { p = nz(-5, 5); q = nz(-5, 5); } while (p === q || p + q === 0); const k = p * q, m = -(p + q);
return QSet("Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = \\frac{" + -k + "}{x}") + " et " + M("g(x) = " + lin(1, m)) + " se coupent-ils ?", [p, q], M("\\frac{" + -k + "}{x} = " + lin(1, m) + " \\iff " + tri(1, m, k) + " = 0") + " ; " + M("x = " + p) + " ou " + M("x = " + q) + ".",
{ ctx: "inv-aff", fig: FIG.plot([{ f: (x) => -k / x }, { f: (x) => x + m }], [], { grid: false, ticks: false, fit: [p, q, 2 * p, 2 * q, p / 2, q / 2], maxH: 280 }), guide: [GX("Multiplie par x et ramène à « … = 0 »", "x^2" + (m < 0 ? "-" + -m : "+" + m) + "*x" + (k < 0 ? "-" + -k : "+" + k), M(tri(1, m, k) + " = 0") + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes en factorisant.")] }); },
() => { const b = R.int(1, 4), t = b + R.int(2, 5), a = (t - b) ** 2 - t, t2 = 2 * b + 1 - t;
return QSet("Résous " + M("\\sqrt{" + xm(-a) + "} = x - " + b) + ". (Attention aux solutions parasites.)", [t], "Au carré : " + M(xm(-a) + " = (x - " + b + ")^2 \\iff " + tri(1, -(2 * b + 1), b * b - a) + " = 0") + ", d'où " + M(t) + " et " + M(t2) + ". Or " + M(t2 + " - " + b + " < 0") + " : seule " + M("x = " + t) + " convient.",
{ ctx: "sqrt-param", guide: [GSet("Solutions après avoir élevé au carré ?", [t, t2], M(t) + " et " + M(t2) + "."), GSet("Solutions de l'équation de départ ?", [t], M(t2 + " - " + b + " = " + (t2 - b)) + " < 0 : parasite.")], traps: [TSet([t, t2], "Une racine carrée n'est jamais négative : " + t2 + " − " + b + " < 0, donc " + t2 + " est parasite.")] }); },
() => { const p = pk([1, 2, 3, -2, 4]), q = pk([6, -4, 3, 12, 2]), a = p * q, r = pk([3, 4, -6, 5, 8].filter((x) => x !== p));
return QN("La courbe de " + M("f(x) = \\frac{a}{x}") + " passe par " + M("P(" + p + " ; " + q + ")") + ". Calcule " + M("f(" + r + ")") + FA + ".", a / r, M("a = " + p + " \\cdot " + par(q) + " = " + a) + ", puis " + M("f(" + r + ") = \\frac{" + a + "}{" + r + "} = " + fT(a / r)) + ".",
{ ctx: "inv-param", guide: [GS(M("a = x \\cdot f(x)") + " = ?", a, M(a) + "."), GS(M("f(" + r + ")") + FA + " ?", a / r, M(fT(a / r)) + ".")], traps: [TR(q / p / r, "a = x · y (on multiplie les coordonnées)."), TR(a * r, "f(" + r + ") = a ÷ " + r + ".")] }); },
],
};


const MA = {
1: [
() => { const x = pk([["Une piscine propose un abonnement à ", " CHF, puis ", " CHF par entrée. Combien paie-t-on en tout pour ", " entrées (en CHF) ?", "piscine"], ["Un cours de musique coûte une inscription de ", " CHF, puis ", " CHF par leçon. Combien coûtent ", " leçons en tout (en CHF) ?", "musique"], ["Un forfait de téléphone coûte ", " CHF par mois, plus ", " CHF par Go supplémentaire. Combien paie-t-on pour ", " Go supplémentaires (en CHF) ?", "forfait"]]), F = 5 * R.int(4, 16), p = R.int(3, 9), n = R.int(5, 20), v = F + p * n;
return QN(x[0] + M(F) + x[1] + M(p) + x[2] + M(n) + x[3], v, M("C(n) = " + F + " + " + p + "n") + " : " + M("C(" + n + ") = " + F + " + " + p + " \\cdot " + n + " = " + v) + " CHF.",
{ ctx: x[4], guide: [GS("Part variable (" + M(p + " \\cdot " + n) + ") ?", p * n, M(p * n) + "."), GS("Total ?", v, M(v) + " CHF.")], traps: [TR((F + p) * n, "La part fixe se paie une seule fois."), TR(p * n, "N'oublie pas la part fixe de " + F + " CHF.")] }); },
() => { const F = 5 * R.int(2, 10), p = R.int(2, 9), n1 = R.int(2, 5), n2 = n1 + R.int(2, 6), x = pk([["Une imprimerie facture ", " cartes", "cartes"], ["Un loueur de vélos facture ", " heures", "velos"]]);
return QN(x[0] + M(F + p * n1) + " CHF pour " + M(n1) + x[1] + " et " + M(F + p * n2) + " CHF pour " + M(n2) + x[1] + " (part fixe + prix par unité). Quel est le prix par unité (en CHF) ?", p, M("\\frac{" + (F + p * n2) + " - " + (F + p * n1) + "}{" + n2 + " - " + n1 + "} = \\frac{" + p * (n2 - n1) + "}{" + (n2 - n1) + "} = " + p) + " CHF.",
{ ctx: x[2], guide: [GS("Différence de prix ?", p * (n2 - n1), M(p * (n2 - n1)) + " CHF."), GS("Pour combien d'unités en plus ?", n2 - n1, M(n2 - n1) + "."), GS("Prix par unité ?", p, M(p) + " CHF.")], traps: [TR(+((F + p * n2) / n2).toFixed(4), "Le prix total contient une part fixe : compare deux commandes."), TR(F, "Ça, c'est la part fixe.")] }); },
() => { const F = pk([4, 5, 6, 7]), p = pk([2, 3, 4]), k = R.int(6, 20), B = F + p * k + R.int(0, p - 1);
return QN("Un taxi coûte " + M(F) + " CHF de prise en charge, puis " + M(p) + " CHF par km. Avec " + M(B) + " CHF, combien de km entiers peut-on parcourir au maximum ?", k, M(F + " + " + p + "x \\le " + B + " \\iff x \\le " + fT((B - F) / p)) + " : au plus " + M(k) + " km.",
{ ctx: "taxi", guide: [GS("Budget après la prise en charge ?", B - F, M(B - F) + " CHF."), GS("Nombre de km entiers ?", k, M(k) + ".")], traps: [TR(Math.floor(B / p), "Retire d'abord la prise en charge."), TR(k + 1, "On ne peut pas dépasser le budget.")] }); },
],
2: [
() => { const p1 = R.int(8, 14), p2 = p1 - R.int(2, 5), F = R.int(25, 90), n = Math.floor(F / (p1 - p2)) + 1;
return QN("Sans abonnement, l'entrée coûte " + M(p1) + " CHF. Avec un abonnement à " + M(F) + " CHF, elle coûte " + M(p2) + " CHF. À partir de combien d'entrées l'abonnement est-il strictement plus avantageux ?", n, M(F + " + " + p2 + "n < " + p1 + "n \\iff n > " + fT(F / (p1 - p2))) + " : à partir de " + M(n) + " entrées.",
{ ctx: "abonnement", guide: [GS("Économie par entrée avec l'abonnement ?", p1 - p2, M(p1 - p2) + " CHF."), GS("Plus petit entier " + M("n") + " avec " + M(n + " \\cdot " + (p1 - p2)) + " > " + M(F) + " ?", n, M(n) + ".")], traps: [TR(F / (p1 - p2), "Le nombre d'entrées est un entier, et il faut « strictement » plus avantageux."), TR(Math.ceil(F / p2), "Compare les deux tarifs : n > " + F + " ÷ " + (p1 - p2) + ".")] }); },
() => { const x = 50 * R.int(1, 8), fa = 10 * R.int(3, 9), fb = fa + x / 5;
return QN("Location d'une voiture pour un jour. Offre A : " + M(fa) + " CHF plus " + M("0{,}50") + " CHF par km. Offre B : " + M(fb) + " CHF plus " + M("0{,}30") + " CHF par km. Pour quelle distance (en km) les deux offres coûtent-elles le même prix ?", x, M(fa + " + 0{,}5x = " + fb + " + 0{,}3x \\iff 0{,}2x = " + (fb - fa)) + ", donc " + M("x = " + x) + " km.",
{ ctx: "location", guide: [GS("Différence des parts fixes ?", fb - fa, M(fb - fa) + " CHF."), GS("Distance ?", x, M((fb - fa) + " : 0{,}2 = " + x) + " km.")], traps: [TR((fb - fa) / 0.8, "On soustrait : 0,5x − 0,3x = 0,2x."), TR((fb - fa) * 0.2, "On divise par 0,2.")] }); },
() => { const F = 5 * R.int(2, 12), p = R.int(2, 9), x = pk([["un abonnement de " + M(F) + " CHF puis " + M(p) + " CHF par séance", "seance"], ["une prise en charge de " + M(F) + " CHF puis " + M(p) + " CHF par km", "km"]]);
return QX("Un tarif comprend " + x[0] + ". Écris le coût " + M("C(x)") + " pour " + M("x") + " " + (x[1] === "km" ? "km" : "séances") + ".", F + "+" + p + "*x", M("C(x) = " + F + " + " + p + "x") + ".",
{ ctx: "expr-" + x[1], guide: [GX("Expression de " + M("C(x)"), F + "+" + p + "*x", M(F + " + " + p + "x") + ".")], traps: [TX(p + "+" + F + "*x", "La part fixe ne dépend pas de x ; c'est le prix unitaire qui multiplie x."), TX("(" + F + "+" + p + ")*x", "La part fixe se paie une seule fois.")] }); },
],
3: [
() => { const v = R.int(2, 4), h1 = R.int(1, 3), h2 = h1 + R.int(2, 4), L0 = v * R.int(8, 14), L1 = L0 - v * h1, L2 = L0 - v * h2, T = L0 / v;
return QN("Une bougie brûle régulièrement. Elle mesure " + M(L1) + " cm après " + M(h1) + " h et " + M(L2) + " cm après " + M(h2) + " h. Après combien d'heures (depuis l'allumage) sera-t-elle entièrement consumée ?", T, "Elle perd " + M("\\frac{" + (L1 - L2) + "}{" + (h2 - h1) + "} = " + v) + " cm/h ; au départ " + M(L1 + " + " + v + " \\cdot " + h1 + " = " + L0) + " cm ; " + M(L0 + " : " + v + " = " + T) + " h.",
{ ctx: "bougie", guide: [GS("Vitesse de combustion (cm/h) ?", v, M(v) + "."), GS("Longueur au départ ?", L0, M(L0) + " cm."), GS("Durée totale ?", T, M(T) + " h.")], traps: [TR(L2 / v + h2 - h1, "Compte depuis l'allumage (t = 0)."), TR(L1 / v, "La bougie mesurait plus au départ : remonte à t = 0."), TR(L2 / v, "On demande la durée depuis l'allumage : ajoute les " + h2 + " h déjà passées.")] }); },
() => { const fix = 100 * R.int(6, 20), c = R.int(2, 6), pv = c + R.int(2, 6), n = Math.floor(fix / (pv - c)) + 1;
return QN("Un artisan a " + M(fix) + " CHF de frais fixes. Chaque objet lui coûte " + M(c) + " CHF et il le vend " + M(pv) + " CHF. Combien d'objets doit-il vendre au minimum pour faire un bénéfice (strictement positif) ?", n, "Bénéfice " + M("B(n) = " + (pv - c) + "n - " + fix) + " ; " + M("B(n) > 0 \\iff n > " + fT(fix / (pv - c))) + " : " + M(n) + " objets.",
{ ctx: "benefice", guide: [GS("Gain par objet vendu ?", pv - c, M(pv - c) + " CHF."), GS("Nombre minimum d'objets ?", n, M(n) + ".")], traps: [TR(fix / (pv - c), "Il faut un bénéfice strictement positif, et un nombre entier d'objets."), TR(Math.floor(fix / pv) + 1, "Chaque objet ne rapporte que " + (pv - c) + " CHF (prix de vente − coût).")] }); },
() => { const V = 10 * R.int(4, 7), c = pk([5, 6, 8]), r = R.int(5, 10), d = ((V - r) / c) * 100; if (!Number.isInteger(d)) return null;
return QN("Le réservoir d'une voiture contient " + M(V) + " L. Elle consomme " + M(c) + " L aux 100 km. Après combien de km reste-t-il " + M(r) + " L ?", d, M("R(x) = " + V + " - " + fT(c / 100) + "x") + " ; " + M("R(x) = " + r + " \\iff x = \\frac{" + (V - r) + "}{" + fT(c / 100) + "} = " + d) + " km.",
{ ctx: "reservoir", guide: [GS("Litres consommés ?", V - r, M(V - r) + " L."), GS("Distance (km) ?", d, M((V - r) + " : " + c + " \\cdot 100 = " + d) + " km.")], traps: [TR((r / c) * 100, "On cherche quand il RESTE " + r + " L : il a consommé " + (V - r) + " L."), TR((V / c) * 100, "Ça, c'est la distance jusqu'à la panne sèche.")] }); },
],
};


const xmT = (a) => "(" + xm(a) + ")";
const TF = {
1: [
() => { const a = nz(-5, 5), b = nz(-5, 5);
return QP("Le graphe de " + M("g(x) = " + xmT(a) + "^2" + sg(b)) + " est obtenu en déplaçant celui de " + M("f(x) = x^2") + ". Quel est le sommet de la parabole de " + M("g") + " ? Réponds « x ; y ».", [a, b], M(xmT(a) + "^2") + " décale de " + M(a) + " horizontalement, " + M(sg(b).trim()) + " de " + M(b) + " verticalement : " + M("(0 ; 0) \\to (" + a + " ; " + b + ")") + ".",
{ ctx: "sommet", fig: PL([{ f: (x) => x * x, dash: true }]), guide: [GS("Décalage horizontal (négatif = vers la gauche) ?", a, M(xmT(a)) + " : " + M(a) + "."), GP("Sommet ?", [a, b], M("(" + a + " ; " + b + ")") + ".")], traps: [TP([-a, b], M(xm(a)) + " décale de " + a + " : le signe dans la parenthèse est inversé."), TP([b, a], "Abscisse d'abord (horizontal), puis ordonnée.")] }); },
() => { const a = nz(-5, 5), b = nz(-5, 5);
return QX("On décale la parabole " + M("y = x^2") + " de " + M(Math.abs(a)) + " vers la " + (a > 0 ? "droite" : "gauche") + " et de " + M(Math.abs(b)) + " vers le " + (b > 0 ? "haut" : "bas") + ". Écris l'expression de la nouvelle fonction " + M("g(x)") + ".", "(x" + (a > 0 ? "-" + a : "+" + -a) + ")^2" + (b > 0 ? "+" + b : "-" + -b), M("g(x) = " + xmT(a) + "^2" + sg(b)) + ".",
{ ctx: "ecrire-g", guide: [GX("Expression de " + M("g(x)"), "(x" + (a > 0 ? "-" + a : "+" + -a) + ")^2" + (b > 0 ? "+" + b : "-" + -b), M(xmT(a) + "^2" + sg(b)) + ".")], traps: [TX("(x" + (a > 0 ? "+" + a : "-" + -a) + ")^2" + (b > 0 ? "+" + b : "-" + -b), "Vers la droite de " + Math.abs(a) + " : on remplace x par x − " + Math.abs(a) + " (signe inversé)."), TX("x^2" + (a > 0 ? "-" + a : "+" + -a) + (b > 0 ? "+" + b : "-" + -b), "Le décalage horizontal se fait dans la parenthèse : (x − a)².")] }); },
() => { const a = nz(-5, 5), b = nz(-4, 4), f = pk([["|x|", "abs"], ["x^2", "carre"]]);
return QN("Le graphe de " + M("g(x) = " + (f[1] === "abs" ? "|" + xm(a) + "|" : xmT(a) + "^2") + sg(b)) + " est celui de " + M("f(x) = " + f[0]) + " déplacé. De combien d'unités est-il décalé horizontalement (vers la droite : positif, vers la gauche : négatif) ?", a, M(xm(a)) + " : décalage de " + M(a) + ".",
{ ctx: "decalage-h-" + f[1], guide: [GS("Décalage horizontal ?", a, "On remplace x par " + M(xm(a)) + " : " + M(a) + ".")], traps: [TR(-a, M(xm(a)) + " décale de " + a + " (le signe est inversé dans la parenthèse)."), TR(b, "Ça, c'est le décalage vertical.")] }); },
],
2: [
() => { const p = R.int(-4, 4), q = R.int(-4, 4), a = nz(-4, 4), b = nz(-4, 4);
return QP("Le point " + M("P(" + p + " ; " + q + ")") + " est sur le graphe de " + M("f") + ". On pose " + M("g(x) = f" + xmT(a) + sg(b)) + ". Quel point du graphe de " + M("g") + " correspond à " + M("P") + " ? Réponds « x ; y ».", [p + a, q + b], "Translation de " + M(a) + " horizontalement et " + M(b) + " verticalement : " + M("(" + (p + a) + " ; " + (q + b) + ")") + ".",
{ ctx: "point", guide: [GS("Nouvelle abscisse (" + M(p + sg(a)) + ") ?", p + a, M(p + a) + "."), GP("Point ?", [p + a, q + b], M("(" + (p + a) + " ; " + (q + b) + ")") + ".")], traps: [TP([p - a, q + b], "f(x − a) décale de +a horizontalement."), TP([p + b, q + a], "Le décalage horizontal est dans la parenthèse, le vertical à l'extérieur.")] }); },
() => { const h = nz(-3, 3), k = nz(-4, 4), a = nz(-3, 3), b = nz(-3, 3);
return QP("Soit " + M("f(x) = " + xmT(h) + "^2" + sg(k)) + " et " + M("g(x) = f" + xmT(a) + sg(b)) + ". Quel est le sommet de la parabole de " + M("g") + " ? Réponds « x ; y ».", [h + a, k + b], "Sommet de " + M("f") + " : " + M("(" + h + " ; " + k + ")") + " ; translation " + M("(" + a + " ; " + b + ")") + " : " + M("(" + (h + a) + " ; " + (k + b) + ")") + ".",
{ ctx: "sommet-compose", guide: [GP("Sommet de " + M("f") + " ?", [h, k], M("(" + h + " ; " + k + ")") + "."), GP("Sommet de " + M("g") + " ?", [h + a, k + b], M("(" + (h + a) + " ; " + (k + b) + ")") + ".")], traps: [TP([h - a, k + b], "f(x − a) décale de +a vers la droite."), TP([a, b], "Pars du sommet de f, pas de (0 ; 0).")] }); },
() => { const h = nz(-4, 4), k = nz(-4, 4), a = nz(-3, 3), b = nz(-3, 3), min = R.rand() < 0.5, X = h + a, Y = k + b; if (X === 0 || Y === 0 || X === h || Y === k) return null;
return QN("Soit " + M("f(x) = |" + xm(h) + "|" + sg(k)) + " et " + M("g(x) = f" + xmT(a) + sg(b)) + ". " + (min ? "Quelle est la valeur minimale de " + M("g") + " ?" : "Pour quelle valeur de " + M("x") + " le minimum de " + M("g") + " est-il atteint ?"), min ? Y : X, "La pointe du « V » de " + M("f") + " est en " + M("(" + h + " ; " + k + ")") + " ; la translation " + M("(" + a + " ; " + b + ")") + " l'amène en " + M("(" + X + " ; " + Y + ")") + ". " + (min ? "Minimum de " + M("g") + " : " + M(Y) : "Minimum atteint en " + M("x = " + X)) + ".",
{ ctx: min ? "abs-min" : "abs-xmin", fig: PL([{ f: (x) => Math.abs(x - h) + k, dash: true }]), guide: [GP("Pointe du V de " + M("f") + " ? (« x ; y »)", [h, k], M("(" + h + " ; " + k + ")") + "."), GP("Pointe du V de " + M("g") + " ?", [X, Y], M("(" + h + sg(a) + " \\,;\\, " + k + sg(b) + ") = (" + X + " ; " + Y + ")") + "."), GS("Réponse ?", min ? Y : X, M(min ? Y : X) + ".")],
traps: [TR(min ? X : Y, min ? "La valeur minimale est une ordonnée." : "On demande l'abscisse x."), TR(min ? k - b : h - a, min ? "+ " + b + " à l'extérieur : on monte (ou descend) de " + b + "." : "f(x − a) décale de +a vers la droite."), TR(min ? k : h, "C'est le sommet de f ; il faut encore appliquer la translation.")] }); },
],
3: [
() => { const p = R.int(-3, 3), q = nz(-4, 4), a = nz(-3, 3), b = nz(-4, 4), k = pk([-1, 2, -2, 3]);
return QP("Le point " + M("P(" + p + " ; " + q + ")") + " est sur le graphe de " + M("f") + ". On pose " + M("g(x) = " + (k === -1 ? "-" : k) + "f" + xmT(a) + sg(b)) + ". Quel point du graphe de " + M("g") + " correspond à " + M("P") + " ? Réponds « x ; y ».", [p + a, k * q + b], "Abscisse : " + M(p + sg(a) + " = " + (p + a)) + ". Ordonnée : " + M(k + " \\cdot " + par(q) + sg(b) + " = " + (k * q + b)) + ".",
{ ctx: "point-k", guide: [GS("Nouvelle abscisse ?", p + a, M(p + a) + "."), GS("Nouvelle ordonnée (" + M(k + " \\cdot " + par(q) + sg(b)) + ") ?", k * q + b, M(k * q + b) + "."), GP("Point ?", [p + a, k * q + b], M("(" + (p + a) + " ; " + (k * q + b) + ")") + ".")], traps: [TP([p + a, k * (q + b)], "On multiplie d'abord par " + k + ", puis on ajoute " + b + "."), TP([p - a, k * q + b], "f(x − a) décale de +a.")] }); },
() => { const x0 = R.int(-2, 4), a = nz(-3, 3), y0 = nz(-6, 6), k = pk([2, 3, -1, -2]), b = nz(-5, 5), X = x0 + a, v = k * y0 + b;
return QN("On sait que " + M("f(" + x0 + ") = " + y0) + ". Soit " + M("g(x) = " + (k === -1 ? "-" : k) + "f" + xmT(a) + sg(b)) + ". Calcule " + M("g(" + X + ")") + ".", v, M("g(" + X + ") = " + (k === -1 ? "-" : k) + "f(" + X + sg(-a) + ")" + sg(b) + " = " + (k === -1 ? "-" : k) + "f(" + x0 + ")" + sg(b) + " = " + k + " \\cdot " + par(y0) + sg(b) + " = " + v) + ".",
{ ctx: "calcul-g", guide: [GS("Dans la parenthèse : " + M(X + sg(-a)) + " = ?", x0, M(x0) + "."), GS(M("g(" + X + ")") + " = ?", v, M(v) + ".")], traps: [TR(k * (y0 + b), "On multiplie f(" + x0 + ") par " + k + ", puis on ajoute " + b + "."), TR(y0 + b, "N'oublie pas le facteur " + k + ".")] }); },
() => { const h = nz(-4, 4), k = nz(-5, 5), b = -2 * h, c = h * h + k;
return QP("Quelle translation (« horizontal ; vertical ») envoie la parabole " + M("y = x^2") + " sur " + M("y = " + tri(1, b, c)) + " ?", [h, k], "Forme canonique : " + M(tri(1, b, c) + " = " + xmT(h) + "^2" + sg(k)) + " : translation " + M("(" + h + " ; " + k + ")") + ".",
{ ctx: "canonique", guide: [GS("Abscisse du sommet " + M("-\\frac{b}{2}") + " ?", h, M(h) + "."), GS("Ordonnée du sommet " + M("f(" + h + ")") + " ?", k, M(k) + "."), GP("Translation ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([-h, k], "x_S = −b ÷ 2 = " + h + "."), TP([h, c], c + " est l'ordonnée à l'origine, pas celle du sommet.")] }); },
],
};


const opA = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };
const AB = (r) => "|" + xm(r) + "|";
const setT = (vs) => vs.length ? M("S = \\{" + vs.map(fT).join(" \\,;\\, ") + "\\}") : M("S = \\varnothing");
const AV = {
1: [
() => { const a = -R.int(2, 9), p = R.int(1, 6), q = p + R.int(2, 9), v = -a - (q - p); if (v === 0) return null;
return QN("Calcule " + M("|" + a + "| - |" + p + " - " + q + "|") + ".", v, M("|" + a + "| = " + -a) + " et " + M("|" + p + " - " + q + "| = |" + (p - q) + "| = " + (q - p)) + ", donc " + M(-a + " - " + (q - p) + " = " + v) + ".",
{ ctx: "calcul", guide: [GS(M("|" + a + "|") + " = ?", -a, M(-a) + " : la distance de " + M(a) + " à 0."), GS(M(p + " - " + q) + " = ?", p - q, M(p - q) + "."), GS(M("|" + (p - q) + "|") + " = ?", q - p, M(q - p) + "."), GS("Résultat ?", v, M(-a + " - " + (q - p) + " = " + v) + ".")],
traps: [TR(a - (p - q), "Une valeur absolue n'est jamais négative : " + M("|" + a + "| = " + -a) + "."), TR(-a + (p - q), M("|" + (p - q) + "| = " + (q - p)) + ", pas " + M(p - q) + "."), TR(Math.abs(a - p + q), "On calcule chaque valeur absolue séparément, puis on soustrait.")] }); },
() => { const a = -R.int(2, 12), b = R.int(1, 12), d = b - a, c = pk([
["temperature", "Le matin, le thermomètre indique " + M(a + "\\,°\\text{C}") + " ; l'après-midi, " + M(b + "\\,°\\text{C}") + ". De combien de degrés la température a-t-elle monté ?"],
["droite", "Sur une droite graduée, quelle est la distance entre les points d'abscisses " + M(a) + " et " + M(b) + " ?"],
["altitude", "Une plongeuse est à " + M(-a + " \\text{ m}") + " sous le niveau de la mer (altitude " + M(a + " \\text{ m}") + "), une mouette vole à " + M(b + " \\text{ m}") + " au-dessus. Quelle distance verticale les sépare (en m) ?"]]);
return QN(c[1], d, (c[0] === "temperature" ? "Écart " : "Distance ") + M("= |" + b + " - " + par(a) + "| = |" + b + " + " + -a + "| = " + d) + ".",
{ ctx: c[0], guide: [GS(M(b + " - " + par(a)) + " = ?", d, M(b + " + " + -a + " = " + d) + " : soustraire un négatif, c'est ajouter."), GS("Et dans l'autre sens, " + M(a + " - " + b) + " = ?", a - b, M(a - b) + " : même distance, au signe près ; la distance est la valeur absolue."), GS("Distance ?", d, M(d) + ".")],
traps: [TR(b + a, M(b + " - " + par(a)) + " = " + M(b + " + " + -a) + " : soustraire un négatif, c'est ajouter."), TR(a - b, "Une distance est positive : on prend la valeur absolue.")] }); },
() => { const a = nz(-6, 6), b = R.int(1, 8);
return QSet("Résous " + M(AB(a) + " = " + b) + ". Sépare les solutions par « ; ».", [a - b, a + b], M(xm(a) + " = " + b) + " donne " + M("x = " + (a + b)) + " ; " + M(xm(a) + " = -" + b) + " donne " + M("x = " + (a - b)) + ". " + setT([a - b, a + b]) + " : les deux nombres à distance " + M(b) + " de " + M(a) + ".",
{ ctx: "eq-simple", guide: [GS("Premier cas, " + M(xm(a) + " = " + b) + " : " + M("x") + " = ?", a + b, M(a + b) + "."), GS("Deuxième cas, " + M(xm(a) + " = -" + b) + " : " + M("x") + " = ?", a - b, M(a - b) + "."), GSet("Les solutions ?", [a - b, a + b], setT([a - b, a + b]) + ".")],
traps: [TSet([a + b], "Il y a deux nombres à distance " + b + " de " + a + " : n'oublie pas le cas « = −" + b + " »."), TSet([b - a, -b - a], M(AB(a) + " = " + b) + " : " + M(xm(a) + " = \\pm " + b) + ", donc " + M("x = " + a + " \\pm " + b) + " (attention au signe).")] }); },
() => { const a = nz(-5, 5), c = nz(-4, 4), k = a + pk([-1, 1]) * R.int(2, 6), v = Math.abs(k - a) + c;
return QN("Soit " + M("f(x) = " + AB(a) + sg(c)) + ". Calcule " + M("f(" + k + ")") + ".", v, M("f(" + k + ") = |" + k + sg(-a) + "|" + sg(c) + " = |" + (k - a) + "|" + sg(c) + " = " + Math.abs(k - a) + sg(c) + " = " + v) + ".",
{ ctx: "image", guide: [GS(M(k + sg(-a)) + " = ?", k - a, M(k - a) + "."), GS(M("|" + (k - a) + "|") + " = ?", Math.abs(k - a), M(Math.abs(k - a)) + "."), GS(M("f(" + k + ")") + " = ?", v, M(Math.abs(k - a) + sg(c) + " = " + v) + ".")],
traps: [TR(k - a + c, "La valeur absolue rend positif : " + M("|" + (k - a) + "| = " + Math.abs(k - a)) + "."), TR(Math.abs(k + a) + c, "On remplace x par " + k + " dans " + M(xm(a)) + " : attention au signe.")] }); },
],
2: [
() => { const k = pk([2, 3, 4, -2]), c = nz(-7, 7), b = R.int(1, 9), s1 = (b - c) / k, s2 = (-b - c) / k; if (den(s1) > 4 || den(s2) > 4) return null;
const e = (k === -2 ? "-2" : k) + "x" + sg(c);
return QSet("Résous " + M("|" + e + "| = " + b) + ". Sépare les solutions par « ; »" + FA + ".", [s1, s2], M(e + " = " + b) + " donne " + M("x = " + fT(s1)) + " ; " + M(e + " = -" + b) + " donne " + M("x = " + fT(s2)) + ".",
{ ctx: "eq-lin", guide: [GS("Cas " + M(e + " = " + b) + " : " + M("x") + " = ?", s1, M(k + "x = " + (b - c)) + ", " + M("x = " + fT(s1)) + "."), GS("Cas " + M(e + " = -" + b) + " : " + M("x") + " = ?", s2, M(k + "x = " + (-b - c)) + ", " + M("x = " + fT(s2)) + "."), GSet("Les solutions ?", [s1, s2], setT([s1, s2]) + ".")],
traps: [TSet([s1], "Deux cas : " + M(e + " = " + b) + " ou " + M(e + " = -" + b) + "."), TSet([(b + c) / k, (-b + c) / k], "On retire " + M(c) + " (on ne l'ajoute pas) avant de diviser par " + M(k) + ".")] }); },
() => { const m = pk([2, 3, 4]), a = nz(-6, 6), r = R.int(1, 6), c = nz(-8, 8), d = m * r + c;
return QSet("Résous " + M(m + AB(a) + sg(c) + " = " + d) + ". Sépare les solutions par « ; ».", [a - r, a + r], "On isole la valeur absolue : " + M(m + AB(a) + " = " + (d - c)) + ", " + M(AB(a) + " = " + r) + ". Puis " + M("x = " + a + " \\pm " + r) + " : " + setT([a - r, a + r]) + ".",
{ ctx: "isoler", guide: [GS("On isole d'abord la valeur absolue : " + M(AB(a)) + " = ?", r, M(m + AB(a) + " = " + (d - c)) + ", on divise par " + M(m) + " : " + M(r) + "."), GS("Plus petite solution ?", a - r, M(a + " - " + r + " = " + (a - r)) + "."), GSet("Les solutions ?", [a - r, a + r], setT([a - r, a + r]) + ".")],
traps: [TSet([a - (d - c), a + (d - c)], "Divise par " + m + " avant de séparer les deux cas."), TSet([a + r], "Deux nombres sont à distance " + r + " de " + a + ".")] }); },
() => { const a = nz(-6, 6), c = R.int(3, 9), d = c - R.int(1, c + 3), r = d - c;
return QSet("Résous " + M(AB(a) + " + " + c + " = " + d) + ". (Écris « aucune » s'il n'y a pas de solution.)", [], "On isole : " + M(AB(a) + " = " + r) + ". Une valeur absolue est toujours positive ou nulle : aucune solution, " + M("S = \\varnothing") + ".",
{ ctx: "impossible", guide: [GS("On isole : " + M(AB(a)) + " = ?", r, M(d + " - " + c + " = " + r) + "."), GSet("Une valeur absolue peut-elle valoir " + M(r) + " ? Solutions (« aucune » s'il n'y en a pas) ?", [], "Non : une distance n'est jamais négative. Aucune solution.")],
traps: [TSet([a + r, a - r], "Une valeur absolue ne peut pas être négative : " + M(AB(a) + " = " + r) + " est impossible.")] }); },
() => { const a = nz(-5, 5), c = nz(-4, 4), r = R.int(1, 6), y = c + r;
return QSet("Soit " + M("f(x) = " + AB(a) + sg(c)) + ". Détermine les préimages de " + M(y) + ". Sépare-les par « ; ».", [a - r, a + r], M(AB(a) + sg(c) + " = " + y) + " donne " + M(AB(a) + " = " + r) + ", donc " + M("x = " + a + " \\pm " + r) + " : " + setT([a - r, a + r]) + ".",
{ ctx: "preimage", guide: [GS("On résout " + M("f(x) = " + y) + ". " + M(AB(a)) + " = ?", r, M(y + sg(-c) + " = " + r) + "."), GSet("Préimages ?", [a - r, a + r], setT([a - r, a + r]) + ".")],
traps: [TSet([a - y, a + y], "On retire d'abord " + M(c) + " : " + M(AB(a) + " = " + r) + "."), TSet([a + r], "Il y a deux préimages.")] }); },
],
3: [
() => { let e; const a = nz(-6, 6); do e = nz(-6, 6); while (e === a || (a + e) % 2 !== 0); const mid = (a + e) / 2;
return QSet("Résous " + M(AB(a) + " = " + AB(e)) + ".", [mid], "La distance de " + M("x") + " à " + M(a) + " égale sa distance à " + M(e) + " : " + M("x") + " est le milieu, " + M("x = \\frac{" + a + " + " + par(e) + "}{2} = " + mid) + ". (Par le calcul : " + M(xm(a) + " = " + xm(e)) + " est impossible, " + M(xm(a) + " = -(" + xm(e) + ")") + " donne " + M("x = " + mid) + ".)",
{ ctx: "milieu", guide: [GS("Le nombre cherché est à égale distance de " + M(a) + " et de " + M(e) + " : c'est leur milieu. Milieu = ?", mid, M("\\frac{" + a + " + " + par(e) + "}{2} = " + mid) + "."), GSet("Solutions ?", [mid], setT([mid]) + ".")],
traps: [TSet([a, e], "Les solutions sont les x à égale distance de " + a + " et de " + e + " : un seul nombre, le milieu."), TSet([-mid], "Milieu : demi-somme " + M("\\frac{" + a + " + " + par(e) + "}{2}") + ".")] }); },
() => { const a = nz(-6, 6), k = pk([2, 3, -2, -3]), c = R.int(-6, 6), x1 = (c + a) / (1 - k), x2 = (a - c) / (1 + k);
if (!Number.isInteger(x1) || !Number.isInteger(x2) || x1 === x2) return null; const v1 = k * x1 + c >= 0, v2 = k * x2 + c >= 0; if (v1 === v2) return null; const s = v1 ? x1 : x2, bad = v1 ? x2 : x1, rhs = lin(k, c);
return QSet("Résous " + M(AB(a) + " = " + rhs) + ".", [s], "Cas 1 : " + M(xm(a) + " = " + rhs) + " donne " + M("x = " + x1) + ". Cas 2 : " + M("-(" + xm(a) + ") = " + rhs) + " donne " + M("x = " + x2) + ". Le membre de droite est une distance, il doit être positif : en " + M("x = " + bad) + ", " + M(rhs) + " vaut " + M(k * bad + c) + " (rejeté). " + setT([s]) + ".",
{ ctx: "verif", guide: [GS("Cas 1, " + M(xm(a) + " = " + rhs) + " : " + M("x") + " = ?", x1, M("x = " + x1) + "."), GS("Cas 2, " + M("-(" + xm(a) + ") = " + rhs) + " : " + M("x") + " = ?", x2, M("x = " + x2) + "."), GSet("Le membre de droite doit être positif ou nul (c'est une distance). Solutions retenues ?", [s], "En " + M("x = " + bad) + ", " + M(rhs + " = " + (k * bad + c)) + " < 0 : rejeté. " + setT([s]) + ".")],
traps: [TSet([x1, x2], "Vérifie chaque valeur : " + M(rhs) + " doit être positif ou nul. L'une des deux est à rejeter.")] }); },
() => { const a = nz(-5, 5), b = R.int(1, 6), op = pk(["<", "<=", ">", ">="]), inside = op[0] === "<", inc = op.length === 2;
const ivs = inside ? [[a - b, inc, a + b, inc]] : [[-Infinity, false, a - b, inc], [a + b, inc, Infinity, false]], wrong = inside ? [[-Infinity, false, a - b, !inc], [a + b, !inc, Infinity, false]] : [[a - b, !inc, a + b, !inc]];
return QS("Résous " + M(AB(a) + " " + opA[op] + " " + b) + ". Donne l'ensemble des solutions (intervalle ou réunion d'intervalles).", ivs, M(AB(a)) + " est la distance de " + M("x") + " à " + M(a) + ". Elle est " + (inside ? "inférieure" : "supérieure") + " à " + M(b) + (inside ? " entre " : " à l'extérieur de ") + M(a - b) + " et " + M(a + b) + " : " + M("S = " + SolSet.show(ivs)) + ".",
{ ctx: "inequation", guide: [GS("Nombres à distance exactement " + M(b) + " de " + M(a) + " : le plus petit ?", a - b, M(a + " - " + b + " = " + (a - b)) + "."), GS("Le plus grand ?", a + b, M(a + b) + "."), GSS("Les x " + (inside ? "plus proches" : "plus éloignés") + " de " + M(a) + " (distance " + M(opA[op] + " " + b) + ") : ensemble ?", ivs, M("S = " + SolSet.show(ivs)) + ".")],
traps: [TS(wrong, inside ? "Distance plus petite que " + b + " : entre les deux bornes." : "Distance plus grande que " + b + " : à l'extérieur des deux bornes."), TS(inside ? [[a - b, !inc, a + b, !inc]] : [[-Infinity, false, a - b, !inc], [a + b, !inc, Infinity, false]], "Crochets : « ≤ » et « ≥ » gardent les bornes, « < » et « > » les excluent.")] }); },
],
};


const PCW = (p1, c, p2) => M("f(x) = \\begin{cases} " + p1 + " & \\text{si } x < " + c + " \\\\ " + p2 + " & \\text{si } x \\ge " + c + " \\end{cases}");

const chf = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", "{,}"));
const TARIFS = [
["parking", (F, s, p) => "Un parking coûte " + M(chf(F)) + " CHF pour les " + s + " premières heures (ou moins), puis " + M(chf(p)) + " CHF par heure supplémentaire.", "heures", "Combien paie-t-on pour", "d'heures", "premières"],
["taxi", (F, s, p) => "Un taxi facture " + M(chf(F)) + " CHF pour les " + s + " premiers kilomètres (ou moins), puis " + M(chf(p)) + " CHF par kilomètre supplémentaire.", "km", "Prix d'une course de", "de km", "premiers"],
["forfait", (F, s, p) => "Un abonnement mobile coûte " + M(chf(F)) + " CHF par mois avec " + s + " Go inclus, puis " + M(chf(p)) + " CHF par Go supplémentaire.", "Go", "Facture d'un mois avec", "de Go", "premiers"],
["velo", (F, s, p) => "La location d'un vélo coûte " + M(chf(F)) + " CHF pour les " + s + " premières heures (ou moins), puis " + M(chf(p)) + " CHF par heure en plus.", "heures", "Prix pour", "d'heures", "premières"],
];
const tarif = () => { const T = pk(TARIFS), F = R.int(3, 25), s = R.int(2, 5), p = pk([1.5, 2, 2.5, 3, 4]); return { T, F, s, p }; };
const MO = {
1: [
() => { const a = nz(-3, 3), b = nz(-4, 4), c = R.int(-1, 2), e = nz(-4, 3), k = pk([c - R.int(1, 3), c, c + R.int(1, 2)]), first = k < c, v = first ? a * k + b : k * k + e, other = first ? k * k + e : a * k + b;
if (other === v) return null;
return QN("On donne " + PCW(lin(a, b), c, tri(1, 0, e)) + ". Calcule " + M("f(" + k + ")") + ".", v, M(k) + (first ? " est plus petit que " + M(c) + " : premier morceau, " + M("f(" + k + ") = " + a + " \\cdot " + par(k) + sg(b) + " = " + v) : " n'est pas plus petit que " + M(c) + " : second morceau, " + M("f(" + k + ") = " + par(k) + "^2" + sg(e) + " = " + v)) + ".",
{ ctx: "image", fig: PL([{ f: (x) => a * x + b, to: c - 0.001 }, { f: (x) => x * x + e, from: c }], { yr: [-6, 8] }), guide: [GS("On compare " + M(k) + " à la frontière " + M(c) + ". Numéro du morceau à utiliser (1 ou 2) ?", first ? 1 : 2, first ? M(k + " < " + c) + " : morceau 1." : M(k + " \\ge " + c) + " : morceau 2" + (k === c ? " (à la frontière, « ≥ » : c'est le second)." : ".")), GS(M("f(" + k + ")") + " = ?", v, M(v) + ".")],
traps: [TR(other, k === c ? "À la frontière x = " + c + ", c'est « x ≥ " + c + " » qui s'applique : le second morceau." : "Mauvais morceau : compare d'abord " + k + " à " + c + ".")] }); },
() => { const c = R.int(-1, 2), a = pk([1, -1, 2]), b = R.int(-2, 3), d = pk([-1, 1, -2, 0.5]), g = a * c + b + pk([0, 2, -2]) - d * c, f = (x) => (x < c ? a * x + b : d * x + g);
const xs = [-4, -3, -2, -1, 0, 1, 2, 3, 4].filter((x) => Number.isInteger(f(x)) && Math.abs(f(x)) <= 5 && x !== c && f(x) !== 0 && f(x) !== 1);  if (!xs.length) return null; const k = pk(xs), v = f(k), wrongPiece = k < c ? d * k + g : a * k + b;
return QN("La fonction " + M("f") + " est définie par morceaux (graphique). Lis " + M("f(" + k + ")") + ".", v, "En " + M("x = " + k) + ", on est sur la partie " + (k < c ? "gauche" : "droite") + " de la courbe : on lit " + M("f(" + k + ") = " + v) + ".",
{ ctx: "lecture", fig: PL([{ f: (x) => a * x + b, to: c - 0.001 }, { f: (x) => d * x + g, from: c }]), guide: [GS("En " + M("x = " + k) + ", la courbe est-elle sur la partie gauche (1) ou droite (2) ?", k < c ? 1 : 2, k < c ? "Gauche : " + M(k + " < " + c) + "." : "Droite : " + M(k + " \\ge " + c) + "."), GS("Ordonnée lue ?", v, M(v) + ".")],
traps: [TR(wrongPiece, "Ce morceau-là ne vaut que de l'autre côté de x = " + c + "."), TR(k, "f(" + k + ") est une ordonnée (hauteur), pas une abscisse.")] }); },
() => { const { T, F, s, p } = tarif(), t = R.rand() < 0.25 ? R.int(1, s) : s + R.int(1, 6), extra = Math.max(0, t - s), v = F + p * extra;
return QN(T[1](F, s, p, t) + " " + T[3] + " " + t + " " + T[2] + " ? (en CHF)", v, extra ? M(t + " - " + s + " = " + extra) + " " + T[2] + " en plus : " + M(chf(F) + " + " + extra + " \\cdot " + chf(p) + " = " + chf(v)) + " CHF." : M(t + " \\le " + s) + " : seulement le prix de base, " + M(chf(F)) + " CHF.",
{ ctx: "tarif-" + T[0], guide: [GS("Combien " + T[4] + " au-delà des " + s + " " + T[5] + " ?", extra, extra ? M(t + " - " + s + " = " + extra) + "." : "Aucune : " + M(t + " \\le " + s) + "."), GS("Supplément (CHF) ?", p * extra, M(extra + " \\cdot " + chf(p) + " = " + chf(p * extra)) + "."), GS("Total (CHF) ?", v, M(chf(v)) + ".")],
traps: [TR(F + p * t, "Le supplément ne compte qu'au-delà des " + s + " " + T[5] + "."), TR(p * extra, "N'oublie pas le prix de base, " + chf(F).replace("{,}", ",") + " CHF."), TR(p * t, "Fonction par morceaux : prix de base jusqu'à " + s + ", puis supplément.")] }); },
],
2: [
() => { const c = R.int(0, 2), a = nz(-3, 3), b = R.int(-4, 4), x1 = R.int(c - 4, c + 2), y = a * x1 + b, r = R.int(1, 4), e = y - r * r;
const sols = [...new Set([...(x1 < c ? [x1] : []), ...[r, -r].filter((x) => x >= c)])], all = [...new Set([x1, r, -r])];
if (all.length === sols.length) return null;
return QSet("On donne " + PCW(lin(a, b), c, tri(1, 0, e)) + ". Résous " + M("f(x) = " + y) + ". (Sépare les solutions par « ; » ; « aucune » s'il n'y en a pas.)", sols,
"Morceau 1 : " + M(lin(a, b) + " = " + y + " \\Rightarrow x = " + x1) + (x1 < c ? " (gardé, " + M(x1 + " < " + c) + ")" : " (rejeté, " + M(x1 + " \\ge " + c) + ")") + ". Morceau 2 : " + M("x^2 = " + r * r + " \\Rightarrow x = \\pm " + r) + ", on garde ceux qui sont " + M("\\ge " + c) + ". " + setT(sols) + ".",
{ ctx: "equation", guide: [GS("Morceau 1 : " + M(lin(a, b) + " = " + y) + ", " + M("x") + " = ?", x1, M("x = " + x1) + (x1 < c ? " : il est bien " + M("< " + c) + ", on le garde." : " : il n'est pas " + M("< " + c) + ", on le rejette.")), GS("Morceau 2 : " + M(tri(1, 0, e) + " = " + y) + ". " + M("x^2") + " = ?", r * r, M("x = " + r) + " ou " + M("x = -" + r) + " ; on garde ceux qui sont " + M("\\ge " + c) + "."), GSet("Solutions retenues ?", sols, setT(sols) + ".")],
traps: [TSet(all, "Chaque solution doit être dans l'intervalle de son morceau : vérifie avec la frontière " + c + ".")] }); },
() => { const a = nz(-6, 6), left = R.rand() < 0.5;
const e = left ? "-x" + sg(a) : xm(a), ex = left ? a + "-x" : "x" + (a < 0 ? "+" + -a : "-" + a), t = left ? a - R.int(1, 4) : a + R.int(1, 4);
return QX("Pour " + M(left ? "x < " + a : "x \\ge " + a) + ", écris " + M(AB(a)) + " sans valeur absolue.", ex, (left ? "Si " + M("x < " + a) + ", " + M(xm(a)) + " est négatif : " + M(AB(a) + " = -(" + xm(a) + ") = " + e) : "Si " + M("x \\ge " + a) + ", " + M(xm(a)) + " est positif ou nul : " + M(AB(a) + " = " + e)) + ". Donc " + M(AB(a)) + " est une fonction par morceaux.",
{ ctx: "absmorceaux", guide: [GS("Exemple : pour " + M("x = " + t) + ", " + M(t + sg(-a)) + " = ?", t - a, M(t - a) + (left ? " : négatif, la valeur absolue change son signe." : " : positif, la valeur absolue ne change rien.")), GX("Pour " + M(left ? "x < " + a : "x \\ge " + a) + ", " + M(AB(a)) + " = ?", ex, M(e) + ".")],
traps: left ? [TX("x" + (a < 0 ? "+" + -a : "-" + a), "Pour x < " + a + ", " + xm(a) + " est négatif : on prend son opposé."), TX("-x" + (a < 0 ? "+" + -a : "-" + a), "L'opposé de " + xm(a) + " est " + (a < 0 ? "−x − " + -a : "−x + " + a) + " : on change le signe des deux termes.")] : [TX(a + "-x", "Pour x ≥ " + a + ", " + xm(a) + " est déjà positif ou nul : on le garde tel quel.")] }); },
() => { const { T, F, s, p } = tarif(), extra = R.int(2, 8), tot = F + p * extra, t = s + extra;
return QN(T[1](F, s, p) + " On a payé " + M(chf(tot)) + " CHF. Combien " + T[4] + " ?", t, M(chf(tot) + " - " + chf(F) + " = " + chf(p * extra)) + " CHF de supplément, soit " + M(chf(p * extra) + " \\div " + chf(p) + " = " + extra) + " " + T[2] + " en plus des " + s + " " + T[5] + " : " + M(t) + " " + T[2] + ".",
{ ctx: "tarifinv-" + T[0], guide: [GS("Supplément payé (CHF) ?", p * extra, M(chf(tot) + " - " + chf(F) + " = " + chf(p * extra)) + "."), GS("Nombre " + T[4] + " en plus ?", extra, M(chf(p * extra) + " \\div " + chf(p) + " = " + extra) + "."), GS("Nombre total " + T[4] + " ?", t, M(s + " + " + extra + " = " + t) + ".")],
traps: [TR(extra, "Ce sont les " + T[2] + " au-delà des " + s + " " + T[5] + " : ajoute-les."), TR(tot / p, "Le prix de base couvre les " + s + " " + T[5] + " : retire-le d'abord.")] }); },
],
3: [
() => { const a = nz(-3, 3), c = R.int(-2, 3), e = R.int(-4, 4), m = c * c + e - a * c;
return QN("On donne " + M("f(x) = \\begin{cases} " + (a === 1 ? "" : a === -1 ? "-" : a) + "x + m & \\text{si } x < " + c + " \\\\ " + tri(1, 0, e) + " & \\text{si } x \\ge " + c + " \\end{cases}") + ". Quelle valeur de " + M("m") + " rend le graphe de " + M("f") + " continu (sans saut) ?", m,
"Les deux morceaux doivent donner la même valeur en " + M("x = " + c) + " : " + M(a + " \\cdot " + par(c) + " + m = " + par(c) + "^2" + sg(e)) + ", donc " + M("m = " + m) + ".",
{ ctx: "continuite", guide: [GS("Valeur du second morceau en " + M("x = " + c) + " ?", c * c + e, M(par(c) + "^2" + sg(e) + " = " + (c * c + e)) + "."), GS("Le premier morceau doit arriver à la même hauteur : " + M(a + " \\cdot " + par(c) + " + m = " + (c * c + e)) + ". " + M("m") + " = ?", m, M("m = " + (c * c + e) + sg(-a * c) + " = " + m) + ".")],
traps: [TR(c * c + e, "C'est la hauteur au raccord ; il faut encore en déduire m."), TR(c * c + e + a * c, "On retire " + a + " · " + par(c) + " = " + a * c + " (attention au signe).")] }); },
() => { const c = R.int(-1, 2), a1 = nz(-3, 3), b1 = R.int(-4, 4), a2 = nz(-3, 3), b2 = R.int(-4, 4), y = R.int(-5, 6), x1 = (y - b1) / a1, x2 = (y - b2) / a2;
if (!Number.isInteger(x1) || !Number.isInteger(x2) || x1 === x2) return null; const sols = [...(x1 < c ? [x1] : []), ...(x2 >= c ? [x2] : [])]; if (sols.length === 2) return null;
return QSet("On donne " + PCW(lin(a1, b1), c, lin(a2, b2)) + ". Résous " + M("f(x) = " + y) + ". (« aucune » s'il n'y a pas de solution.)", sols,
"Morceau 1 : " + M("x = " + x1) + (x1 < c ? " (gardé)" : " (rejeté, pas " + M("< " + c) + ")") + ". Morceau 2 : " + M("x = " + x2) + (x2 >= c ? " (gardé)" : " (rejeté, pas " + M("\\ge " + c) + ")") + ". " + setT(sols) + ".",
{ ctx: "deux-affines", guide: [GS("Morceau 1, " + M(lin(a1, b1) + " = " + y) + " : " + M("x") + " = ?", x1, M("x = " + x1) + (x1 < c ? ", il est " + M("< " + c) + " : gardé." : ", il n'est pas " + M("< " + c) + " : rejeté.")), GS("Morceau 2, " + M(lin(a2, b2) + " = " + y) + " : " + M("x") + " = ?", x2, M("x = " + x2) + (x2 >= c ? ", il est " + M("\\ge " + c) + " : gardé." : ", il n'est pas " + M("\\ge " + c) + " : rejeté.")), GSet("Solutions retenues ?", sols, setT(sols) + ".")],
traps: [TSet([x1, x2], "Une solution de morceau ne compte que si elle est dans l'intervalle de ce morceau.")] }); },
() => { const c = R.int(0, 2), a = nz(-2, 3), b = R.int(-3, 3), e = R.int(-4, 2), f = (x) => (x < c ? a * x + b : x * x + e), k = R.int(-3, 3), y1 = f(k), v = f(y1); if (Math.abs(v) > 60 || y1 === k) return null;
return QN("On donne " + PCW(lin(a, b), c, tri(1, 0, e)) + ". Calcule " + M("f(f(" + k + "))") + ".", v, M("f(" + k + ") = " + y1) + " (morceau " + (k < c ? 1 : 2) + "), puis " + M("f(" + y1 + ") = " + v) + " (morceau " + (y1 < c ? 1 : 2) + ").",
{ ctx: "fof", guide: [GS(M("f(" + k + ")") + " = ?", y1, "Morceau " + (k < c ? 1 : 2) + " : " + M(y1) + "."), GS(M("f(" + y1 + ")") + " = ?", v, "Morceau " + (y1 < c ? 1 : 2) + " (compare " + y1 + " à " + c + ") : " + M(v) + ".")],
traps: [TR(y1, "C'est f(" + k + ") ; il faut encore calculer f de ce résultat."), TR(y1 < c ? y1 * y1 + e : a * y1 + b, "Pour f(" + y1 + "), compare " + y1 + " à la frontière " + c + " : autre morceau.")] }); },
],
};

const PROBS = {
absval: [() => P("Sur une route droite, deux bornes sont aux kilomètres 12 et 30. On cherche les points (kilomètre x) dont la somme des distances aux deux bornes vaut 26 km : " + M("|x - 12| + |x - 30| = 26") + ".", [["a) Distance entre les deux bornes (km)", 18], ["b) Plus petite solution x", 8], ["c) Plus grande solution x", 34]], ["Entre les bornes, la somme vaut toujours 18 : trop peu.", "À gauche de 12, la somme vaut (12 − x) + (30 − x)."], "a) 18 ; b) " + M("42 - 2x = 26") + ", " + M("x = 8") + " ; c) par symétrie, " + M("x = 34") + ".")],
morceaux: [() => P("Un parking : 4 CHF pour les 2 premières heures (ou moins), puis 2,50 CHF par heure supplémentaire, avec un maximum de 20 CHF par jour.", [["a) Prix pour 5 heures (CHF)", 11.5], ["b) Dès combien d'heures paie-t-on le maximum ?", 9], ["c) Prix pour 12 heures (CHF)", 20]], ["5 h = 2 h + 3 h en plus.", "4 + 2,5 · (t − 2) ≥ 20."], "a) " + M("4 + 3 \\cdot 2{,}5 = 11{,}5") + " ; b) " + M("2{,}5(t - 2) \\ge 16") + ", " + M("t \\ge 8{,}4") + " : dès 9 heures ; c) le maximum, 20 CHF.")],
fimg: [() => P("Soit f(x) = x² − 2x − 3.", [["a) f(−2)", 5], ["b) f(0)", -3], ["c) Plus grande préimage de 0", 3]], ["(−2)² = 4.", "x² − 2x − 3 = (x − 3)(x + 1)."], "a) " + M("4 + 4 - 3 = 5") + " ; b) −3 ; c) zéros −1 et 3 : 3.")],
lectgraph: [() => P("Une parabole a pour sommet S(2 ; −4) et coupe l'axe des x en 0 et 4.", [["a) Valeur minimale de f", -4], ["b) Plus grand zéro", 4], ["c) Nombre de solutions de f(x) = −2", 2]], ["Le sommet est le point le plus bas.", "y = −2 est au-dessus du sommet."], "a) −4 ; b) 4 ; c) la droite coupe la parabole 2 fois.")],
racinv: [() => P("f(x) = 12/x et g(x) = x + 1.", [["a) f(3)", 4], ["b) Préimage de 6 par f", 2], ["c) Plus grande abscisse d'intersection de f et g", 3]], ["12/x = x + 1 ⇔ x² + x − 12 = 0.", "(x + 4)(x − 3) = 0."], "a) 4 ; b) 2 ; c) x = 3 (et x = −4).")],
modaff: [() => P("Club de fitness : A = 15 CHF par séance ; B = 120 CHF d'abonnement + 7 CHF par séance.", [["a) Coût de 10 séances avec A", 150], ["b) Coût de 10 séances avec B", 190], ["c) Nombre minimum de séances pour que B soit strictement moins cher", 16]], ["15n < 120 + 7n ?", "8n > 120 ⇔ n > 15."], "a) 150 ; b) 190 ; c) 16.")],
transf: [() => P("f(x) = x² ; g(x) = (x − 3)² − 5.", [["a) Abscisse du sommet de g", 3], ["b) Ordonnée du sommet de g", -5], ["c) g(5)", -1]], ["(x − 3) : 3 vers la droite.", "g(5) = 2² − 5."], "a) 3 ; b) −5 ; c) −1.")],
};



const parab = () => { const s = pk([1, -1, 0.5, -0.5]), h = R.int(-2, 2), c = s > 0 ? R.int(-5, -1) : R.int(1, 5); return { s, h, c, f: (x) => s * (x - h) ** 2 + c }; };
const okV = (v) => Number.isInteger(v) && Math.abs(v) >= 2 && Math.abs(v) <= 6;
LG[1].push(
() => { const P = parab(), xs = [-4, -3, -2, -1, 1, 2, 3, 4].filter((x) => x !== P.h && okV(P.f(x)) && Math.abs(P.f(x)) !== Math.abs(x)); if (!xs.length) return null; const k = pk(xs), v = P.f(k);
return QN("La courbe représente une fonction " + M("f") + ". Lis " + M("f(" + k + ")") + " sur le graphique.", v, "On part de " + M("x = " + k) + " sur l'axe horizontal, on va verticalement jusqu'à la courbe, puis on lit la hauteur sur l'axe vertical : " + M("f(" + k + ") = " + v) + ".",
{ ctx: "lire-image", fig: PL([{ f: P.f }]), guide: [GS("Repère " + M(k) + " sur l'axe horizontal, va jusqu'à la courbe. Hauteur du point atteint ?", v, M(v) + ".")],
traps: [TR(k, "f(" + k + ") est une ordonnée (hauteur), pas l'abscisse."), TR(-v, "Le point est " + (v < 0 ? "sous" : "au-dessus de") + " l'axe horizontal."), TR(P.f(-k), "Ça, c'est f(" + -k + ") : vérifie de quel côté de l'axe vertical se trouve x = " + k + ".")] }); },
() => { const s = pk([1, -1, 0.5, -0.5]), h = R.int(-3, 0), c = R.int(-4, 4), f = (x) => s * (x - h) ** 2 + c, xs = [h + 1, h + 2, h + 3, h + 4].filter((x) => Math.abs(x) >= 2 && okV(f(x)) && Math.abs(f(x)) <= 5 && Math.abs(f(x)) !== Math.abs(x)); if (!xs.length) return null; const x0 = pk(xs), v = f(x0);
return QN("La fonction " + M("f") + " est définie sur " + M("[" + h + " \\,;\\, 6]") + " (courbe tracée). Résous " + M("f(x) = " + v) + " en lisant le graphique (il y a une seule solution).", x0, "On part de " + M(v) + " sur l'axe vertical, on va horizontalement jusqu'à la courbe, puis on descend (ou monte) jusqu'à l'axe horizontal : " + M("x = " + x0) + ".",
{ ctx: "lire-antecedent", fig: PL([{ f, from: h, to: 6 }], { hlines: [v] }), guide: [GS("Repère " + M(v) + " sur l'axe VERTICAL (droite pointillée). Abscisse du point où elle coupe la courbe ?", x0, M(x0) + ".")],
traps: [TR(v, "On cherche x (axe horizontal), pas la valeur " + v + "."), TR(Number.isInteger(f(v)) && v >= h ? f(v) : NaN, "Ça, c'est f(" + v + "). On cherche le x dont l'image vaut " + v + "."), TR(-x0, "Vérifie de quel côté de l'axe vertical est le point.")] }); },
);
LG[2].push(
() => { const P = parab(); let a, b; do { a = R.int(-5, 2); b = a + R.int(3, 6); } while (b > 5); const xs = []; for (let x = a; x <= b; x++) xs.push(x); if (!xs.every((x) => Number.isInteger(P.f(x))) || Math.abs(P.f(a)) > 7 || Math.abs(P.f(b)) > 7) return null;
const mx = R.rand() < 0.5, vals = xs.map(P.f), best = mx ? Math.max(...vals) : Math.min(...vals), at = xs[vals.indexOf(best)], other = mx ? Math.min(...vals) : Math.max(...vals); if (vals.filter((v) => v === best).length > 1 || Math.abs(best) < 2) return null;
return QN("La fonction " + M("f") + " est définie sur " + M("[" + a + " \\,;\\, " + b + "]") + " (courbe tracée). Quel est son " + (mx ? "maximum" : "minimum") + " sur cet intervalle ?", best, "Le point " + (mx ? "le plus haut" : "le plus bas") + " de la courbe est en " + M("x = " + at) + (at === a || at === b ? " (une extrémité de l'intervalle)" : " (le sommet)") + " : " + (mx ? "maximum " : "minimum ") + M(best) + ".",
{ ctx: mx ? "max-intervalle" : "min-intervalle", fig: PL([{ f: P.f, from: a, to: b }], { yr: [-7, 7] }), guide: [GS("Repère le point " + (mx ? "le plus haut" : "le plus bas") + " de la courbe (regarde aussi les extrémités). Son abscisse ?", at, M(at) + "."), GS("Sa hauteur (lue sur l'axe vertical) ?", best, M(best) + ".")],
traps: [TR(at, "Ça, c'est l'abscisse où il est atteint ; " + (mx ? "le maximum" : "le minimum") + " est une valeur de f (ordonnée)."), TR(other, "Ça, c'est " + (mx ? "le minimum" : "le maximum") + "."), TR(P.c, "Le sommet n'est pas forcément le point " + (mx ? "le plus haut" : "le plus bas") + " sur un intervalle : regarde les extrémités.")] }); },
() => { const s = pk([1, -1, 0.5, -0.5]), h = nz(-2, 2), c = s > 0 ? R.int(-5, -1) : R.int(1, 5), f = (x) => s * (x - h) ** 2 + c, xs = [-4, -3, -2, 2, 3, 4].filter((x) => x !== h && Math.abs(f(x)) <= 6 && Number.isInteger(f(x)) && Math.abs(2 * h - x) <= 5 && Math.abs(2 * h - x) !== Math.abs(x) && Math.abs(2 * h - x) >= 2); if (!xs.length) return null; const x0 = pk(xs), y0 = f(x0), r = 2 * h - x0;
return QN("La courbe représente une fonction " + M("f") + " (une parabole). Le point marqué a pour abscisse " + M(x0) + ". Quel autre nombre a la même image que " + M(x0) + " ?", r, "La parabole est symétrique par rapport à la droite verticale " + M("x = " + h) + " passant par son sommet. " + M(x0) + " est à " + Math.abs(x0 - h) + " de " + M(h) + " ; l'autre nombre est de l'autre côté : " + M(r) + ". En effet, " + M("f(" + x0 + ") = f(" + r + ") = " + y0) + ".",
{ ctx: "symetrie", fig: FIG.plot([{ f }], [[x0, y0, ""]], { numbers: true, xr: [-6, 6], yr: [-6, 6], hlines: [y0] }), guide: [GS("Abscisse du sommet (axe de symétrie) ?", h, M(h) + "."), GS("Le point marqué et l'autre point de la droite pointillée sont symétriques par rapport à cet axe. Abscisse de l'autre ?", r, M(r) + ".")],
traps: [TR(-x0, "La symétrie n'est pas par rapport à l'axe vertical du repère, mais par rapport à la droite x = " + h + " (sommet)."), TR(y0, "On cherche une abscisse (un nombre x), pas l'image."), TR(h, "Ça, c'est l'abscisse du sommet.")] }); },
);
LG[3].push(
() => { const p = R.int(-3, 0), q = p + R.int(2, 4), m = pk([1, -1, 0.5, 2]), b0 = R.int(-2, 2), f = (x) => 0.5 * (x - p) * (x - q) + m * x + b0, g = (x) => m * x + b0; if (q > 4 || !Number.isInteger(g(p)) || !Number.isInteger(g(q)) || Math.abs(g(p)) > 6 || Math.abs(g(q)) > 6) return null;
const op = pk([">=", ">", "<=", "<"]), inside = op[0] === "<", cl = op.length === 2, ivs = inside ? [[p, cl, q, cl]] : [[-Infinity, false, p, cl], [q, cl, Infinity, false]], OP = { ">=": "\\ge", ">": ">", "<=": "\\le", "<": "<" }[op];
return QS("On a tracé les graphes de " + M("f") + " (courbe) et de " + M("g") + " (droite). Résous graphiquement " + M("f(x) " + OP + " g(x)") + ".", ivs, "Les graphes se coupent en " + M("x = " + p) + " et " + M("x = " + q) + ". La courbe est " + (inside ? "en dessous de" : "au-dessus de") + " la droite " + (inside ? "entre" : "à l'extérieur de") + " ces deux abscisses : " + M("S = " + IT(ivs)) + ".",
{ ctx: "f-sup-g", fig: PL([{ f }, { f: g }], { yr: [-6, 6] }), guide: [GS("Abscisse du point d'intersection de gauche ?", p, M(p) + "."), GS("De droite ?", q, M(q) + "."), GSS("Où la courbe est-elle " + (inside ? "en dessous de" : "au-dessus de") + " la droite ? Ensemble des solutions :", ivs, M(IT(ivs)) + ".")],
traps: [TS(inside ? [[-Infinity, false, p, cl], [q, cl, Infinity, false]] : [[p, cl, q, cl]], "Regarde où la courbe est " + (inside ? "en DESSOUS de" : "au-DESSUS de") + " la droite."), TS(inside ? [[p, !cl, q, !cl]] : [[-Infinity, false, p, !cl], [q, !cl, Infinity, false]], cl ? "Inégalité large : les points d'intersection sont solutions (crochets fermés)." : "Inégalité stricte : les points d'intersection sont exclus."), TS(inside ? [[g(p), cl, g(q), cl]].map((r) => r[0] < r[2] ? r : [r[2], cl, r[0], cl]) : [[-Infinity, false, Math.min(g(p), g(q)), cl]], "Les solutions sont des abscisses (axe horizontal), pas des ordonnées.")] }); },
() => { const s = pk([1, -1]), h = R.int(-2, 2), c = R.int(-4, 4), f = (x) => s * (x - h) ** 2 + c, xs = [-3, -2, -1, 0, 1, 2, 3].filter((x) => { const y = f(x); return Math.abs(y) <= 5 && y !== x && Math.abs(f(y)) <= 6 && Math.abs(f(y)) >= 2 && f(y) !== y; }); if (!xs.length) return null; const k = pk(xs), y1 = f(k), y2 = f(y1);
return QN("La courbe représente une fonction " + M("f") + ". Calcule " + M("f(f(" + k + "))") + " en lisant deux fois le graphique.", y2, "On lit d'abord " + M("f(" + k + ") = " + y1) + ", puis l'image de ce résultat : " + M("f(" + y1 + ") = " + y2) + ".",
{ ctx: "f-de-f", fig: PL([{ f }]), guide: [GS("Première lecture : " + M("f(" + k + ")") + " ?", y1, M(y1) + "."), GS("Deuxième lecture : " + M("f(" + y1 + ")") + " ? (pars de " + M(y1) + " sur l'axe HORIZONTAL)", y2, M(y2) + ".")],
traps: [TR(y1, "Ça, c'est f(" + k + ") ; il faut encore lire l'image de " + y1 + "."), TR(y1 * y1, "f(f(x)) n'est pas f(x)² : on relit l'image de " + y1 + " sur la courbe.")] }); },
);

FI[2].push(() => { for (let essai = 0; ; essai++) { const k = R.int(2, 5), b = nz(-6, 6), c = nz(-9, 9), x = -k, v = -k * k + b * x + c, faux = k * k + b * x + c, w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
const q = QN("Soit " + M("f(x) = " + tri(-1, b, c)) + ". " + w + " calcule : « " + M("f(" + x + ") = " + k * k + sg(b * x) + sg(c) + " = " + faux) + " ». Trouve l'erreur, puis donne " + M("f(" + x + ")") + ".", v,
"Erreur : " + M("-x^2") + " vaut " + M("-(" + x + ")^2 = -" + k * k) + " : on élève au carré <b>avant</b> d'appliquer le signe moins. " + M("f(" + x + ") = -" + k * k + sg(b * x) + sg(c) + " = " + v) + ".",
{ ctx: "erreur", guide: [GS(M("(" + x + ")^2") + " = ?", k * k, M(k * k) + "."), GS(M("-(" + x + ")^2") + " = ?", -k * k, M(-k * k) + " (le moins reste devant le carré)."), GS(M("f(" + x + ")") + " = ?", v, M(-k * k + sg(b * x) + sg(c) + " = " + v) + ".")],
traps: [TR(faux, "C'est le résultat de " + w + " : " + M("-(" + x + ")^2 = -" + k * k) + ", pas " + M("+" + k * k) + ".")] });
if (essai >= 20 || (Math.abs(v) > 1 && !trivialQ(q, 0) && !answerShown(q))) return q; } });

const deux = () => { let p, q; do { p = nz(-6, 6); q = nz(-6, 6); } while (p === q || p === -q || Math.abs(p * q) < 2 || Math.abs(p * q) > 30); return [p, q]; };
FI[1].push(() => { const [p, q] = deux(), a = pk([1, 1, 2, -1]), v = a * p * q, F = (a === 1 ? "" : a === -1 ? "-" : a) + "(" + xm(p) + ")(" + xm(q) + ")";
const Q = QN("Soit " + M("f(x) = " + F) + ". Calcule l'ordonnée à l'origine de " + M("f") + " (l'ordonnée du point où le graphe coupe l'axe vertical).", v,
"Sur l'axe vertical, " + M("x = 0") + " : " + M("f(0) = " + (a === 1 ? "" : a === -1 ? "-" : a + " \\cdot ") + "(" + par(-p) + ") \\cdot (" + par(-q) + ") = " + v) + ".",
{ ctx: "ordonnee-origine", guide: [GS("L'ordonnée à l'origine est " + M("f(0)") + ". Que vaut la première parenthèse " + M("(" + xm(p) + ")") + " pour " + M("x = 0") + " ?", -p, M(-p) + "."), GS(M("f(0)") + " = ?", v, M(v) + ".")],
traps: [TR(-v, "Attention aux signes : pour x = 0, " + M(xm(p)) + " vaut " + -p + "."), TR(p, "Ça, c'est un zéro (où le graphe coupe l'axe horizontal) ; l'ordonnée à l'origine est f(0)."), TR(q, "Ça, c'est un zéro (axe horizontal) ; l'ordonnée à l'origine est f(0).")] });
return answerShown(Q) ? null : Q; });
FI[2].push(() => { const [p, q] = deux(), b = -(p + q), c = p * q;
return QSet("Soit " + M("f(x) = " + tri(1, b, c)) + ". Détermine les zéros de " + M("f") + " (les abscisses des points où le graphe coupe l'axe horizontal).", [p, q],
"On résout " + M("f(x) = 0") + " : " + M(tri(1, b, c) + " = (" + xm(p) + ")(" + xm(q) + ")") + " (deux nombres de somme " + M(-b) + " et de produit " + M(c) + "), donc " + M("x = " + p) + " ou " + M("x = " + q) + ".",
{ ctx: "zeros-calcul", guide: [GS("Un zéro est une solution de " + M("f(x) = 0") + ". On factorise : deux nombres de produit " + M(c) + " et de somme " + M(-b) + ". Le plus petit ?", Math.min(p, q), M(p) + " et " + M(q) + "."), GSet("Zéros de " + M("f") + " ?", [p, q], M(p) + " et " + M(q) + ".")],
traps: [TSet([-p, -q], "Les zéros de (x − p)(x − q) sont p et q : attention aux signes."), TSet([c], "Ça, c'est l'ordonnée à l'origine f(0) ; les zéros annulent f.")] }); });
FI[3].push(() => { const [p, q] = deux(), b = -(p + q), c = p * q, A = (Math.abs(q - p) * Math.abs(c)) / 2;
if (!Number.isInteger(2 * A) || A > 120 || A < 3) return null;
return QN("Le graphe de " + M("f(x) = " + tri(1, b, c)) + " coupe l'axe horizontal en " + M("A") + " et " + M("B") + ", et l'axe vertical en " + M("C") + ". Calcule l'aire du triangle " + M("ABC") + " (unités du repère).", A,
"Zéros : " + M(Math.min(p, q)) + " et " + M(Math.max(p, q)) + ", donc " + M("AB = " + Math.abs(q - p)) + ". Ordonnée à l'origine : " + M("f(0) = " + c) + ", donc la hauteur issue de " + M("C") + " vaut " + M(Math.abs(c)) + ". Aire " + M("= \\frac{" + Math.abs(q - p) + " \\cdot " + Math.abs(c) + "}{2} = " + String(A).replace(".", "{,}")) + ".",
{ ctx: "axes-triangle", guide: [GSet("Zéros de " + M("f") + " (abscisses de " + M("A") + " et " + M("B") + ") ?", [p, q], M(p) + " et " + M(q) + "."), GS("Longueur " + M("AB") + " ?", Math.abs(q - p), M(Math.abs(q - p)) + "."), GS("Ordonnée à l'origine " + M("f(0)") + " ?", c, M(c) + " : la hauteur vaut " + M(Math.abs(c)) + "."), GS("Aire du triangle ?", A, M(String(A).replace(".", "{,}")) + ".")],
traps: [TR(Math.abs(q - p) * Math.abs(c), "L'aire d'un triangle : base · hauteur ÷ 2."), TR((Math.abs(p + q) * Math.abs(c)) / 2, "La base AB est la distance entre les zéros : |" + q + " − (" + p + ")|.")] }); });
const ALL = { fimg: FI, lectgraph: LG, racinv: RI, modaff: MA, transf: TF, absval: AV, morceaux: MO };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
fimg: "Image : remplace x par le nombre (avec des parenthèses). Préimage : résous f(x) = valeur ; il peut y en avoir plusieurs.",
lectgraph: "Zéros : sur l'axe horizontal. Valeurs : sur l'axe vertical. f(x) = k : abscisses des points de la courbe à la hauteur k.",
racinv: "√x : élève au carré puis vérifie (solutions parasites). a/x : multiplie par x. Intersection : égalise les deux expressions.",
modaff: "Coût = part fixe + prix unitaire · quantité. Pour comparer deux offres, égalise-les ; le résultat est souvent un entier à arrondir.",
transf: "f(x − a) + b : a vers la droite, b vers le haut ; le point (p ; q) devient (p + a ; q + b). k · f(x) multiplie les ordonnées.",
absval: "|A| est la distance de A à 0. |A| = b (b ≥ 0) : A = b ou A = −b ; isole d'abord la valeur absolue ; si elle doit être négative, aucune solution.",
morceaux: "Compare d'abord x à la frontière pour choisir le morceau. Pour résoudre, résous dans chaque morceau et garde ce qui est dans le bon intervalle.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
fimg: ["Image, préimage, lecture, ordonnée à l'origine", "Racine, deux préimages, lecture, zéros", "Trinôme, f(f(x)), paramètre, axes"],
lectgraph: ["Zéros, ordonnée à l'origine", "Extremums, nombre de solutions", "Signe, variations, f(x) = g(x)"],
racinv: ["Images et préimages", "Équations avec racine, intersections", "Parasites, paramètre"],
modaff: ["Coût total, prix unitaire, budget", "Seuil, égalité d'offres, expression", "Bougie, bénéfice, réservoir"],
transf: ["Sommet, expression, décalage", "Point, sommet composé, valeur absolue", "Étirement, calcul de g, forme canonique"],
absval: ["Calculer, distance, équation simple", "Isoler, deux cas, aucune solution", "Milieu, vérification, inéquation"],
morceaux: ["Image, lecture, tarif", "Équation, |x − a| par morceaux, tarif inverse", "Continuité, deux morceaux affines, f(f(x))"],
});
})();





(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const den = (v) => { for (let d = 1; d <= 120; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; };
const fS = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(+v.toFixed(6)); return Math.round(v * d) + "/" + d; };
const fT = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
const sg = (v) => (v < 0 ? " - " + -v : " + " + v);
const xm = (r) => (r === 0 ? "x" : r > 0 ? "x - " + r : "x + " + -r);
const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? sg(b) : "");
const co = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));
const P2 = (cs) => poly(ptrim(cs));

const show = (spec) => (spec.kind === "pair" || spec.kind === "set" ? spec.values.map(fS).join(" ; ") : "");
const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { let c; try { c = show(tr.spec); if (seen.has(c) || tr.spec.kind !== spec.kind || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status === "correct") return false; } catch (e) { return false; }
seen.add(c); return true; }
return isFinite(tr.v) && Math.abs(tr.v - spec.value) > 1e-9; }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; if (o.hint) x.hint = o.hint; return x; };
const QN = (q, value, sol, o) => mk(q, { kind: "value", value }, sol, o);
const QP = (q, vals, sol, o) => mk(q, { kind: "pair", values: vals }, sol, Object.assign({ canon: vals.map(fS).join(" ; ") }, o));
const QSet = (q, vals, sol, o) => mk(q, { kind: "set", values: [...new Set(vals)] }, sol, o);
const QX = (q, expr, form, sol, o) => mk(q, Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol, Object.assign({ canon: expr }, o, { traps: (o.traps || []).filter((tr) => { try { return !Expr.equivalent(Expr.parse(tr.e), Expr.parse(expr)); } catch (e) { return false; } }) }));
const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals)] }, sol });
const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
const TP = (vals, m) => ({ spec: { kind: "pair", values: vals }, m });
const TSet = (vals, m) => ({ spec: { kind: "set", values: [...new Set(vals)] }, m });
const TX = (e, m) => ({ e, m });
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const DEV = "Développe et réduis : ", FAC = "Factorise au maximum dans \\(\\mathbb{R}\\) : ";
const fx = (a, p, q) => co(a) + "(" + xm(p) + ")(" + xm(q) + ")";


const PO = {
1: [
() => { const a = nz(-4, 4), b = nz(-7, 7), c = nz(-4, 4), e = nz(-7, 7), cs = pmul([a, b], [c, e]); if (Math.abs(a) === 1 && Math.abs(c) === 1) return null;
return QX(DEV + M("(" + lin(a, b) + ")(" + lin(c, e) + ")") + ".", P2(cs), "expanded", "Double distributivité : " + M(a * c + "x^2" + sg(a * e) + "x" + sg(b * c) + "x" + sg(b * e) + " = " + P2(cs)) + ".",
{ ctx: "double-distrib", guide: [GS("Coefficient de " + M("x^2") + " ?", a * c, M(a + " \\cdot " + par(c) + " = " + a * c) + "."), GS("Coefficient de " + M("x") + " (" + M(a + " \\cdot " + par(e) + " + " + b + " \\cdot " + par(c)) + ") ?", a * e + b * c, M(a * e + b * c) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([a * c, 0, b * e]), "Il manque les produits croisés : chaque terme multiplie chaque terme."), TX(P2([a * c, a * e - b * c, b * e]), "Attention aux signes des produits croisés.")] }); },
() => { const a = R.int(2, 6), b = nz(-6, 6), c = R.int(2, 6), e = nz(-6, 6), cs = [a - c, a * b + c * e]; if (a === c) return null;
return QX(DEV + M(a + "(" + lin(1, b) + ") - " + c + "(" + lin(1, -e) + ")") + ".", P2(cs), "expanded", M(a + "x" + sg(a * b) + " - " + c + "x" + sg(c * e) + " = " + P2(cs)) + " : le « − » devant la parenthèse change tous les signes.",
{ ctx: "moins-parenthese", guide: [GX("Développe " + M("-" + c + "(" + lin(1, -e) + ")"), P2([-c, c * e]), M(P2([-c, c * e])) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([a - c, a * b - c * e]), "−" + c + " · (" + -e + ") = " + c * e + " : le moins change le signe du 2e terme aussi.")] }); },
() => { const a = nz(-8, 8), k = pk([1, 2, 3]), sq = R.rand() < 0.5, cs = sq ? [k * k, 2 * k * a, a * a] : [k * k, 0, -a * a];
return QX(DEV + M(sq ? "(" + lin(k, a) + ")^2" : "(" + lin(k, a) + ")(" + lin(k, -a) + ")") + ".", P2(cs), "expanded", (sq ? "Identité " + M("(A + B)^2 = A^2 + 2AB + B^2") : "Identité " + M("(A + B)(A - B) = A^2 - B^2")) + " : " + M(P2(cs)) + ".",
{ ctx: sq ? "identite-carre" : "identite-diff", guide: [GS(sq ? "Double produit " + M("2AB") + " (coefficient de x) ?" : "Coefficient de " + M("x^2") + " ?", sq ? 2 * k * a : k * k, M(sq ? 2 * k * a : k * k) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: sq ? [TX(P2([k * k, 0, a * a]), "(A + B)² n'est pas A² + B² : il manque le double produit 2AB."), TX(P2([k * k, k * a, a * a]), "Le double produit vaut 2AB.")] : [TX(P2([k * k, 0, a * a]), "(A + B)(A − B) = A² − B² : le dernier terme est négatif.")] }); },
],
2: [
() => { const a = R.int(2, 5), b = nz(-6, 6), c = R.int(1, 4), e = R.int(1, 7), cs = padd(pmul([a, b], [a, b]), pscale([c * c, 0, -e * e], -1));
return QX(DEV + M("(" + lin(a, b) + ")^2 - (" + lin(c, e) + ")(" + lin(c, -e) + ")") + ".", P2(cs), "expanded", M("(" + lin(a, b) + ")^2 = " + P2(pmul([a, b], [a, b]))) + " et " + M("(" + lin(c, e) + ")(" + lin(c, -e) + ") = " + P2([c * c, 0, -e * e])) + " ; on soustrait : " + M(P2(cs)) + ".",
{ ctx: "carre-moins-produit", guide: [GX("Développe " + M("(" + lin(a, b) + ")^2"), P2(pmul([a, b], [a, b])), M(P2(pmul([a, b], [a, b]))) + "."), GX("Développe " + M("(" + lin(c, e) + ")(" + lin(c, -e) + ")"), P2([c * c, 0, -e * e]), M(P2([c * c, 0, -e * e])) + "."), GX("Différence", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2(padd(pmul([a, b], [a, b]), [-c * c, 0, -e * e])), "On soustrait TOUT le 2e produit : −(" + c * c + "x² − " + e * e + ") = −" + c * c + "x² + " + e * e + "."), TX(P2(padd([a * a, 0, b * b], [-c * c, 0, e * e])), "(A + B)² = A² + 2AB + B².")] }); },
() => { const a = nz(-4, 4), b = nz(-4, 4), c = nz(-6, 6), cs = pmul([1, a], [1, b, c]);
return QX(DEV + M("(" + lin(1, a) + ")(" + P2([1, b, c]) + ")") + ".", P2(cs), "expanded", M("x(" + P2([1, b, c]) + ")" + sg(a) + "(" + P2([1, b, c]) + ") = " + P2(cs)) + ".",
{ ctx: "cubique", guide: [GX("Développe " + M("x(" + P2([1, b, c]) + ")"), P2([1, b, c, 0]), M(P2([1, b, c, 0])) + "."), GX("Développe " + M(a + "(" + P2([1, b, c]) + ")"), P2([a, a * b, a * c]), M(P2([a, a * b, a * c])) + "."), GX("Somme réduite", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([1, b, c + a]), "Chaque terme de la 1re parenthèse multiplie chaque terme de la 2e."), TX(P2([1, b + a, c + a * b, a * c + 1]), "Regroupe bien les termes de même degré.")] }); },
() => { const a = nz(-6, 6), b = nz(-6, 6); if (a === b || a === -b) return null; const cs = [2 * (a - b), a * a - b * b];
return QX(DEV + M("(" + lin(1, a) + ")^2 - (" + lin(1, b) + ")^2") + ".", P2(cs), "expanded", M(P2([1, 2 * a, a * a]) + " - (" + P2([1, 2 * b, b * b]) + ") = " + P2(cs)) + " : les " + M("x^2") + " s'annulent.",
{ ctx: "difference-carres", guide: [GS("Que devient " + M("x^2 - x^2") + " ?", 0, "0 : il ne reste qu'un 1er degré."), GS("Coefficient de " + M("x") + " ?", 2 * (a - b), M(2 * a + " - " + par(2 * b) + " = " + 2 * (a - b)) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([2 * (a + b), a * a + b * b]), "On soustrait tout le 2e carré : les signes changent."), TX(String(a * a - b * b), "N'oublie pas les doubles produits.")] }); },
],
3: [
() => { const a = pk([1, 2]), b = nz(-3, 3), p = nz(-4, 4), r = nz(-5, 5), cube = pmul(pmul([a, b], [a, b]), [a, b]), cs = padd(cube, pscale(pmul([1, p], [1, 0, r]), -1));
return QX(DEV + M("(" + lin(a, b) + ")^3 - (" + lin(1, p) + ")(" + P2([1, 0, r]) + ")") + ".", P2(cs), "expanded", M("(" + lin(a, b) + ")^3 = " + P2(cube)) + " ; " + M("(" + lin(1, p) + ")(" + P2([1, 0, r]) + ") = " + P2(pmul([1, p], [1, 0, r]))) + " ; différence : " + M(P2(cs)) + ".",
{ ctx: "cube", guide: [GX("Développe " + M("(" + lin(a, b) + ")^3"), P2(cube), M(P2(cube)) + "."), GX("Développe le produit", P2(pmul([1, p], [1, 0, r])), M(P2(pmul([1, p], [1, 0, r]))) + "."), GX("Différence", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2(padd([a ** 3, 0, 0, b ** 3], pscale(pmul([1, p], [1, 0, r]), -1))), "(A + B)³ n'est pas A³ + B³ : (A + B)³ = A³ + 3A²B + 3AB² + B³.")] }); },
() => { const a = nz(-4, 4), b = nz(-4, 4), c = nz(-4, 4); if (new Set([a, b, c]).size < 3) return null; const cs = pmul(pmul([1, a], [1, b]), [1, c]);
return QX(DEV + M("(" + lin(1, a) + ")(" + lin(1, b) + ")(" + lin(1, c) + ")") + ".", P2(cs), "expanded", M("(" + lin(1, a) + ")(" + lin(1, b) + ") = " + P2(pmul([1, a], [1, b]))) + ", puis fois " + M("(" + lin(1, c) + ")") + " : " + M(P2(cs)) + ".",
{ ctx: "trois-facteurs", guide: [GX("D'abord " + M("(" + lin(1, a) + ")(" + lin(1, b) + ")"), P2(pmul([1, a], [1, b])), M(P2(pmul([1, a], [1, b]))) + "."), GS("Terme constant (" + M(a + " \\cdot " + par(b) + " \\cdot " + par(c)) + ") ?", a * b * c, M(a * b * c) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([1, a + b + c, a * b * c]), "Le produit de trois facteurs du 1er degré est de degré 3.")] }); },
() => { const a = pk([1, 2, 3]), k = R.int(1, 5), cs = [a * a, 0, 0, 0, -(k ** 4)];
return QX(DEV + M("(" + co(a) + "x^2 - " + k * k + ")(" + co(a) + "x^2 + " + k * k + ")") + ".", P2(cs), "expanded", "Identité " + M("(A - B)(A + B) = A^2 - B^2") + " avec " + M("A = " + co(a) + "x^2") + " : " + M(P2(cs)) + ".",
{ ctx: "identite-x2", guide: [GX(M("A^2 = (" + co(a) + "x^2)^2"), P2([a * a, 0, 0, 0, 0]), M(P2([a * a, 0, 0, 0, 0])) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([a * a, 0, -(k ** 4)]), "(x²)² = x⁴ : on multiplie les exposants."), TX(P2([a * a, 0, 0, 0, -k * k]), "B² = (" + k * k + ")² = " + k ** 4 + ".")] }); },
],
};


const FC = {
1: [
() => { const a = R.int(2, 6), m = nz(-9, 9), e = a + "x(" + lin(1, m) + ")";
return QX(FAC + M(P2([a, a * m, 0])) + ".", e, "product", "Mise en évidence de " + M(a + "x") + " : " + M(e) + ".",
{ ctx: "mise-en-evidence", guide: [GX("Facteur commun", a + "x", M(a + "x") + "."), GX("Factorisation", e, M(e) + ".")], traps: [TX("x(" + a + "x" + (a * m < 0 ? "-" + -a * m : "+" + a * m) + ")", "On peut encore sortir " + a + " : factorise au maximum."), TX(a + "(x^2" + (m < 0 ? "-" + -m : "+" + m) + ")", "x aussi est commun aux deux termes.")] }); },
() => { const a = R.int(1, 6), k = R.int(1, 9), e = co(a) + "(x-" + k + ")(x+" + k + ")";
return QX(FAC + M(P2([a, 0, -a * k * k])) + ".", e, "product", (a > 1 ? "Mise en évidence de " + M(a) + ", puis " : "") + "différence de carrés " + M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + (a > 1 ? " : " + M(a + "(x - " + k + ")(x + " + k + ")") : "") + ".",
{ ctx: "diff-carres", guide: [GS("Quel nombre au carré donne " + M(k * k) + " ?", k, M(k) + "."), GX("Factorisation", e, M(e) + ".")], traps: [TX(co(a) + "(x-" + k + ")^2", "x² − " + k * k + " = (x − " + k + ")(x + " + k + ") : différence de carrés, pas un carré."), ...(a > 1 ? [TX("(" + a + "x-" + a * k + ")(x+" + k + ")", "Mets d'abord " + a + " en évidence pour factoriser au maximum.")] : [])] }); },
() => { const k = nz(-8, 8), a = pk([1, 1, 2, 3]), e = co(a) + "(x" + (k < 0 ? "-" + -k : "+" + k) + ")^2";
return QX(FAC + M(P2([a, 2 * a * k, a * k * k])) + ".", e, "product", (a > 1 ? "Mise en évidence de " + M(a) + ", puis " : "") + "identité " + M("A^2 + 2AB + B^2 = (A + B)^2") + " : " + M(co(a) + "(" + xm(-k) + ")^2") + ".",
{ ctx: "carre-parfait", guide: [GS("Le terme constant (" + M(k * k) + ") est le carré de… (avec le signe du terme en x) ?", k, M(k) + "."), GX("Factorisation", e, M(e) + ".")], traps: [TX(co(a) + "(x" + (k < 0 ? "+" + -k : "-" + k) + ")^2", "Le signe dans la parenthèse est celui du terme en x."), TX(co(a) + "(x-" + Math.abs(k) + ")(x+" + Math.abs(k) + ")", "Ce n'est pas une différence de carrés : il y a un terme en x.")] }); },
],
2: [
() => { const p = nz(-7, 7), q = nz(-7, 7), a = pk([1, 1, 2, 3, -1]); if (p === q || p === -q) return null; const cs = pscale(pmul([1, -p], [1, -q]), a), e = co(a) + "(" + xm(p) + ")(" + xm(q) + ")";
return QX(FAC + M(P2(cs)) + ".", e.replace(/ /g, ""), "product", (a !== 1 ? "Mise en évidence de " + M(a) + ", puis " : "") + "deux nombres de somme " + M(-(p + q)) + " et de produit " + M(p * q) + " : " + M(-p) + " et " + M(-q) + ". " + M(e) + ".",
{ ctx: "somme-produit", guide: [GSet("Zéros du trinôme ?", [p, q], M(p) + " et " + M(q) + "."), GX("Factorisation", e.replace(/ /g, ""), M(e) + ".")], traps: [TX(co(a) + "(" + xm(-p) + ")(" + xm(-q) + ")".replace(/ /g, ""), "Zéro p ↔ facteur (x − p) : le signe s'inverse.")] }); },
() => { const a = pk([2, 3, 4]), b = nz(-5, 5), c = R.int(1, 7), e = "(" + lin(a, b - c) + ")(" + lin(a, b + c) + ")";
return QX(FAC + M("(" + lin(a, b) + ")^2 - " + c * c) + ".", e.replace(/ /g, ""), "product", "Différence de carrés " + M("A^2 - B^2 = (A - B)(A + B)") + " avec " + M("A = " + lin(a, b)) + " et " + M("B = " + c) + " : " + M(e) + ".",
{ ctx: "diff-carres-bloc", guide: [GS(M("B") + " (" + M("B^2 = " + c * c) + ") ?", c, M(c) + "."), GX("Factorisation", e.replace(/ /g, ""), M(e) + ".")], traps: [TX("(" + lin(a, b) + "-" + c + ")^2", "A² − B² = (A − B)(A + B), pas (A − B)².")] }); },
() => { const a = R.int(2, 5), p = nz(-6, 6), r = pk([1, 2, 3]) * pk([1, -1]), e = a + "x(x-" + Math.abs(r) + ")(x+" + Math.abs(r) + ")";
return QX(FAC + M(P2([a, 0, -a * r * r, 0])) + ".", e, "product", "Mise en évidence de " + M(a + "x") + " : " + M(a + "x(x^2 - " + r * r + ")") + ", puis différence de carrés : " + M(e) + ".",
{ ctx: "evidence-puis-diff", guide: [GX("Après la mise en évidence de " + M(a + "x"), a + "x(x^2-" + r * r + ")", M(a + "x(x^2 - " + r * r + ")") + "."), GX("Factorisation complète", e, M(e) + ".")], traps: [TX(a + "x(x^2-" + r * r + ")", "On peut encore factoriser x² − " + r * r + " (différence de carrés).")] }); },
],
3: [
() => { const p = nz(-5, 5), q = R.int(1, 5); if (Math.abs(p) === q) return null; const e = "(" + lin(1, p) + ")(x-" + q + ")(x+" + q + ")";
return QX(FAC + M(P2([1, p, -q * q, -p * q * q])) + ".", e.replace(/ /g, ""), "product", "Groupements : " + M("x^2(" + lin(1, p) + ") - " + q * q + "(" + lin(1, p) + ") = (" + lin(1, p) + ")(x^2 - " + q * q + ")") + ", puis différence de carrés.",
{ ctx: "groupement", guide: [GX("Après groupement", "(" + lin(1, p).replace(/ /g, "") + ")(x^2-" + q * q + ")", M("(" + lin(1, p) + ")(x^2 - " + q * q + ")") + "."), GX("Factorisation complète", e.replace(/ /g, ""), M(e) + ".")], traps: [TX("(" + lin(1, p).replace(/ /g, "") + ")(x^2-" + q * q + ")", "x² − " + q * q + " se factorise encore.")] }); },
() => { let a, b, c, e; do { a = R.int(2, 4); b = nz(-5, 5); c = R.int(1, 3); e = nz(-5, 5); } while (gcd(a, Math.abs(b)) !== 1 || gcd(c, Math.abs(e)) !== 1 || a * e === b * c); const f = "(" + lin(a, b) + ")(" + lin(c, e) + ")";
return QX(FAC + M(P2(pmul([a, b], [c, e]))) + ".", f.replace(/ /g, ""), "product", "Zéros " + M(fT(-b / a)) + " et " + M(fT(-e / c)) + " (discriminant) : " + M(f) + ".",
{ ctx: "non-unitaire", guide: [GSet("Zéros (fractions acceptées) ?", [-b / a, -e / c], M(fT(-b / a)) + " et " + M(fT(-e / c)) + "."), GX("Factorisation", f.replace(/ /g, ""), M(f) + ".")], traps: [TX("(x" + (b < 0 ? "-" + -b : "+" + b) + ")(x" + (e < 0 ? "-" + -e : "+" + e) + ")", "Le coefficient de x² n'est pas 1 : vérifie en développant.")] }); },
() => { const k = pk([1, 2, 3]), e = "(x-" + k + ")(x+" + k + ")(x^2+" + k * k + ")";
return QX(FAC + M("x^4 - " + k ** 4) + ".", e, "product", M("x^4 - " + k ** 4 + " = (x^2 - " + k * k + ")(x^2 + " + k * k + ")") + ", et " + M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " ; " + M("x^2 + " + k * k) + " ne se factorise pas.",
{ ctx: "x4", guide: [GX("Première différence de carrés", "(x^2-" + k * k + ")(x^2+" + k * k + ")", M("(x^2 - " + k * k + ")(x^2 + " + k * k + ")") + "."), GX("Factorisation complète", e, M(e) + ".")], traps: [TX("(x^2-" + k * k + ")(x^2+" + k * k + ")", "x² − " + k * k + " se factorise encore.")] }); },
],
};


const TF = {
1: [
() => { const p = nz(-7, 7), q = nz(-7, 7); if (p === q || p === -q) return null; const e = "(" + xm(p) + ")(" + xm(q) + ")";
return QX("Factorise : " + M(P2([1, -(p + q), p * q])) + ".", e.replace(/ /g, ""), "product", "Deux nombres de somme " + M(p + q) + " et de produit " + M(p * q) + " : les zéros " + M(p) + " et " + M(q) + ". " + M(e) + ".",
{ ctx: "unitaire", guide: [GS("Plus petit zéro ?", Math.min(p, q), M(Math.min(p, q)) + "."), GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GX("Factorisation", e.replace(/ /g, ""), M(e) + ".")], traps: [TX(("(" + xm(-p) + ")(" + xm(-q) + ")").replace(/ /g, ""), "Zéro p ↔ facteur (x − p).")] }); },
() => { const p = nz(-6, 6), e = "(" + xm(p) + ")^2";
return QX("Factorise : " + M(P2([1, -2 * p, p * p])) + ".", e.replace(/ /g, ""), "product", "Un seul zéro (double) : " + M(p) + ". " + M(e) + ".",
{ ctx: "double", guide: [GS("Zéro double ?", p, M(p) + "."), GX("Factorisation", e.replace(/ /g, ""), M(e) + ".")], traps: [TX(("(" + xm(p) + ")(" + xm(-p) + ")").replace(/ /g, ""), "Développe pour vérifier : ce serait x² − " + p * p + ".")] }); },
() => { const p = nz(-7, 7), q = nz(-7, 7); if (p === q || p === -q) return null;
return QSet("Quels sont les zéros de " + M(P2([1, -(p + q), p * q])) + " ?", [p, q], M(P2([1, -(p + q), p * q]) + " = (" + xm(p) + ")(" + xm(q) + ")") + " : zéros " + M(p) + " et " + M(q) + ".",
{ ctx: "zeros", guide: [GS("Produit des zéros ?", p * q, M(p * q) + "."), GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Les zéros sont p et q quand le trinôme vaut (x − p)(x − q).")] }); },
],
2: [
() => { const a = pk([2, 3, -1, -2]), p = nz(-6, 6), q = nz(-6, 6); if (p === q) return null; const e = (a === -1 ? "-" : a + "*") + "(" + xm(p) + ")*(" + xm(q) + ")";
return QX("Factorise : " + M(P2([a, -a * (p + q), a * p * q])) + ".", e.replace(/ /g, ""), "product", "Zéros " + M(p) + " et " + M(q) + " : " + M(fx(a, p, q)) + ".",
{ ctx: "coef-a", guide: [GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GX("Factorisation (n'oublie pas " + M("a") + ")", e.replace(/ /g, ""), M(fx(a, p, q)) + ".")], traps: [TX(("(" + xm(p) + ")(" + xm(q) + ")").replace(/ /g, ""), "N'oublie pas le coefficient " + a + " devant les parenthèses.")] }); },
() => { const a = pk([2, 3]), n = pk([1, -1, a === 2 ? 3 : 2, a === 2 ? -3 : -2]), q = nz(-6, 6), e = "(" + a + "x" + (n > 0 ? "-" + n : "+" + -n) + ")(" + xm(q).replace(/ /g, "") + ")";
return QX("Factorise : " + M(P2([a, -n - a * q, n * q])) + ".", e, "product", "Zéros " + M(fT(n / a)) + " et " + M(q) + " : " + M(a + "(x - " + (n < 0 ? "(" + fT(n / a) + ")" : fT(n / a)) + ")(" + xm(q) + ") = " + e) + ".",
{ ctx: "zero-fraction", guide: [GSet("Zéros (fraction acceptée) ?", [n / a, q], M(fT(n / a)) + " et " + M(q) + "."), GX("Factorisation", e, M(e) + ".")], traps: [TX("(x" + (n > 0 ? "-" + n : "+" + -n) + ")(" + xm(q).replace(/ /g, "") + ")", "Développe pour vérifier : le coefficient de x² doit être " + a + ".")] }); },
() => { const a = pk([2, 3, -1, 4]), p = nz(-5, 5), q = nz(-5, 5); if (p === q) return null;
return QX("Un trinôme a pour coefficient dominant " + M(a) + " et pour zéros " + M(p) + " et " + M(q) + ". Écris-le sous forme développée.", P2([a, -a * (p + q), a * p * q]), "expanded", M(fx(a, p, q) + " = " + P2([a, -a * (p + q), a * p * q])) + ".",
{ ctx: "reconstruire", guide: [GX("Forme factorisée", (a === -1 ? "-" : a + "*") + "(" + xm(p).replace(/ /g, "") + ")*(" + xm(q).replace(/ /g, "") + ")", M(fx(a, p, q)) + "."), GX("Forme développée", P2([a, -a * (p + q), a * p * q]), M(P2([a, -a * (p + q), a * p * q])) + ".")], traps: [TX(P2([1, -(p + q), p * q]), "N'oublie pas le coefficient " + a + "."), TX(P2([a, a * (p + q), a * p * q]), "Zéro p ↔ facteur (x − p).")] }); },
],
3: [
() => { let a, b, c, d; do { a = pk([2, 3]); b = nz(-3, 3); c = pk([2, 3, 5]); d = nz(-4, 4); } while (gcd(a, Math.abs(b)) !== 1 || gcd(c, Math.abs(d)) !== 1 || a * d === b * c); const e = "(" + lin(a, b) + ")(" + lin(c, d) + ")";
return QX("Factorise : " + M(P2(pmul([a, b], [c, d]))) + ".", e.replace(/ /g, ""), "product", "Zéros " + M(fT(-b / a)) + " et " + M(fT(-d / c)) + " (discriminant) : " + M(e) + ".",
{ ctx: "deux-fractions", guide: [GSet("Zéros (fractions acceptées) ?", [-b / a, -d / c], M(fT(-b / a)) + " et " + M(fT(-d / c)) + "."), GX("Factorisation à coefficients entiers", e.replace(/ /g, ""), M(e) + ".")], traps: [TX("(x" + (b < 0 ? "-" + -b : "+" + b) + ")(x" + (d < 0 ? "-" + -d : "+" + d) + ")", "Le coefficient de x² vaut " + a * c + " : vérifie en développant.")] }); },
() => { const a = pk([2, 3, 4]), p = nz(-5, 5), e = a + "*(" + xm(p).replace(/ /g, "") + ")^2";
return QX("Factorise : " + M(P2([a, -2 * a * p, a * p * p])) + ".", e, "product", "Mise en évidence de " + M(a) + ", puis carré parfait : " + M(a + "(" + xm(p) + ")^2") + ".",
{ ctx: "double-coef", guide: [GX("Après la mise en évidence de " + M(a), "x^2" + (p > 0 ? "-" + 2 * p : "+" + -2 * p) + "*x+" + p * p, M(P2([1, -2 * p, p * p])) + "."), GX("Factorisation", e, M(a + "(" + xm(p) + ")^2") + ".")], traps: [TX("(" + a + "x" + (p > 0 ? "-" + p : "+" + -p) + ")^2", "(" + a + "x − …)² donnerait " + a * a + "x² : sors " + a + " en facteur.")] }); },
() => { const p = nz(-6, 6), q = nz(-6, 6), b = -(p + q), c = p * q; if (p === q) return null; const nb = R.int(0, 2), cc = nb === 0 ? Math.floor(b * b / 4) + R.int(1, 5) : nb === 1 ? b * b / 4 : c; if (nb === 1 && b % 2) return null;
return QN("Combien de zéros a le trinôme " + M(P2([1, b, cc])) + " ?", nb === 0 ? 0 : nb === 1 ? 1 : 2, M("\\Delta = " + par(b) + "^2 - 4 \\cdot " + par(cc) + " = " + (b * b - 4 * cc)) + " : " + (nb === 0 ? "négatif, aucun zéro (il ne se factorise pas)." : nb === 1 ? "nul, un zéro double." : "positif, deux zéros."),
{ ctx: "discriminant", guide: [GS(M("\\Delta = b^2 - 4ac") + " = ?", b * b - 4 * cc, M(b * b - 4 * cc) + "."), GS("Nombre de zéros ?", nb === 0 ? 0 : nb === 1 ? 1 : 2, "Selon le signe de Δ.")], traps: [TR(nb === 2 ? 0 : 2, "Δ > 0 : deux zéros ; Δ = 0 : un ; Δ < 0 : aucun."), TR(nb === 1 ? 2 : 1, "Regarde le signe de Δ.")] }); },
],
};


const F2 = {
1: [
() => { const p = nz(-6, 6), q = nz(-6, 6), a0 = pk([1, -1, 2, -2, 3]); if (p === q) return null;
return QSet("Détermine les zéros de " + M("f(x) = " + P2([a0, -a0 * (p + q), a0 * p * q])) + ".", [p, q], M("f(x) = " + fx(a0, p, q)) + " : zéros " + M(p) + " et " + M(q) + ".",
{ ctx: "zeros", guide: [GS("Somme des zéros (" + M("-\\frac{b}{a}") + ") ?", p + q, M(p + q) + "."), GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes : (x − p) s'annule en p.")] }); },
() => { const h = nz(-5, 5), k = nz(-6, 6), a = pk([1, -1, 2, -3]);
return QP("Quel est le sommet de la parabole " + M("f(x) = " + co(a) + "(" + xm(h) + ")^2" + sg(k)) + " ? Réponds « x ; y ».", [h, k], "Forme canonique " + M("a(x - h)^2 + k") + " : sommet " + M("(" + h + " ; " + k + ")") + ".",


{ ctx: "sommet-canon", hint: "Forme canonique a(x − h)² + k : le sommet est (h ; k). Dans (" + xm(h) + ")², h = " + h + " (signe contraire de celui écrit) ; k = " + k + " se lit tel quel.",
guide: [GS("Abscisse du sommet (" + M("h") + ") ?", h, M(h) + "."), GP("Sommet ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([-h, k], "Dans (x − h)², le sommet a pour abscisse h : (" + xm(h) + ") → " + h + "."), TP([h, -k], "Le + k ou − k se lit tel quel."), TP([-h, -k], "Les deux signes sont inversés : h a le signe contraire de celui écrit dans (" + xm(h) + ")², k garde le sien.")] }); },
() => { const p = nz(-5, 5), q = nz(-5, 5), a = pk([1, -1, 2, -2]); if (p === q || p * q === 0) return null;
return QN("Quelle est l'ordonnée à l'origine de la parabole " + M("f(x) = " + fx(a, p, q)) + " ?", a * p * q, M("f(0) = " + co(a) + "(" + -p + ")(" + -q + ") = " + a * p * q) + ".",
{ ctx: "ordonnee", guide: [GS(M("f(0)") + " = ?", a * p * q, M(a * p * q) + ".")], traps: [TR(p * q, "N'oublie pas le coefficient " + a + "."), TR(-a * p * q, "(0 − " + p + ")(0 − " + q + ") = " + p * q + ".")] }); },
],
2: [
() => { const h = nz(-4, 4), k = R.int(-6, 6), a = pk([1, -1, 2, -2, 3]);
return QP("Détermine le sommet de la parabole " + M("f(x) = " + P2([a, -2 * a * h, a * h * h + k])) + ". Réponds « x ; y ».", [h, k], M("x_S = -\\frac{b}{2a} = -\\frac{" + -2 * a * h + "}{" + 2 * a + "} = " + h) + " ; " + M("y_S = f(" + h + ") = " + k) + ".",
{ ctx: "sommet-dev", guide: [GS(M("x_S = -\\frac{b}{2a}") + " ?", h, M(h) + "."), GS(M("y_S = f(x_S)") + " ?", k, M(k) + "."), GP("Sommet ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([-h, k], "x_S = −b ÷ (2a) : attention au signe."), TP([h, a * h * h + k], "y_S = f(" + h + "), pas le terme constant.")] }); },
() => { let p, q, a; do { a = pk([2, 3, -2]); p = nz(-5, 5); q = nz(-5, 5); } while (p === q);
return QSet("Résous " + M(P2([a, -a * (p + q), a * p * q]) + " = 0") + ".", [p, q], "On divise par " + M(a) + " : " + M(P2([1, -(p + q), p * q]) + " = 0") + ", soit " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + M(p) + " et " + M(q) + ".",
{ ctx: "equation-a", guide: [GX("Après division par " + M(a), P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q])) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes.")] }); },
() => { const h = nz(-4, 4), k = nz(-8, 8), a = pk([1, -1, 2, -2]), up = a > 0;
return QN("Quelle est la valeur " + (up ? "minimale" : "maximale") + " de " + M("f(x) = " + P2([a, -2 * a * h, a * h * h + k])) + " ?", k, "Sommet en " + M("x = " + h) + " ; " + M("f(" + h + ") = " + k) + " ; la parabole est tournée vers le " + (up ? "haut : c'est un minimum" : "bas : c'est un maximum") + ".",
{ ctx: up ? "min" : "max", guide: [GS("Abscisse du sommet ?", h, M(h) + "."), GS("Valeur " + (up ? "minimale" : "maximale") + " ?", k, M(k) + ".")], traps: [TR(h, "La valeur est une ordonnée : calcule f(" + h + ")."), TR(a * h * h + k, "Ça, c'est f(0) ; le " + (up ? "minimum" : "maximum") + " est au sommet.")] }); },
],
3: [
() => { const a = pk([-2, 2, 3, -3, -1]), b = nz(-7, 7), c = R.int(-5, 5), xs = -b / (2 * a), ys = a * xs * xs + b * xs + c; if (Number.isInteger(xs)) return null;
return QP("Détermine le sommet de " + M("f(x) = " + P2([a, b, c])) + ". Réponds « x ; y » (fractions acceptées).", [xs, ys], M("x_S = -\\frac{" + b + "}{" + 2 * a + "} = " + fT(xs)) + " ; " + M("y_S = f(x_S) = " + fT(ys)) + ".",
{ ctx: "sommet-frac", guide: [GS(M("x_S") + " (fraction) ?", xs, M(fT(xs)) + "."), GS(M("y_S") + " (fraction) ?", ys, M(fT(ys)) + "."), GP("Sommet ?", [xs, ys], M("(" + fT(xs) + " ; " + fT(ys) + ")") + ".")], traps: [TP([-xs, ys], "x_S = −b ÷ (2a)."), TP([xs, c], "y_S = f(x_S), pas c.")] }); },
() => { const b = 2 * nz(-6, 6), c = b * b / 4;
return QN("Pour quelle valeur de " + M("c") + " la parabole " + M("y = " + P2([1, b, 0]) + " + c") + " touche-t-elle l'axe des " + M("x") + " en un seul point ?", c, "Un seul zéro : " + M("\\Delta = " + b * b + " - 4c = 0") + ", donc " + M("c = " + c) + ".",
{ ctx: "tangent-axe", guide: [GS(M("\\Delta = b^2 - 4c") + " doit valoir… ?", 0, "0 (un seul zéro)."), GS(M("c") + " ?", c, M(b * b + " : 4 = " + c) + ".")], traps: [TR(b * b, "Δ = b² − 4c = 0 donne c = b² ÷ 4."), TR(b / 2, "Ça, c'est le zéro double (au signe près) ; on demande c.")] }); },
() => { const a = pk([1, 2, -1]), h = nz(-4, 4), d = R.int(1, 4), k = -a * d * d;
return QSet("Une parabole a pour sommet " + M("S(" + h + " ; " + k + ")") + " et coefficient " + M("a = " + a) + ". Quels sont ses zéros ?", [h - d, h + d], M("f(x) = " + co(a) + "(" + xm(h) + ")^2" + sg(k) + " = 0 \\iff (" + xm(h) + ")^2 = " + d * d) + " : " + M("x = " + h + " \\pm " + d) + ", donc " + M("x = " + (h - d)) + " ou " + M("x = " + (h + d)) + ".",
{ ctx: "zeros-sommet", guide: [GS(M("(" + xm(h) + ")^2") + " = ?", d * d, M(d * d) + "."), GSet("Zéros ?", [h - d, h + d], M(h - d) + " et " + M(h + d) + ".")], traps: [TSet([-d, d], "Les zéros sont symétriques autour de " + h + ", pas de 0."), TSet([h + d], "Il y a deux zéros, symétriques par rapport au sommet.")] }); },
],
};


const FF = {
1: [
() => { const a = pk([1, 2, -1, -2, 3]), h = nz(-4, 4), k = nz(-6, 6), cs = [a, -2 * a * h, a * h * h + k];
return QX(DEV + M(co(a) + "(" + xm(h) + ")^2" + sg(k)) + ".", P2(cs), "expanded", M("(" + xm(h) + ")^2 = " + P2([1, -2 * h, h * h])) + ", fois " + M(a) + ", plus " + M(k) + " : " + M(P2(cs)) + ".",
{ ctx: "canon-dev", guide: [GX("Développe " + M("(" + xm(h) + ")^2"), P2([1, -2 * h, h * h]), M(P2([1, -2 * h, h * h])) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -2 * a * h, a * h * h + a * k]), "Le " + k + " est hors de la parenthèse : il n'est pas multiplié par " + a + "."), TX(P2([a, 0, a * h * h + k]), "(x − h)² contient le double produit −2hx.")] }); },
() => { const h = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), k = nz(-6, 6);
return QN("Pour " + M("f(x) = (" + xm(h) + ")^2" + sg(k)) + ", que vaut " + M("h") + " dans la forme " + M("(x - h)^2 + k") + " ?", h, M(xm(h) + " = x - " + par(h)) + " : " + M("h = " + h) + ".",
{ ctx: "lire-h", guide: [GS(M("h") + " ?", h, M(h) + ".")], traps: [TR(-h, M(xm(h)) + " = x − (" + h + ")."), TR(k, "Ça, c'est k.")] }); },
() => { const h = nz(-5, 5), k = nz(-8, 8);
return QN("On écrit " + M(P2([1, -2 * h, h * h + k])) + " sous la forme " + M("(x - h)^2 + k") + ". Que vaut " + M("k") + " ?", k, M("h = " + h) + " et " + M("(" + xm(h) + ")^2 = " + P2([1, -2 * h, h * h])) + ", donc " + M("k = " + (h * h + k) + " - " + h * h + " = " + k) + ".",
{ ctx: "lire-k", guide: [GS(M("h") + " (moitié du coefficient de x, au signe près) ?", h, M(h) + "."), GS(M("k") + " ?", k, M(k) + ".")], traps: [TR(h * h + k, "Il faut retirer " + h * h + " (le carré de h)."), TR(h * h + k + h * h, "(x − h)² apporte +" + h * h + " : on le soustrait.")] }); },
],
2: [
() => { const a = pk([1, 2, -1, -2, 3]), p = R.int(-5, 3), q = p + 2 * R.int(1, 3), h = (p + q) / 2, k = -a * ((q - p) / 2) ** 2; if (p === 0 || q === 0) return null;
return QN("Soit " + M("f(x) = " + fx(a, p, q)) + ". Dans la forme canonique " + M("a(x - h)^2 + k") + ", que vaut " + M("k") + " ?", k, "Le sommet est au milieu des zéros : " + M("h = " + h) + ". " + M("k = f(" + h + ") = " + k) + ".",
{ ctx: "fact-k", guide: [GS(M("h") + " (milieu des zéros) ?", h, M("\\frac{" + p + " + " + par(q) + "}{2} = " + h) + "."), GS(M("k = f(h)") + " ?", k, M(k) + ".")], traps: [TR(a * p * q, "Ça, c'est f(0)."), TR(-k, "Attention aux signes dans f(" + h + ").")] }); },
() => { const a = pk([1, -1, 2]), p = R.int(-5, 2), q = p + 2 * R.int(1, 3), h = (p + q) / 2, k = -a * ((q - p) / 2) ** 2;
return QP("Quel est le sommet de " + M("f(x) = " + fx(a, p, q)) + " ? Réponds « x ; y ».", [h, k], "Milieu des zéros : " + M("h = " + h) + " ; " + M("f(" + h + ") = " + k) + ".",
{ ctx: "fact-sommet", guide: [GS(M("h") + " ?", h, M(h) + "."), GP("Sommet ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([-h, k], "Les zéros sont " + p + " et " + q + " (signes inversés dans les parenthèses)."), TP([h, -k], "Calcule f(" + h + ") avec les signes.")] }); },
() => { const a = pk([2, 3, -2]), h = nz(-4, 4), k = nz(-8, 8), cs = [a, -2 * a * h, a * h * h + k];
return QN("On écrit " + M(P2(cs)) + " sous la forme " + M(a + "(x - h)^2 + k") + ". Que vaut " + M("k") + " ?", k, M("h = -\\frac{" + cs[1] + "}{" + 2 * a + "} = " + h) + " ; " + M("k = f(" + h + ") = " + k) + ".",
{ ctx: "dev-k-a", guide: [GS(M("h = -\\frac{b}{2a}") + " ?", h, M(h) + "."), GS(M("k = f(h)") + " ?", k, M(k) + ".")], traps: [TR(cs[2] - h * h, "Avec a = " + a + " : k = c − a·h² = " + cs[2] + " − " + a * h * h + "."), TR(cs[2], "Ça, c'est f(0).")] }); },
],
3: [
() => { const a = pk([2, -1, 3]), p = nz(-5, 5), q = nz(-5, 5), cs = [a, -a * (p + q), a * p * q];
return QX(DEV + M(fx(a, p, q)) + ".", P2(cs), "expanded", M("(" + xm(p) + ")(" + xm(q) + ") = " + P2([1, -(p + q), p * q])) + ", fois " + M(a) + " : " + M(P2(cs)) + ".",
{ ctx: "fact-dev", guide: [GX("D'abord " + M("(" + xm(p) + ")(" + xm(q) + ")"), P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q])) + "."), GX("Fois " + M(a), P2(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -(p + q), p * q]), "Le coefficient " + a + " multiplie tous les termes."), TX(P2([a, -a * (p + q), -a * p * q]), "(−" + p + ") · (−" + q + ") = " + p * q + ".")] }); },
() => { const a = pk([1, 2, -1, -2]), h = nz(-4, 4), d = R.int(1, 4), k = -a * d * d;
return QSet("Quels sont les zéros de " + M("f(x) = " + co(a) + "(" + xm(h) + ")^2" + sg(k)) + " ?", [h - d, h + d], M("(" + xm(h) + ")^2 = " + d * d) + " : " + M(xm(h) + " = \\pm " + d) + ", donc " + M(h - d) + " et " + M(h + d) + ".",
{ ctx: "canon-zeros", guide: [GS(M("(" + xm(h) + ")^2") + " = ?", d * d, M(-k + " : " + par(a) + " = " + d * d) + "."), GSet("Zéros ?", [h - d, h + d], M(h - d) + " et " + M(h + d) + ".")], traps: [TSet([h + d], "Deux solutions : " + xm(h) + " = " + d + " ou −" + d + "."), TSet([-h - d, -h + d], "Attention au signe de h.")] }); },
() => { const a = pk([2, -2, 3]), h = nz(-4, 4), k = nz(-9, 9), cs = [a, -2 * a * h, a * h * h + k];
return QP("Écris " + M(P2(cs)) + " sous forme canonique " + M("a(x - h)^2 + k") + " et donne le couple « h ; k ».", [h, k], M(P2(cs) + " = " + a + "(" + xm(h) + ")^2" + sg(k)) + " : " + M("h = " + h) + ", " + M("k = " + k) + ".",
{ ctx: "canon-couple", guide: [GS(M("h") + " ?", h, M(h) + "."), GS(M("k") + " ?", k, M(k) + "."), GP("Couple ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([-h, k], "h = −b ÷ (2a)."), TP([h, cs[2] - h * h], "k = f(h) = c − a·h².")] }); },
],
};

const PROBS = {
polyop: [() => P("A(x) = (x + 3)² et B(x) = (x − 1)(x + 1).", [["a) Coefficient de x dans A", 6], ["b) Terme constant de A − B", 10], ["c) A(2) − B(2)", 22]], ["(x + 3)² = x² + 6x + 9.", "A − B = 6x + 10."], "a) 6 ; b) " + M("9 - (-1) = 10") + " ; c) " + M("25 - 3 = 22") + ".")],
factor2: [() => P("f(x) = 2x³ − 18x.", [["a) Coefficient mis en évidence (avec x) : quel nombre ?", 2], ["b) Nombre de facteurs du 1er degré après factorisation complète", 3], ["c) Plus grand zéro", 3]], ["2x(x² − 9).", "x² − 9 = (x − 3)(x + 3)."], "a) 2 (2x en évidence) ; b) " + M("2x(x - 3)(x + 3)") + " : 3 facteurs ; c) 3.")],
trinfact: [() => P("f(x) = 2x² − 2x − 12.", [["a) Discriminant Δ", 100], ["b) Plus grand zéro", 3], ["c) Plus petit zéro", -2]], ["Δ = 4 + 96.", "x = (2 ± 10) ÷ 4."], "a) 100 ; b) 3 ; c) −2 : " + M("f(x) = 2(x - 3)(x + 2)") + ".")],
f2: [() => P("f(x) = −x² + 4x + 5.", [["a) Abscisse du sommet", 2], ["b) Valeur maximale", 9], ["c) Plus grand zéro", 5]], ["x_S = −4 ÷ (−2).", "f(x) = −(x − 5)(x + 1)."], "a) 2 ; b) " + M("f(2) = 9") + " ; c) 5.")],
f2formes: [() => P("f(x) = x² − 8x + 12.", [["a) h de la forme canonique", 4], ["b) k de la forme canonique", -4], ["c) Plus petit zéro", 2]], ["(x − 4)² = x² − 8x + 16.", "(x − 4)² = 4 ⇔ x − 4 = ±2."], "a) 4 ; b) " + M("12 - 16 = -4") + " ; c) 2 (et 6).")],
};


F2[2].push(() => { const a = R.pick([1, 2, -1, -2]), xs = R.pick([-3, -2, 2, 3, 4]), b = -2 * a * xs, c = R.int(-6, 6), w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
return QN("Pour " + M("f(x) = " + P2([a, b, c])) + ", " + w + " calcule l'abscisse du sommet : « " + M("x_S = \\frac{b}{2a} = \\frac{" + b + "}{" + 2 * a + "} = " + -xs) + " ». Trouve l'erreur, puis donne " + M("x_S") + ".", xs,
"Erreur : la formule est " + M("x_S = -\\frac{b}{2a}") + ". Ici " + M("x_S = -\\frac{" + b + "}{" + 2 * a + "} = " + xs) + ".",
{ ctx: "erreur", guide: [GS("Formule " + M("x_S = -\\frac{b}{2a}") + " : combien vaut " + M("\\frac{b}{2a}") + " ?", -xs, M(-xs) + "."), GS("Avec le signe moins, " + M("x_S") + " = ?", xs, M(xs) + ".")],
traps: [TRAP(-xs, "C'est le calcul de " + w + " : il manque le signe moins de la formule.")] }); });


const PLf = (fns, pts = [], o = {}) => FIG.plot(fns, pts, Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6] }, o));
const dC = (v) => String(v).replace(".", "{,}");
const sqE = (s, h, k) => (s === -1 ? "-" : s === 1 ? "" : s + "*") + "(x" + (h < 0 ? "+" + -h : "-" + h) + ")^2" + (k < 0 ? "-" + -k : "+" + k);
F2[1].push(
() => { const s = pk([1, -1, 0.5, -0.5]), p = R.int(-5, 3), q = p + R.int(2, 6), vy = -s * (q - p) ** 2 / 4; if (q > 5 || Math.abs(vy) > 6 || !p || !q || p === -q) return null;
return QSet("La parabole représente une fonction " + M("f") + ". Lis ses zéros sur le graphique.", [p, q], "La parabole coupe l'axe horizontal en " + M("x = " + p) + " et " + M("x = " + q) + " : ce sont les zéros de " + M("f") + ".",
{ ctx: "zeros-lus", fig: PLf([{ f: (x) => s * (x - p) * (x - q) }], [], { yr: [-7, 7] }), guide: [GS("Les zéros sont les abscisses des points où la courbe coupe l'axe HORIZONTAL. Le plus petit ?", p, M(p) + "."), GSet("Les deux zéros ?", [p, q], M(p) + " et " + M(q) + ".")],
traps: [TSet([-p, -q], "Lis les abscisses avec leur signe : à gauche de l'axe vertical, elles sont négatives."), TSet([s * p * q], "Ça, c'est l'ordonnée à l'origine f(0) (axe vertical). Les zéros se lisent sur l'axe horizontal."), TSet([q], "Il y a deux zéros.")] }); },
() => { const s = pk([1, -1, 0.5, -0.5, 2, -2]), h = nz(-4, 4), k = nz(-5, 5); if (Math.abs(h) === Math.abs(k) || (s > 0 && k > 3) || (s < 0 && k < -3)) return null;
return QP("La parabole représente une fonction " + M("f") + ". Lis les coordonnées de son sommet. Réponds « x ; y ».", [h, k], "Le sommet est le point " + (s > 0 ? "le plus bas" : "le plus haut") + " de la parabole : " + M("S(" + h + " ; " + k + ")") + ".",
{ ctx: "sommet-lu", fig: PLf([{ f: (x) => s * (x - h) ** 2 + k }]), guide: [GS("Sommet = point " + (s > 0 ? "le plus bas" : "le plus haut") + ". Son abscisse (axe horizontal) ?", h, M(h) + "."), GP("Son ordonnée, puis le sommet « x ; y » ?", [h, k], M("(" + h + " ; " + k + ")") + ".")],
traps: [TP([k, h], "Abscisse d'abord (axe horizontal), puis ordonnée."), TP([-h, k], "Le sommet est " + (h < 0 ? "à gauche" : "à droite") + " de l'axe vertical : vérifie le signe de l'abscisse."), TP([h, -k], "Le sommet est " + (k < 0 ? "sous" : "au-dessus de") + " l'axe horizontal.")] }); },
);
F2[2].push(
() => { const s = pk([1, -1]), h = nz(-3, 3), k = s > 0 ? R.int(-5, -1) : R.int(1, 5), e = sqE(s, h, k);
return QX("La parabole a pour expression " + M("f(x) = (x - h)^2 + k") + " ou " + M("f(x) = -(x - h)^2 + k") + ". Lis son sommet et son orientation, puis écris " + M("f(x)") + ".", e, null, "Sommet lu " + M("S(" + h + " ; " + k + ")") + ", parabole tournée vers le " + (s > 0 ? "haut (signe +)" : "bas (signe −)") + " : " + M("f(x) = " + (s < 0 ? "-" : "") + "(" + xm(h) + ")^2" + sg(k)) + ".",
{ ctx: "canonique-lue", fig: PLf([{ f: (x) => s * (x - h) ** 2 + k }]), guide: [GS("Abscisse du sommet ?", h, M(h) + "."), GS("Ordonnée du sommet ?", k, M(k) + "."), GX("Tournée vers le " + (s > 0 ? "haut" : "bas") + " : " + M("f(x)") + " = ?", e, M("f(x) = " + (s < 0 ? "-" : "") + "(" + xm(h) + ")^2" + sg(k)) + ".")],
traps: [TX(sqE(s, -h, k), "Dans (x − h)², h est l'abscisse du sommet : sommet en " + h + " donne (" + xm(h) + ")²."), TX(sqE(-s, h, k), "La parabole est tournée vers le " + (s > 0 ? "haut : coefficient positif." : "bas : signe − devant la parenthèse.")), TX(sqE(s, h, -k), "k est l'ordonnée du sommet, avec son signe.")] }); },
() => { const s = pk([1, -1, 0.5, -0.5]); let p, q; do { p = R.int(-5, 2); q = p + pk([1, 3, 5]); } while (q > 5); const ax = (p + q) / 2, vy = -s * ((q - p) / 2) ** 2; if (Math.abs(vy) > 6.5) return null;
return QN("Lis les deux zéros de la parabole, puis donne l'abscisse de son axe de symétrie (nombre décimal).", ax, "Zéros lus : " + M(p) + " et " + M(q) + ". L'axe de symétrie passe au milieu : " + M("x = \\frac{" + p + " + " + (q < 0 ? "(" + q + ")" : q) + "}{2} = " + dC(ax)) + ".",
{ ctx: "axe-sym", fig: PLf([{ f: (x) => s * (x - p) * (x - q) }], [], { yr: [-7, 7] }), guide: [GS("Plus petit zéro ?", p, M(p) + "."), GS("Plus grand zéro ?", q, M(q) + "."), GS("Milieu des deux (moyenne) ?", ax, M(dC(ax)) + ".")],
traps: [TR(p + q, "Divise la somme des zéros par 2 (milieu)."), TR(vy, "Ça, c'est l'ordonnée du sommet ; l'axe de symétrie est vertical, on donne son abscisse."), TR((q - p) / 2, "Le milieu, c'est la moyenne (somme ÷ 2), pas la demi-différence.")] }); },
);
F2[3].push(
() => { const a = pk([2, -2, 3, -3, 0.5, -0.5]), d = Math.abs(a) === 0.5 ? 2 : Math.abs(a) === 3 ? 1 : pk([1, 2]), h = R.int(-3, 2), k = a > 0 ? R.int(-5, -1) : R.int(1, 5), P = [h + d, k + a * d * d]; if (Math.abs(P[1]) > 6 || P[0] > 5) return null;
return QN("La parabole a pour sommet " + M("S") + " et passe par le point " + M("P") + " (marqués). Elle a pour expression " + M("f(x) = a(x - h)^2 + k") + ". Lis les coordonnées de " + M("S") + " et " + M("P") + ", puis trouve " + M("a") + (Number.isInteger(a) ? "." : " (fraction ou décimal accepté)."), a,
"Sommet lu " + M("S(" + h + " ; " + k + ")") + ", point " + M("P(" + P[0] + " ; " + P[1] + ")") + ". " + M(P[1] + " = a(" + P[0] + " - " + par(h) + ")^2 + " + par(k)) + ", soit " + M((P[1] - k) + " = " + d * d + "a") + " et " + M("a = " + fT(a)) + ".",
{ ctx: "a-sommet-point", fig: PLf([{ f: (x) => a * (x - h) ** 2 + k }], [[h, k, "S"], [P[0], P[1], "P"]]), guide: [GS("Écart horizontal entre " + M("S") + " et " + M("P") + " ?", d, M(d) + "."), GS("Écart vertical (de " + M("S") + " à " + M("P") + ", négatif si on descend) ?", a * d * d, M(a * d * d) + "."), GS(M("a") + " = écart vertical ÷ (écart horizontal)² ?", a, M(fT(a)) + ".")],
traps: d > 1 ? [TR(a * d * d, "Il faut diviser par (écart horizontal)² = " + d * d + "."), TR(a * d, "On divise par le CARRÉ de l'écart horizontal : " + d * d + "."), TR(-a, "La parabole est tournée vers le " + (a > 0 ? "haut : a > 0." : "bas : a < 0."))] : [TR(-a, "La parabole est tournée vers le " + (a > 0 ? "haut : a > 0." : "bas : a < 0.")), TR(P[1], "Ça, c'est l'ordonnée de P ; a se calcule avec l'écart à partir du sommet."), TR(1 / a, "a = écart vertical ÷ (écart horizontal)², pas l'inverse.")] }); },
() => { const a = pk([2, -2, 0.5, -0.5, 1.5, -1.5]); let p, q; do { p = nz(-4, 3); q = nz(-3, 4); } while (p >= q); const f0 = a * p * q, vy = -a * ((q - p) / 2) ** 2; if (!Number.isInteger(f0) || Math.abs(f0) < 2 || Math.abs(f0) > 6 || Math.abs(vy) > 8) return null;
return QN("La parabole a pour expression " + M("f(x) = a(x - x_1)(x - x_2)") + ". Lis ses zéros " + M("x_1") + ", " + M("x_2") + " et son ordonnée à l'origine (point marqué), puis trouve " + M("a") + (Number.isInteger(a) ? "." : " (fraction ou décimal accepté)."), a,
"Zéros lus : " + M(p) + " et " + M(q) + " ; " + M("f(0) = " + f0) + ". Or " + M("f(0) = a \\cdot " + par(-p) + " \\cdot " + par(-q) + " = " + p * q + "a") + ", donc " + M("a = \\frac{" + f0 + "}{" + p * q + "} = " + fT(a)) + ".",
{ ctx: "a-zeros-f0", fig: PLf([{ f: (x) => a * (x - p) * (x - q) }], [[0, f0, ""]], { yr: [-8, 8], squash: 0.8 }), guide: [GSet("Zéros lus ?", [p, q], M(p) + " et " + M(q) + "."), GS("Ordonnée à l'origine " + M("f(0)") + " (point marqué) ?", f0, M(f0) + "."), GS(M("f(0) = a \\cdot (0 - x_1)(0 - x_2) = " + p * q + "a") + ". Donc " + M("a") + " = ?", a, M(fT(a)) + ".")],
traps: [TR(f0, "f(0) n'est pas a : f(0) = a · x₁ · x₂."), TR(-a, "La parabole est tournée vers le " + (a > 0 ? "haut : a > 0." : "bas : a < 0.")), TR(f0 / (p + q), "f(0) = a · x₁ · x₂ : on divise par le PRODUIT des zéros.")] }); },
);

PO[2].push(() => { let a, b; do { a = R.int(2, 7); b = R.int(2, 7); } while (a === b); const w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
const sq = P2([1, -2 * b, b * b]), op = P2([-1, 2 * b, -b * b]), ans = P2([2 * (a + b), a * a - b * b]), faux = P2([2 * (a - b), a * a + b * b]);
return QX(w + " écrit : « " + M("(x + " + a + ")^2 - (x - " + b + ")^2 = x^2 + " + 2 * a + "x + " + a * a + " - x^2 - " + 2 * b + "x + " + b * b + " = " + faux) + " ». Trouve l'erreur, puis développe et réduis correctement.", ans, "expanded",
"Erreur : le signe moins s'applique à <b>tout</b> le carré. On développe d'abord " + M("(x - " + b + ")^2 = " + sq) + " entre parenthèses, puis on change tous les signes : " + M("-(" + sq + ") = " + op) + ". Donc " + M("x^2 + " + 2 * a + "x + " + a * a + " - x^2 + " + 2 * b + "x - " + b * b + " = " + ans) + ".",
{ ctx: "erreur", guide: [GX("Développe " + M("(x - " + b + ")^2") + " :", sq, M(sq) + "."), GX("Change tous les signes : " + M("-(x - " + b + ")^2") + " = ?", op, M(op) + "."), GX("Ajoute " + M("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + " et réduis :", ans, M(ans) + ".")],
traps: [TX(faux, "C'est le résultat de " + w + " : le moins change le signe des trois termes du carré.")] }); });
const ALL = { polyop: PO, factor2: FC, trinfact: TF, f2: F2, f2formes: FF };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
polyop: "Chaque terme multiplie chaque terme ; identités (A ± B)² = A² ± 2AB + B², (A + B)(A − B) = A² − B². Un « − » devant une parenthèse change tous les signes.",
factor2: "Dans l'ordre : mise en évidence, identités (différence de carrés, carré parfait), trinôme (somme-produit), groupements. Recommence tant que c'est possible.",
trinfact: "Zéros x₁ et x₂ (somme-produit ou discriminant) : ax² + bx + c = a(x − x₁)(x − x₂). Δ < 0 : pas de factorisation.",
f2: "Zéros : factorise ou discriminant. Sommet : x_S = −b/(2a), y_S = f(x_S). a > 0 : minimum ; a < 0 : maximum.",
f2formes: "Développée ax² + bx + c ; factorisée a(x − x₁)(x − x₂) ; canonique a(x − h)² + k, sommet (h ; k), h = −b/(2a), k = f(h).",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
polyop: ["Distributivité, identités", "Carrés et produits, degré 3", "Cubes, trois facteurs, x⁴"],
factor2: ["Mise en évidence, identités", "Trinôme, différence de carrés", "Groupements, coefficients, x⁴"],
trinfact: ["Somme-produit, zéro double", "Coefficient a, zéros fractionnaires", "Deux fractions, discriminant"],
f2: ["Zéros, sommet canonique, f(0)", "Sommet par la formule, extremum", "Sommet fractionnaire, paramètre"],
f2formes: ["Développer, lire h et k", "Factorisée → canonique", "Toutes les conversions"],
});
})();




(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const den = (v) => { for (let d = 1; d <= 120; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; };
const fS = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(+v.toFixed(6)); return Math.round(v * d) + "/" + d; };
const fT = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const par = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));
const sg = (v) => (v < 0 ? " - " + fT(-v) : " + " + fT(v));
const xm = (r) => (r === 0 ? "x" : r > 0 ? "x - " + r : "x + " + -r);
const co = (a) => (a === 1 ? "" : a === -1 ? "-" : fT(a));
const P2 = (cs) => poly(ptrim(cs));
const IT = (ivs) => (ivs.length ? SolSet.show(ivs) : "\\varnothing");
const isInt = (cs) => cs.every((c) => Number.isInteger(c));
const EX = (cs) => (isInt(cs) ? P2(cs) : pex(cs));

const show = (spec) => (spec.kind === "pair" || spec.kind === "set" ? spec.values.map(fS).join(" ; ") : SolSet.show(spec.ivs, false));
const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { let c; try { c = show(tr.spec); if (seen.has(c) || tr.spec.kind !== spec.kind || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status === "correct") return false; } catch (e) { return false; }
seen.add(c); return true; }
return isFinite(tr.v) && Math.abs(tr.v - spec.value) > 1e-9; }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const QN = (q, value, sol, o) => mk(q, { kind: "value", value }, sol, o);
const QP = (q, vals, sol, o) => mk(q, { kind: "pair", values: vals }, sol, Object.assign({ canon: vals.map(fS).join(" ; ") }, o));
const QSet = (q, vals, sol, o) => mk(q, { kind: "set", values: [...new Set(vals)] }, sol, o);
const QX = (q, expr, sol, o) => mk(q, { kind: "expr", expr }, sol, Object.assign({ canon: expr }, o, { traps: (o.traps || []).filter((tr) => { try { return !Expr.equivalent(Expr.parse(tr.e), Expr.parse(expr)); } catch (e) { return false; } }) }));
const QS = (q, ivs, sol, o) => mk(q, solsetSpec(ivs), sol, Object.assign({ canon: SolSet.show(ivs, false) }, o));
const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals)] }, sol });
const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
const TP = (vals, m) => ({ spec: { kind: "pair", values: vals }, m });
const TSet = (vals, m) => ({ spec: { kind: "set", values: [...new Set(vals)] }, m });
const TS = (ivs, m) => ({ spec: solsetSpec(ivs), m });
const TX = (e, m) => ({ e, m });
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const PL = (fns, pts, o = {}) => FIG.plot(fns, pts || [], Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6] }, o));
const quad = (cs) => (x) => cs[0] * x * x + cs[1] * x + cs[2];
const opp = { "<": ">=", "<=": ">", ">": "<=", ">=": "<" };


const FE = {
1: [
() => { let p, q, a; do { p = nz(-4, 3); q = nz(-3, 4); a = pk([-1, 2, -2, 1]); } while (p === q || Math.abs(a * p * q) > 5); const c = a * p * q, cs = [a, -a * (p + q), c];
return QX("La parabole coupe l'axe des " + M("x") + " en " + M(p) + " et " + M(q) + ", et l'axe des " + M("y") + " en " + M(c) + ". Donne l'expression de " + M("f(x)") + ".", EX(cs), M("f(x) = a(" + xm(p) + ")(" + xm(q) + ")") + " ; " + M("f(0) = " + p * q + "a = " + c) + " donc " + M("a = " + a) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "zeros-ordonnee", fig: PL([{ f: quad(cs) }], [[p, 0, ""], [q, 0, ""], [0, c, ""]]), guide: [GS("Coefficient " + M("a") + " (avec " + M("f(0) = a \\cdot " + par(-p) + " \\cdot " + par(-q)) + ") ?", a, M(c + " : " + p * q + " = " + a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([1, -(p + q), p * q]), "Il faut trouver a avec l'ordonnée à l'origine " + c + "."), TX(P2([a, a * (p + q), c]), "Zéro p ↔ facteur (x − p).")] }); },
() => { const h = nz(-4, 4), k = nz(-5, 5), a = pk([1, -1, 2, -2, 3]), cs = [a, -2 * a * h, a * h * h + k];
return QX("Une parabole a pour sommet " + M("S(" + h + " \\,;\\, " + k + ")") + " et pour coefficient dominant " + M("a = " + a) + ". Donne l'expression développée de " + M("f(x)") + ".", EX(cs), M("f(x) = " + co(a) + "(" + xm(h) + ")^2" + sg(k) + " = " + P2(cs)) + ".",
{ ctx: "sommet-a", guide: [GX("Forme canonique", (a === 1 ? "" : a + "*") + "(" + xm(h).replace(/ /g, "") + ")^2" + (k < 0 ? k : "+" + k), M(co(a) + "(" + xm(h) + ")^2" + sg(k)) + "."), GX("Forme développée", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, 2 * a * h, a * h * h + k]), "Sommet d'abscisse h ↔ (x − h)²."), TX(P2([a, -2 * a * h, a * (h * h + k)]), "k est hors de la parenthèse : il n'est pas multiplié par a.")] }); },
() => { const p = nz(-5, 4), q = p + R.int(1, 6), a = pk([2, -1, 3, -2]), cs = [a, -a * (p + q), a * p * q];
return QX("Une fonction du 2e degré a pour zéros " + M(p) + " et " + M(q) + ", et pour coefficient dominant " + M(a) + ". Donne son expression développée.", EX(cs), M("f(x) = " + co(a) + "(" + xm(p) + ")(" + xm(q) + ") = " + P2(cs)) + ".",
{ ctx: "zeros-a", guide: [GX("Forme factorisée", (a === -1 ? "-" : a + "*") + "(" + xm(p).replace(/ /g, "") + ")*(" + xm(q).replace(/ /g, "") + ")", M(co(a) + "(" + xm(p) + ")(" + xm(q) + ")") + "."), GX("Forme développée", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([1, -(p + q), p * q]), "N'oublie pas le coefficient " + a + "."), TX(P2([a, a * (p + q), a * p * q]), "Zéro p ↔ facteur (x − p).")] }); },
],
2: [
() => { const h = nz(-3, 3), k = R.int(-4, 4), a = pk([1, -1, 2, -2]), x1 = h + pk([-2, -1, 1, 2]), y1 = a * (x1 - h) ** 2 + k, cs = [a, -2 * a * h, a * h * h + k]; if (Math.abs(y1) > 6) return null;
return QX("Une parabole a pour sommet " + M("S(" + h + " \\,;\\, " + k + ")") + " et passe par " + M("P(" + x1 + " \\,;\\, " + y1 + ")") + ". Donne l'expression de " + M("f(x)") + ".", EX(cs), M("f(x) = a(" + xm(h) + ")^2" + sg(k)) + " ; avec " + M("P") + " : " + M(y1 + " = a \\cdot " + (x1 - h) ** 2 + sg(k)) + ", " + M("a = " + a) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "sommet-point", fig: PL([{ f: quad(cs) }], [[h, k, "S"], [x1, y1, "P"]]), guide: [GS("Valeur de " + M("a") + " ?", a, M("(" + y1 + " - " + par(k) + ") : " + (x1 - h) ** 2 + " = " + a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([1, -2 * h, h * h + k]), "Il faut calculer a avec le point P."), TX(P2([a, 2 * a * h, a * h * h + k]), "Sommet d'abscisse h ↔ (x − h)².")] }); },
() => { const p = nz(-4, 2), q = p + R.int(2, 5), a = pk([1, -1, 2, -2]), x1 = pk([p - 1, q + 1, p + 1].filter((x) => x !== q && x !== 0)), y1 = a * (x1 - p) * (x1 - q), cs = [a, -a * (p + q), a * p * q];
return QX("Une parabole a pour zéros " + M(p) + " et " + M(q) + " et passe par " + M("P(" + x1 + " \\,;\\, " + y1 + ")") + ". Donne l'expression développée de " + M("f(x)") + ".", EX(cs), M("f(x) = a(" + xm(p) + ")(" + xm(q) + ")") + " ; " + M(y1 + " = a \\cdot " + par(x1 - p) + " \\cdot " + par(x1 - q)) + " donne " + M("a = " + a) + " : " + M(P2(cs)) + ".",
{ ctx: "zeros-point", guide: [GS(M("(" + x1 + sg(-p) + ")(" + x1 + sg(-q) + ")") + " = ?", (x1 - p) * (x1 - q), M((x1 - p) * (x1 - q)) + "."), GS(M("a") + " ?", a, M(y1 + " : " + par((x1 - p) * (x1 - q)) + " = " + a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([1, -(p + q), p * q]), "Calcule a avec le point P."), TX(P2([-a, a * (p + q), -a * p * q]), "Vérifie le signe de a avec P.")] }); },
() => { const h = nz(-3, 3), k = R.int(-4, 3), a = pk([1, -1]), cs = [a, -2 * a * h, a * h * h + k];
return QX("Lis le sommet sur le graphique (la parabole a la même ouverture que " + M(a === 1 ? "y = x^2" : "y = -x^2") + ") et donne l'expression développée de " + M("f(x)") + ".", EX(cs), "Sommet " + M("(" + h + " \\,;\\, " + k + ")") + ", " + M("a = " + a) + " : " + M(co(a) + "(" + xm(h) + ")^2" + sg(k) + " = " + P2(cs)) + ".",
{ ctx: "graph-sommet", fig: PL([{ f: quad(cs) }]), guide: [GP("Sommet lu ? (« x ; y »)", [h, k], M("(" + h + " ; " + k + ")") + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, 2 * a * h, a * h * h + k]), "Sommet d'abscisse h ↔ (x − h)².")] }); },
],
3: [
() => { const a = nz(-2, 2), b = R.int(-4, 4), c = R.int(-4, 4), xs = [-1, 1, 2], cs = [a, b, c], ys = xs.map(quad(cs)); if (ys.some((y) => Math.abs(y) > 8)) return null;
return QX("Une parabole passe par " + xs.map((x, i) => M("(" + x + " \\,;\\, " + ys[i] + ")")).join(", ") + ". Donne l'expression " + M("f(x) = ax^2 + bx + c") + ".", EX(cs), "Système : " + M("a - b + c = " + ys[0]) + ", " + M("a + b + c = " + ys[1]) + ", " + M("4a + 2b + c = " + ys[2]) + " ; " + M("b = " + b) + ", " + M("a = " + a) + ", " + M("c = " + c) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "trois-points", fig: PL([{ f: quad(cs) }], xs.map((x, i) => [x, ys[i], ""]), { yr: [-8, 8], squash: 0.75 }), guide: [GS(M("b") + " (soustrais les deux premières équations) ?", b, M("2b = " + (ys[1] - ys[0])) + "."), GS(M("a") + " ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -b, c]), "Vérifie le signe de b : (a + b + c) − (a − b + c) = 2b.")] }); },
() => { const p = nz(-4, 1), d = pk([1, 2, 3]), q = p + 2 * d, Mx = pk([2, 4, 6, -2, -4]) * (d === 1 ? 1 : 1), a = -Mx / (d * d), cs = [a, -a * (p + q), a * p * q]; if (!Number.isInteger(a * (p + q)) || !Number.isInteger(a * p * q)) return null;
return QX("Une parabole a pour zéros " + M(p) + " et " + M(q) + ", et sa valeur " + (Mx > 0 ? "maximale" : "minimale") + " est " + M(Mx) + ". Donne l'expression développée de " + M("f(x)") + ".", EX(cs), "Sommet au milieu des zéros : " + M("x_S = " + (p + q) / 2) + ". " + M("f(x_S) = a \\cdot " + par(d) + " \\cdot " + par(-d) + " = " + Mx) + " donne " + M("a = " + fT(a)) + " : " + M(P2(cs)) + ".",
{ ctx: "zeros-extremum", guide: [GS("Abscisse du sommet ?", (p + q) / 2, M((p + q) / 2) + "."), GS(M("a") + " (fraction acceptée) ?", a, M(fT(a)) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([-a, a * (p + q), -a * p * q]), Mx > 0 ? "Un maximum : la parabole est tournée vers le bas (a < 0)." : "Un minimum : a > 0.")] }); },
() => { const h = nz(-3, 3), a = pk([1, -1, 2]), c = R.int(-4, 4), b = -2 * a * h, x1 = pk([1, 2, -1].filter((x) => x !== h && x !== 2 * h)) , cs = [a, b, c], y1 = quad(cs)(x1);
return QX("Une parabole a pour axe de symétrie la droite " + M("x = " + h) + ", coupe l'axe des " + M("y") + " en " + M(c) + " et passe par " + M("(" + x1 + " \\,;\\, " + y1 + ")") + ". Donne son expression développée.", EX(cs), M("-\\frac{b}{2a} = " + h + " \\Rightarrow b = " + -2 * h + "a") + " ; " + M("c = " + c) + " ; avec le point : " + M("a = " + a) + ", " + M("b = " + b) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "axe-point", guide: [GX(M("b") + " en fonction de " + M("a"), -2 * h + "*a", M("b = " + -2 * h + "a") + "."), GS(M("a") + " ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -b, c]), "Axe x = h ↔ −b ÷ (2a) = h.")] }); },
],
};


const pts3 = (xs, cs) => xs.map((x) => M("(" + x + " \\,;\\, " + fT(quad(cs)(x)) + ")")).join(", ");
const T3 = {
1: [
() => { const a = pk([1, 2, 3, -1, -2]), b = nz(-4, 4), c = nz(-5, 5), cs = [a, b, c], f = quad(cs);
return QX("Une parabole passe par " + pts3([0, 1, -1], cs) + ". Détermine l'expression développée de " + M("f(x)") + ".", EX(cs), M("c = f(0) = " + c) + " ; " + M("a + b = " + (f(1) - c)) + " et " + M("a - b = " + (f(-1) - c)) + " : " + M("a = " + a) + ", " + M("b = " + b) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "expr-0-1", guide: [GS(M("c = f(0)") + " ?", c, M(c) + "."), GS(M("a + b = f(1) - c") + " ?", a + b, M(a + b) + "."), GS(M("a") + " (moyenne de " + M("a + b") + " et " + M("a - b") + ") ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -b, c]), "a + b = f(1) − c et a − b = f(−1) − c : attention au signe de b.")] }); },
() => { const a = pk([2, 3, -2, -3]), b = nz(-4, 4), c = nz(-5, 5), cs = [a, b, c], f = quad(cs);
return QN("Une parabole " + M("f(x) = ax^2 + bx + c") + " passe par " + pts3([0, 1, -1], cs) + ". Que vaut " + M("a") + " ?", a, M("c = " + c) + " ; " + M("a + b = " + (a + b)) + ", " + M("a - b = " + (a - b)) + " ; en additionnant : " + M("2a = " + 2 * a) + ", donc " + M("a = " + a) + ".",
{ ctx: "a-0-1", guide: [GS(M("c") + " ?", c, M(c) + "."), GS(M("2a") + " (somme des deux équations) ?", 2 * a, M(2 * a) + "."), GS(M("a") + " ?", a, M(a) + ".")], traps: [TR(2 * a, "En additionnant, on obtient 2a : divise par 2."), TR(b, "Ça, c'est b.")] }); },
() => { const a = pk([1, 2, -1]), b = nz(-3, 3), c = nz(-4, 4), cs = [a, b, c], f = quad(cs);
return QN("Une parabole passe par " + pts3([0, 1, -1], cs) + ". Calcule " + M("f(2)") + ".", f(2), M("f(x) = " + P2(cs)) + " ; " + M("f(2) = " + 4 * a + sg(2 * b) + sg(c) + " = " + f(2)) + ".",
{ ctx: "f2-0-1", guide: [GX("Expression de " + M("f(x)"), EX(cs), M(P2(cs)) + "."), GS(M("f(2)") + " ?", f(2), M(f(2)) + ".")], traps: [TR(2 * f(1) - f(0), "La fonction n'est pas affine : trouve d'abord a, b et c.")] }); },
],
2: [
() => { const a = pk([1, 2, -1, -2]), b = nz(-4, 4), c = nz(-4, 4), cs = [a, b, c], f = quad(cs);
return QX("Une parabole passe par " + pts3([0, 1, 2], cs) + ". Détermine l'expression développée de " + M("f(x)") + ".", EX(cs), M("c = " + c) + " ; " + M("a + b = " + (a + b)) + " ; " + M("4a + 2b = " + (4 * a + 2 * b)) + " ; d'où " + M("2a = " + 2 * a) + ", " + M("a = " + a) + ", " + M("b = " + b) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "expr-0-2", guide: [GS(M("c") + " ?", c, M(c) + "."), GS(M("a") + " (soustrais 2 × (a + b) de 4a + 2b) ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([b, a, c]), "a est le coefficient de x², b celui de x.")] }); },
() => { const a = pk([1, 2, -1, 3]), b = pk([-4, -3, -2, 2, 3, 4]), c = nz(-4, 4), cs = [a, b, c];
return QN("Une parabole " + M("f(x) = ax^2 + bx + c") + " passe par " + pts3([0, 1, 2], cs) + ". Que vaut " + M("b") + " ?", b, M("c = " + c) + ", " + M("a + b = " + (a + b)) + ", " + M("4a + 2b = " + (4 * a + 2 * b)) + " : " + M("a = " + a) + ", " + M("b = " + b) + ".",
{ ctx: "b-0-2", guide: [GS(M("a") + " ?", a, M(a) + "."), GS(M("b") + " ?", b, M(b) + ".")], traps: [TR(a, "Ça, c'est a."), TR(a + b, "a + b = " + (a + b) + " ; il faut séparer a et b.")] }); },
() => { const v = R.int(15, 25), h0 = R.int(1, 3), cs = [-5, v, h0], f = quad(cs), t = 3;
return QN("On lance une balle. Sa hauteur (en m) vaut " + M(h0) + " au départ, " + M(f(1)) + " après " + M(1) + " s et " + M(f(2)) + " après " + M(2) + " s (trajectoire parabolique). Quelle est sa hauteur après " + M(t) + " s ?", f(t), M("h(t) = at^2 + bt + c") + " avec " + M("c = " + h0) + ", " + M("a + b = " + (f(1) - h0)) + ", " + M("4a + 2b = " + (f(2) - h0)) + " : " + M("a = -5") + ", " + M("b = " + v) + ". " + M("h(3) = " + f(3)) + " m.",
{ ctx: "balle", guide: [GS(M("a") + " ?", -5, M(-5) + "."), GS(M("b") + " ?", v, M(v) + "."), GS(M("h(3)") + " ?", f(3), M(f(3)) + " m.")], traps: [TR(2 * f(2) - f(1), "La hauteur n'augmente pas régulièrement : modélise par une parabole."), TR(f(2), "Calcule h(3).")] }); },
],
3: [
() => { const a = pk([1, 2, -1, -2]), b = nz(-3, 3), c = R.int(-4, 4), cs = [a, b, c], f = quad(cs);
return QX("Une parabole passe par " + pts3([-1, 1, 2], cs) + ". Détermine l'expression développée de " + M("f(x)") + ".", EX(cs), "Système : " + M("a - b + c = " + f(-1)) + ", " + M("a + b + c = " + f(1)) + ", " + M("4a + 2b + c = " + f(2)) + " : " + M("b = " + b) + ", puis " + M("a = " + a) + ", " + M("c = " + c) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "expr-sans-0", guide: [GS(M("b") + " (soustrais les deux premières) ?", b, M("2b = " + (f(1) - f(-1))) + "."), GS(M("a") + " ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -b, c]), "(a + b + c) − (a − b + c) = 2b.")] }); },
() => { const a = pk([2, -2, 3, -3]), b = nz(-4, 4), c = R.int(-4, 4), cs = [a, b, c], f = quad(cs);
return QN("Une parabole " + M("f(x) = ax^2 + bx + c") + " passe par " + pts3([1, 2, 3], cs) + ". Que vaut " + M("a") + " ?", a, M("f(2) - f(1) = 3a + b = " + (f(2) - f(1))) + " ; " + M("f(3) - f(2) = 5a + b = " + (f(3) - f(2))) + " ; donc " + M("2a = " + 2 * a) + ".",
{ ctx: "a-1-3", guide: [GS(M("3a + b = f(2) - f(1)") + " ?", 3 * a + b, M(3 * a + b) + "."), GS(M("5a + b = f(3) - f(2)") + " ?", 5 * a + b, M(5 * a + b) + "."), GS(M("a") + " ?", a, M(a) + ".")], traps: [TR(2 * a, "On obtient 2a : divise par 2."), TR(f(2) - f(1), "Différences successives : il faut en faire deux.")] }); },
() => { const a = pk([1, -1, 2]), h = nz(-3, 3), k = R.int(-4, 4), cs = [a, -2 * a * h, a * h * h + k], xs = [h - 1, h + 1, h + 2];
return QP("Une parabole passe par " + pts3(xs, cs) + ". Quel est son sommet ? Réponds « x ; y ».", [h, k], M("f(" + (h - 1) + ") = f(" + (h + 1) + ")") + " : l'axe de symétrie est " + M("x = " + h) + ". " + M("f(x) = " + P2(cs)) + ", " + M("f(" + h + ") = " + k) + ".",
{ ctx: "sommet-3pts", guide: [GS("Les deux premiers points ont la même ordonnée : axe " + M("x") + " = ?", h, M(h) + "."), GX("Expression", EX(cs), M(P2(cs)) + "."), GP("Sommet ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([h, quad(cs)(h + 1)], "Le sommet est sur l'axe, mais son ordonnée est f(" + h + ").")] }); },
],
};


const IN = {
1: [
() => { const p = R.int(-3, 0), q = R.int(1, 4);
return QSet("Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = x^2") + " et " + M("g(x) = " + P2([p + q, -p * q])) + " se coupent-ils ?", [p, q], M("x^2 = " + P2([p + q, -p * q]) + " \\iff " + P2([1, -(p + q), p * q]) + " = 0 \\iff (" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + ".",
{ ctx: "x2-droite", guide: [GX("Ramène à « … = 0 »", P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q]) + " = 0") + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes en factorisant."), TSet([p * p, q * q], "On demande les abscisses x.")] }); },
() => { const k = pk([-4, -1, 0, 1, 4, 9]), n = k > 0 ? 2 : k === 0 ? 1 : 0, c = R.int(-3, 3);
return QN("Combien de points d'intersection ont la parabole " + M("y = x^2" + (c ? sg(c) : "")) + " et la droite horizontale " + M("y = " + (k + c)) + " ?", n, M("x^2" + (c ? sg(c) : "") + " = " + (k + c) + " \\iff x^2 = " + k) + " : " + (n === 2 ? "deux solutions." : n === 1 ? "une seule (x = 0)." : "aucune (un carré n'est jamais négatif)."),
{ ctx: "horizontale", guide: [GS(M("x^2") + " = ?", k, M(k) + "."), GS("Nombre de points ?", n, M(n) + ".")], traps: [TR(n === 2 ? 1 : 2, "x² = k a deux solutions si k > 0, une si k = 0, aucune si k < 0.")] }); },
() => { const q = R.int(1, 4), p = -R.int(1, 3);
return QP("Les graphes de " + M("f(x) = x^2") + " et " + M("g(x) = " + P2([p + q, -p * q])) + " se coupent en deux points. Donne les coordonnées de celui d'abscisse positive. Réponds « x ; y ».", [q, q * q], "Abscisses " + M(p) + " et " + M(q) + " ; " + M("f(" + q + ") = " + q * q) + " : " + M("(" + q + " \\,;\\, " + q * q + ")") + ".",
{ ctx: "point", guide: [GSet("Abscisses des intersections ?", [p, q], M(p) + " et " + M(q) + "."), GP("Point d'abscisse positive ?", [q, q * q], M("(" + q + " ; " + q * q + ")") + ".")], traps: [TP([p, p * p], "On demande le point d'abscisse positive."), TP([q, q], "L'ordonnée est f(" + q + ") = " + q * q + ".")] }); },
],
2: [
() => { const p = nz(-4, 3), q = p + R.int(1, 5), m = nz(-3, 3), c = R.int(-5, 5), B = m - (p + q), k = c - p * q;
return QSet("Détermine les abscisses des points d'intersection de " + M("f(x) = " + P2([1, B, c])) + " et " + M("g(x) = " + P2([m, k])) + ".", [p, q], M("f(x) = g(x) \\iff " + P2([1, -(p + q), p * q]) + " = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + ".",
{ ctx: "general", guide: [GX(M("f(x) - g(x)"), P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q])) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes."), TSet([p, q, 0], "Il n'y a que deux solutions.")] }); },
() => { const m = nz(-4, 4), c = R.int(-4, 4), D = R.int(0, 2), dl = D === 0 ? -pk([4, 8, 12]) : D === 1 ? 0 : pk([4, 8, 16, 20]), k = c - (m * m - dl) / 4 * 0; const kk = c + (dl - m * m) / 4 * -1;

const kv = c - (m * m - dl) / 4, n = dl > 0 ? 2 : dl === 0 ? 1 : 0; if (!Number.isInteger(kv)) return null; void k; void kk;
return QN("Combien de points d'intersection ont la parabole " + M("y = x^2" + (c ? sg(c) : "")) + " et la droite " + M("y = " + P2([m, kv])) + " ?", n, M("x^2 " + (-m < 0 ? "- " + m : "+ " + -m) + "x" + sg(c - kv) + " = 0") + ", " + M("\\Delta = " + dl) + " : " + (n === 2 ? M("2") + " points." : n === 1 ? M("1") + " point (droite tangente)." : M("0") + " point : aucun point commun.") ,
{ ctx: "delta", guide: [GS(M("\\Delta") + " de " + M("f(x) - g(x) = 0") + " ?", dl, M(dl) + "."), GS("Nombre de points ?", n, M(n) + ".")], traps: [TR(n === 2 ? 0 : 2, "Δ > 0 : 2 ; Δ = 0 : 1 ; Δ < 0 : 0.")] }); },
() => { const p = nz(-4, 2), q = p + R.int(1, 5), m = nz(-3, 3), c = R.int(-5, 5), B = m - (p + q), k = c - p * q, y = m * q + k;
return QP("Les graphes de " + M("f(x) = " + P2([1, B, c])) + " et " + M("g(x) = " + P2([m, k])) + " se coupent en deux points. Donne les coordonnées de celui le plus à droite. Réponds « x ; y ».", [q, y], "Abscisses " + M(p) + " et " + M(q) + " ; " + M("g(" + q + ") = " + y) + ".",
{ ctx: "point-droite", guide: [GSet("Abscisses ?", [p, q], M(p) + " et " + M(q) + "."), GS("Ordonnée (" + M("g(" + q + ")") + ") ?", y, M(y) + "."), GP("Point ?", [q, y], M("(" + q + " ; " + y + ")") + ".")], traps: [TP([p, m * p + k], "Le plus à droite = la plus grande abscisse."), TP([q, q * q + B * q + c + 1], "Calcule l'ordonnée avec f ou g (même valeur).")] }); },
],
3: [
() => { const b = 2 * nz(-4, 4), c = R.int(-3, 6), v = c - b * b / 4;
return QN("Pour quelle valeur de " + M("k") + " la droite " + M("y = k") + " est-elle tangente à la parabole " + M("f(x) = " + P2([1, b, c])) + " (un seul point commun) ?", v, "La droite horizontale tangente passe par le sommet : " + M("x_S = " + -b / 2) + ", " + M("k = f(" + -b / 2 + ") = " + v) + ".",
{ ctx: "tangente-h", guide: [GS("Abscisse du sommet ?", -b / 2, M(-b / 2) + "."), GS(M("k") + " ?", v, M(v) + ".")], traps: [TR(c, "Ça, c'est f(0) ; la tangente horizontale passe par le sommet."), TR(-b / 2, "On demande k, l'ordonnée du sommet.")] }); },
() => { const a = pk([2, 3, -2]), p = nz(-3, 2), q = p + R.int(1, 4), m = nz(-3, 3), k = R.int(-4, 4), D = [a, -a * (p + q), a * p * q], fc = padd(D, [m, k]);
return QSet("Détermine les abscisses des points d'intersection de " + M("f(x) = " + P2(fc)) + " et " + M("g(x) = " + P2([m, k])) + ".", [p, q], M("f(x) - g(x) = " + P2(D) + " = " + a + "(" + xm(p) + ")(" + xm(q) + ")") + " : " + M(p) + " et " + M(q) + ".",
{ ctx: "coef-a", guide: [GX(M("f(x) - g(x)"), P2(D), M(P2(D)) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes."), TSet([a * p, a * q], "Divise d'abord par " + a + ".")] }); },
() => { const p = nz(-4, 2), d = R.int(2, 6), q = p + d, m = nz(-2, 2), c = R.int(-3, 3), B = m - (p + q), k = c - p * q;
return QN("La parabole " + M("f(x) = " + P2([1, B, c])) + " et la droite " + M("g(x) = " + P2([m, k])) + " se coupent en deux points. Quelle est la distance horizontale entre ces deux points ?", d, "Abscisses " + M(p) + " et " + M(q) + " : distance " + M(q + " - " + par(p) + " = " + d) + ".",
{ ctx: "distance", guide: [GSet("Abscisses ?", [p, q], M(p) + " et " + M(q) + "."), GS("Distance ?", d, M(d) + ".")], traps: [TR(Math.abs(p + q), "Distance = différence des abscisses."), TR(q, "C'est l'écart entre les deux abscisses.")] }); },
],
};


const IP = {
1: [
() => { const p = R.int(-4, 2), q = p + R.int(1, 4), b2 = R.int(-3, 3), c2 = R.int(-4, 6), b1 = b2 - 2 * (p + q), c1 = c2 + 2 * p * q;
return QSet("Détermine les abscisses des points d'intersection des paraboles " + M("f(x) = " + P2([1, b1, c1])) + " et " + M("g(x) = " + P2([-1, b2, c2])) + ".", [p, q], M("f(x) = g(x) \\iff " + P2([2, -2 * (p + q), 2 * p * q]) + " = 0 \\iff 2(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + ".",
{ ctx: "opposees", guide: [GX(M("f(x) - g(x)"), P2([2, -2 * (p + q), 2 * p * q]), M(P2([2, -2 * (p + q), 2 * p * q])) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes."), TSet([2 * p, 2 * q], "Divise par 2.")] }); },
() => { const p = R.int(-4, 2), q = p + R.int(1, 4), b2 = R.int(-3, 3), c2 = R.int(-4, 6), b1 = b2 - (p + q), c1 = c2 + p * q;
return QSet("Détermine les abscisses des points d'intersection des paraboles " + M("f(x) = " + P2([2, b1, c1])) + " et " + M("g(x) = " + P2([1, b2, c2])) + ".", [p, q], M("f(x) = g(x) \\iff " + P2([1, -(p + q), p * q]) + " = 0") + " : " + M(p) + " et " + M(q) + ".",
{ ctx: "coef2", guide: [GX(M("f(x) - g(x)"), P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q])) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes.")] }); },
() => { const r = R.int(1, 4), a = R.int(1, 6), b = 2 * r * r - a;
return QSet("Pour quelles valeurs de " + M("x") + " les paraboles " + M("f(x) = x^2" + sg(-a)) + " et " + M("g(x) = -x^2" + sg(b)) + " se coupent-elles ?", [-r, r], M("x^2 - " + a + " = -x^2" + sg(b) + " \\iff 2x^2 = " + 2 * r * r + " \\iff x^2 = " + r * r) + " : " + M("x = -" + r) + " ou " + M("x = " + r) + ".",
{ ctx: "symetriques", guide: [GS(M("x^2") + " = ?", r * r, M(r * r) + "."), GSet("Solutions ?", [-r, r], M(-r) + " et " + M(r) + ".")], traps: [TSet([r], "x² = " + r * r + " a deux solutions."), TSet([-r * r, r * r], "On cherche x, pas x².")] }); },
],
2: [
() => { const m = nz(-5, 5), n = Math.abs(m) < 2 ? 0 : Math.abs(m) === 2 ? 1 : 2;
return QN("Combien de points d'intersection l'hyperbole " + M("y = \\frac{1}{x}") + " et la droite " + M("y = -x" + sg(m)) + " ont-elles ?", n, M("\\frac{1}{x} = -x" + sg(m) + " \\iff x^2 " + (m < 0 ? "+ " + -m : "- " + m) + "x + 1 = 0") + ", " + M("\\Delta = " + (m * m - 4)) + " : " + (n === 0 ? M("0") + " point : aucun." : n === 1 ? M("1") + " seul point (droite tangente)." : M("2") + " points."),
{ ctx: "hyperbole", guide: [GS(M("\\Delta") + " ?", m * m - 4, M(m * m - 4) + "."), GS("Nombre de points ?", n, M(n) + ".")], traps: [TR(n === 2 ? 0 : 2, "Signe de Δ : > 0 → 2, = 0 → 1, < 0 → 0.")] }); },
() => { const p = nz(-3, 3), b2 = R.int(-3, 3), c2 = R.int(-4, 4), d = nz(-3, 3), b1 = b2 + d, c1 = c2 - d * p;
return QN("Les paraboles " + M("f(x) = " + P2([1, b1, c1])) + " et " + M("g(x) = " + P2([1, b2, c2])) + " se coupent en un seul point. Quelle est son abscisse ?", p, "Les termes en " + M("x^2") + " s'annulent : " + M(P2([d, -d * p]) + " = 0 \\iff x = " + p) + ".",
{ ctx: "meme-a", guide: [GX(M("f(x) - g(x)") + " (de degré 1)", P2([d, -d * p]), M(P2([d, -d * p])) + "."), GS(M("x") + " ?", p, M(p) + ".")], traps: [TR(-p, "Résous " + P2([d, -d * p]) + " = 0 : attention au signe."), TR(d * p, "Divise par " + d + ".")] }); },
() => { let p, q; do { p = nz(-5, 5); q = nz(-5, 5); } while (p === q || p + q === 0); const k = p * q, m = -(p + q);
return QSet("Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = \\frac{" + -k + "}{x}") + " et " + M("g(x) = " + P2([1, m])) + " se coupent-ils ?", [p, q], M("\\frac{" + -k + "}{x} = " + P2([1, m]) + " \\iff " + P2([1, m, k]) + " = 0") + " : " + M(p) + " et " + M(q) + ".",
{ ctx: "hyperbole-droite", guide: [GX("Multiplie par " + M("x") + " et ramène à « … = 0 »", P2([1, m, k]), M(P2([1, m, k]) + " = 0") + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes.")] }); },
],
3: [
() => { const a1 = pk([2, 3]), a2 = 1, p = nz(-3, 3), q = p + R.int(1, 4), b2 = R.int(-3, 3), c2 = R.int(-3, 3), D = [a1 - a2, -(a1 - a2) * (p + q), (a1 - a2) * p * q], f1 = padd(D, [a2, b2, c2]);
return QP("Les paraboles " + M("f(x) = " + P2(f1)) + " et " + M("g(x) = " + P2([a2, b2, c2])) + " se coupent en deux points. Donne les coordonnées de celui le plus à gauche. Réponds « x ; y ».", [p, quad([a2, b2, c2])(p)], M("f(x) - g(x) = " + P2(D)) + " : " + M(p) + " et " + M(q) + " ; " + M("g(" + p + ") = " + quad([a2, b2, c2])(p)) + ".",
{ ctx: "point-paraboles", guide: [GSet("Abscisses ?", [p, q], M(p) + " et " + M(q) + "."), GP("Point le plus à gauche ?", [p, quad([a2, b2, c2])(p)], M("(" + p + " ; " + quad([a2, b2, c2])(p) + ")") + ".")], traps: [TP([q, quad([a2, b2, c2])(q)], "Le plus à gauche = la plus petite abscisse.")] }); },
() => { const b = nz(-4, 4), c = R.int(-3, 3), dl = pk([-8, -4, 0, 4, 8, 16]), cc = (b * b - dl) / 8; if (!Number.isInteger(cc)) return null; const n = dl > 0 ? 2 : dl === 0 ? 1 : 0;

const cc2 = (dl - b * b) / 8; if (!Number.isInteger(cc2)) return null;
return QN("Combien de points d'intersection ont les paraboles " + M("y = x^2" + (c ? sg(c) : "")) + " et " + M("y = " + P2([-1, b, c + cc2])) + " ?", n, M("2x^2 " + (b > 0 ? "- " + b : "+ " + -b) + "x" + sg(-cc2) + " = 0") + ", " + M("\\Delta = " + dl) + " : " + (n === 2 ? "deux points." : n === 1 ? "un point." : "aucun point."),
{ ctx: "delta-paraboles", guide: [GX("Équation " + M("f(x) - g(x) = 0"), P2([2, -b, -cc2]), M(P2([2, -b, -cc2]) + " = 0") + "."), GS(M("\\Delta") + " ?", dl, M(dl) + "."), GS("Nombre de points ?", n, M(n) + ".")], traps: [TR(n === 2 ? 0 : 2, "Signe de Δ.")] }); },
() => { const h = nz(-3, 3), k = R.int(-3, 3), d = R.int(1, 3);
return QSet("Les paraboles " + M("f(x) = " + P2([1, -2 * h, h * h + k])) + " et " + M("g(x) = " + P2([-1, 2 * h, -h * h + k + 2 * d * d])) + " sont symétriques par rapport à une droite horizontale. Résous " + M("f(x) = g(x)") + ".", [h - d, h + d], M("2(" + xm(h) + ")^2 = " + 2 * d * d + " \\iff (" + xm(h) + ")^2 = " + d * d) + " : " + M(h - d) + " et " + M(h + d) + ".",
{ ctx: "canon-symetrie", guide: [GS(M("(" + xm(h) + ")^2") + " = ?", d * d, M(d * d) + "."), GSet("Solutions ?", [h - d, h + d], M(h - d) + " et " + M(h + d) + ".")], traps: [TSet([-d, d], "Les solutions sont centrées en " + h + ", pas en 0.")] }); },
],
};


const opLabel = (op) => OPT[op];
const IQ = {
1: [
() => { const op = pk(["<", "<=", ">", ">="]), p = nz(-6, 4), q = p + R.int(1, 7), f = (x) => (x - p) * (x - q), ivs = signSet(f, [p, q], [], op);
return QS("Résous " + M("(" + xm(p) + ")(" + xm(q) + ") " + opLabel(op) + " 0") + ".", ivs, "Parabole tournée vers le haut, zéros " + M(p) + " et " + M(q) + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "produit", guide: [GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(signSet(f, [p, q], [], opp[op]), "a > 0 : négatif entre les zéros, positif à l'extérieur."), TS(signSet(f, [p, q], [], op.length === 2 ? op[0] : op + "="), op.length === 2 ? "≤ ou ≥ : les zéros sont compris." : "Inégalité stricte : zéros exclus.")] }); },
() => { const op = pk(["<", "<=", ">", ">="]), k = R.int(1, 6), f = (x) => x * x - k * k, ivs = signSet(f, [-k, k], [], op);
return QS("Résous " + M("x^2 - " + k * k + " " + opLabel(op) + " 0") + ".", ivs, M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "diff-carres", guide: [GSet("Zéros ?", [-k, k], M(-k) + " et " + M(k) + "."), GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(signSet(f, [-k, k], [], opp[op]), "x² − " + k * k + " est négatif entre −" + k + " et " + k + "."), TS(op[0] === "<" ? [[-Infinity, false, k, op === "<="]] : [[k, op === ">=", Infinity, false]], "N'oublie pas la solution négative : x² = " + k * k + " ⇔ x = ±" + k + ".")] }); },
() => { const op = pk(["<", "<=", ">", ">="]), k = R.int(1, 6), f = (x) => x * x - k * k, ivs = signSet(f, [-k, k], [], op);
return QS("Résous " + M("x^2 " + opLabel(op) + " " + k * k) + ".", ivs, M("x^2 " + opLabel(op) + " " + k * k + " \\iff x^2 - " + k * k + " " + opLabel(op) + " 0") + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "carre-borne", guide: [GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(op[0] === "<" ? [[-Infinity, false, k, op === "<="]] : [[k, op === ">=", Infinity, false]], "x² ≤ 9 ne donne pas x ≤ 3 : (−4)² = 16 > 9. Pense aux nombres négatifs.")] }); },
],
2: [
() => { const op = pk(["<", "<=", ">", ">="]), p = nz(-6, 4), q = p + R.int(1, 7), a = pk([-1, 2, -2, -1]), f = (x) => a * (x - p) * (x - q), ivs = signSet(f, [p, q], [], op);
return QS("Résous " + M(P2([a, -a * (p + q), a * p * q]) + " " + opLabel(op) + " 0") + ".", ivs, "Zéros " + M(p) + " et " + M(q) + ". " + M("a = " + a) + (a > 0 ? " > 0" : " < 0") + " : le trinôme est " + (a > 0 ? "positif" : "négatif") + " à l'extérieur des zéros : " + M("S = " + IT(ivs)) + ".",
{ ctx: "coef-a", guide: [GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(signSet((x) => -f(x), [p, q], [], op), "a = " + a + (a < 0 ? " < 0 : la parabole est tournée vers le bas." : " > 0."))] }); },
() => { const op = pk(["<", "<=", ">", ">="]), b = R.int(-3, 3), c = R.int(Math.ceil((b * b) / 4) + 1, 9), f = (x) => x * x + b * x + c, ivs = signSet(f, [], [], op);
return QS("Résous " + M(P2([1, b, c]) + " " + opLabel(op) + " 0") + ".", ivs, M("\\Delta = " + (b * b - 4 * c)) + " < 0 et " + M("a > 0") + " : le trinôme est toujours positif. " + (ivs.length ? M("S = \\mathbb{R}") : "Aucune solution") + ".",
{ ctx: "delta-negatif", guide: [GS(M("\\Delta") + " ?", b * b - 4 * c, M(b * b - 4 * c) + " < 0 : pas de zéro."), GSS("Solution ?", ivs, ivs.length ? "Tous les réels." : "Aucune.")], traps: [TS(signSet(f, [], [], opp[op]), "a > 0 et Δ < 0 : le trinôme est toujours strictement positif.")] }); },
() => { const p = nz(-5, 5), gt = R.rand() < 0.5, f = (x) => (x - p) ** 2, ivs = gt ? [[-Infinity, false, p, false], [p, false, Infinity, false]] : [];
return QS("Résous " + M(P2([1, -2 * p, p * p]) + (gt ? " > " : " < ") + "0") + ".", ivs, M(P2([1, -2 * p, p * p]) + " = (" + xm(p) + ")^2") + " : un carré est " + (gt ? "strictement positif sauf en " + M(p) + " : " + M("S = \\mathbb{R} \\setminus \\{" + p + "\\}") : "jamais négatif : aucune solution") + ".",
{ ctx: "carre-parfait", guide: [GS("Zéro double ?", p, M(p) + "."), GSS("Solution ?", ivs, gt ? M("\\mathbb{R} \\setminus \\{" + p + "\\}") : "Aucune.")], traps: [TS(gt ? [[-Infinity, false, Infinity, false]] : [[p, true, p, true]], gt ? "En x = " + p + ", le carré vaut 0 : pas > 0." : "Un carré n'est jamais strictement négatif.")] }); },
],
3: [
() => { const op = pk(["<", "<=", ">", ">="]), p = nz(-4, 2), q = p + pk([1, 2, 3, 4, 5]), a = pk([-2, 2, -1, 1]), m = nz(-3, 3), k = R.int(-4, 4), D = pmul([1, -p], [1, -q]).map((v) => v * a), fc = padd(D, [m, k]), f = (x) => a * (x - p) * (x - q), ivs = signSet(f, [p, q], [], op);
return QS("Soit " + M("f(x) = " + P2(fc)) + " et " + M("g(x) = " + P2([m, k])) + ". Résous " + M("f(x) " + opLabel(op) + " g(x)") + ".", ivs, M("f(x) - g(x) = " + P2(D) + " = " + co(a) + "(" + xm(p) + ")(" + xm(q) + ")") + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "f-g", guide: [GX(M("f(x) - g(x)"), P2(D), M(P2(D)) + "."), GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(signSet((x) => -f(x), [p, q], [], op), "Regarde le signe de a = " + a + ".")] }); },
() => { const p = nz(-5, 3), q = p + R.int(3, 8), lg = R.rand() < 0.5, n = q - p - 1 + (lg ? 2 : 0);
return QN("Combien de nombres entiers vérifient " + M("(" + xm(p) + ")(" + xm(q) + ") " + (lg ? "\\le" : "<") + " 0") + " ?", n, "Solution " + M((lg ? "[" : "]") + p + " \\,;\\, " + q + (lg ? "]" : "[")) + " : " + M(n) + " entiers.",
{ ctx: "compte-entiers", guide: [GSS("Solution ?", [[p, lg, q, lg]], M((lg ? "[" : "]") + p + " \\,;\\, " + q + (lg ? "]" : "[")) + "."), GS("Nombre d'entiers ?", n, M(n) + ".")], traps: [TR(lg ? n - 2 : n + 2, lg ? "≤ : les zéros sont compris." : "< : les zéros sont exclus."), TR(q - p, "Compte les entiers un par un.")] }); },
() => { const r1 = R.int(2, 5), r2 = r1 + R.int(2, 6), s = r1 + r2, A = r1 * r2;
return QS("Un rectangle a un périmètre de " + M(2 * s) + " cm. On note " + M("x") + " sa longueur (en cm). Pour quelles valeurs de " + M("x") + " son aire est-elle d'au moins " + M(A) + " cm² ?", [[r1, true, r2, true]], "Largeur " + M(s + " - x") + " ; aire " + M("x(" + s + " - x) \\ge " + A + " \\iff x^2 - " + s + "x + " + A + " \\le 0 \\iff (x - " + r1 + ")(x - " + r2 + ") \\le 0") + " : " + M("[" + r1 + " \\,;\\, " + r2 + "]") + ".",
{ ctx: "rectangle", guide: [GX("Aire en fonction de " + M("x"), "x*(" + s + "-x)", M("x(" + s + " - x)") + "."), GSet("Zéros de " + M("x^2 - " + s + "x + " + A) + " ?", [r1, r2], M(r1) + " et " + M(r2) + "."), GSS("Solution ?", [[r1, true, r2, true]], M("[" + r1 + " \\,;\\, " + r2 + "]") + ".")], traps: [TS([[-Infinity, false, r1, true], [r2, true, Infinity, false]], "L'aire est maximale au milieu : elle dépasse " + A + " ENTRE les zéros."), TS([[r1, false, r2, false]], "« Au moins » : ≥, les bornes sont comprises.")] }); },
],
};


const ANF = " Donne l'ensemble des solutions (intervalles).";
const linE = (a, b) => (a === 0 ? fT(b) : co(a) + "x" + (b ? sg(b) : ""));

const fracTraps = (f, zeros, poles, op) => [TS(signSet(f, zeros.concat(poles), [], op), "La valeur interdite (dénominateur nul) est toujours exclue : crochet ouvert."), TS(signSet(f, zeros, poles, opp[op]), "Relis le tableau des signes : tu as pris le signe contraire.")];
const fracGuide = (zeros, poles, ivs, extra) => (extra || []).concat([GSet("Zéro(s) du numérateur ?", zeros, zeros.map(fT).join(" et ") + "."), GSet("Valeur(s) interdite(s) (dénominateur nul) ?", poles, poles.map(fT).join(" et ") + " : exclue(s) de toute façon."), GSS("Tableau des signes. Ensemble des solutions ?", ivs, M("S = " + IT(ivs)) + ".")]);
const IFQ = {
1: [
() => { const a = nz(-5, 5), b = nz(-5, 5), op = pk(["<", "<=", ">", ">="]); if (a === b) return null; const f = (x) => (x - a) / (x - b), ivs = signSet(f, [a], [b], op);
return QS("Résous " + M("\\frac{" + xm(a) + "}{" + xm(b) + "} " + OPT[op] + " 0") + "." + ANF, ivs, "Numérateur nul en " + M(a) + ", dénominateur nul en " + M(b) + " (valeur interdite, exclue). Tableau des signes : " + M("S = " + IT(ivs)) + ".",
{ ctx: "simple", guide: fracGuide([a], [b], ivs), traps: fracTraps(f, [a], [b], op) }); },
() => { const k = nz(-6, 6), b = nz(-5, 5), op = pk(["<", "<=", ">", ">="]), f = (x) => k / (x - b), ivs = signSet(f, [], [b], op);
return QS("Résous " + M("\\frac{" + k + "}{" + xm(b) + "} " + OPT[op] + " 0") + "." + ANF, ivs, "Le numérateur " + M(k) + " est " + (k > 0 ? "positif" : "négatif") + " et jamais nul : le quotient a le signe " + (k > 0 ? "du" : "contraire du") + " dénominateur, qui change en " + M(b) + " (exclu). " + M("S = " + IT(ivs)) + ".",
{ ctx: "numerateur-constant", guide: [GS("Valeur interdite ?", b, M(b) + "."), GSS("Le numérateur " + M(k) + " ne change jamais de signe. Ensemble des solutions ?", ivs, M("S = " + IT(ivs)) + ".")],
traps: [TS(signSet(f, [b], [], op.length === 2 ? op : op + "="), "La valeur interdite " + b + " est exclue."), TS(signSet(f, [], [b], opp[op]), k < 0 ? "Le numérateur est négatif : le quotient a le signe contraire du dénominateur." : "Relis le signe du dénominateur de part et d'autre de " + b + ".")] }); },
() => { const z = nz(-4, 4), p = nz(-4, 4), k1 = pk([-1, 1]) * R.int(1, 3), k2 = pk([-1, 1]) * R.int(1, 3), op = pk(["<", "<=", ">", ">="]); if (z === p || (k1 > 0 && k2 > 0)) return null;
const f = (x) => (k1 * (x - z)) / (k2 * (x - p)), ivs = signSet(f, [z], [p], op);
return QS("Résous " + M("\\frac{" + linE(k1, -k1 * z) + "}{" + linE(k2, -k2 * p) + "} " + OPT[op] + " 0") + "." + ANF, ivs, "Numérateur nul en " + M(z) + ", dénominateur nul en " + M(p) + " (exclu). Attention : un coefficient de " + M("x") + " est négatif, ce qui inverse le signe de ce facteur. " + M("S = " + IT(ivs)) + ".",
{ ctx: "coef-negatif", guide: fracGuide([z], [p], ivs), traps: [TS(signSet((x) => (x - z) / (x - p), [z], [p], op), "Un coefficient de x négatif inverse le signe de sa ligne dans le tableau."), ...fracTraps(f, [z], [p], op)] }); },
],
2: [
() => { const b = nz(-4, 4), pp = pk([2, 3, -1]), k = pk([1, 2, -1].filter((v) => v !== pp)), z = nz(-5, 5); if (z === b) return null;

const A = pp - k, q = -A * z - k * b, op = pk(["<", "<=", ">", ">="]), f = (x) => (A * (x - z)) / (x - b), ivs = signSet(f, [z], [b], op);
const wrongLin = signSet((x) => A * (x - z), [z], [], op);
return QS("Résous " + M("\\frac{" + linE(pp, q) + "}{" + xm(b) + "} " + OPT[op] + " " + k) + "." + ANF, ivs, "On ne multiplie pas par " + M(xm(b)) + " (signe inconnu) : on soustrait " + M(k) + " et on met au même dénominateur, " + M("\\frac{" + linE(A, -A * z) + "}{" + xm(b) + "} " + OPT[op] + " 0") + ". Tableau des signes : " + M("S = " + IT(ivs)) + ".",
{ ctx: "comparer-k", guide: [GX("On soustrait " + M(k) + " : " + M("\\frac{" + linE(pp, q) + "}{" + xm(b) + "} - " + par(k) + " = \\frac{?}{" + xm(b) + "}") + ". Numérateur ?", linE(A, -A * z).replace(/\s/g, ""), M(linE(pp, q) + " - " + par(k) + "(" + xm(b) + ") = " + linE(A, -A * z)) + "."), ...fracGuide([z], [b], ivs)],
traps: [TS(wrongLin, "On ne peut pas multiplier par x − " + b + " sans connaître son signe : la valeur interdite disparaîtrait."), ...fracTraps(f, [z], [b], op)] }); },
() => { const a = nz(-5, 4), c = a + R.int(1, 5), b = nz(-5, 5), op = pk(["<", "<=", ">", ">="]); if (b === a || b === c) return null; const f = (x) => ((x - a) * (x - c)) / (x - b), ivs = signSet(f, [a, c], [b], op);
return QS("Résous " + M("\\frac{(" + xm(a) + ")(" + xm(c) + ")}{" + xm(b) + "} " + OPT[op] + " 0") + "." + ANF, ivs, "Zéros du numérateur : " + M(a) + " et " + M(c) + " ; valeur interdite : " + M(b) + ". Tableau des signes à trois lignes : " + M("S = " + IT(ivs)) + ".",
{ ctx: "trois-facteurs", guide: fracGuide([a, c], [b], ivs), traps: fracTraps(f, [a, c], [b], op) }); },
() => { const m = R.int(1, 5), b = nz(-6, 6), op = pk(["<", "<=", ">", ">="]); if (Math.abs(b) === m) return null; const f = (x) => (x * x - m * m) / (x - b), ivs = signSet(f, [-m, m], [b], op);
return QS("Résous " + M("\\frac{x^2 - " + m * m + "}{" + xm(b) + "} " + OPT[op] + " 0") + "." + ANF, ivs, M("x^2 - " + m * m + " = (x - " + m + ")(x + " + m + ")") + " : zéros " + M(-m) + " et " + M(m) + ", valeur interdite " + M(b) + ". " + M("S = " + IT(ivs)) + ".",
{ ctx: "diff-carres", guide: fracGuide([-m, m], [b], ivs, [GSet("On factorise " + M("x^2 - " + m * m) + ". Ses zéros ?", [-m, m], M("\\pm " + m) + ".")]).filter((g, i) => i !== 1), traps: [TS(signSet(f, [m], [b], op), "x² − " + m * m + " s'annule aussi en −" + m + "."), ...fracTraps(f, [-m, m], [b], op)] }); },
],
3: [
() => { const b = nz(-4, 4), c = nz(-4, 4), op = pk(["<", "<=", ">", ">="]); if (b === c) return null; const f = (x) => (b - c) / ((x - b) * (x - c)), ivs = signSet(f, [], [b, c], op);
return QS("Résous " + M("\\frac{1}{" + xm(b) + "} " + OPT[op] + " \\frac{1}{" + xm(c) + "}") + "." + ANF, ivs, "On ramène à 0 : " + M("\\frac{1}{" + xm(b) + "} - \\frac{1}{" + xm(c) + "} = \\frac{" + (b - c) + "}{(" + xm(b) + ")(" + xm(c) + ")}") + ". Le numérateur " + M(b - c) + " ne change pas de signe : tout dépend du dénominateur. " + M("S = " + IT(ivs)) + ".",
{ ctx: "deux-fractions", guide: [GS("On soustrait et on met au même dénominateur " + M("(" + xm(b) + ")(" + xm(c) + ")") + ". Numérateur (un nombre) ?", b - c, M("(" + xm(c) + ") - (" + xm(b) + ") = " + (b - c)) + "."), GSet("Valeurs interdites ?", [b, c], M(b) + " et " + M(c) + "."), GSS("Ensemble des solutions ?", ivs, M("S = " + IT(ivs)) + ".")],
traps: [TS(signSet((x) => (x - c) - (x - b) > 0 ? 1 : -1, [], [], op), "On ne « croise » pas les dénominateurs sans connaître leur signe."), TS(signSet(f, [], [b, c], opp[op]), "Relis le signe : numérateur " + (b - c) + ".")] }); },
() => { const m = R.int(1, 4), op = pk(["<", "<=", ">", ">="]), f = (x) => (x * x - m * m) / x, ivs = signSet(f, [-m, m], [0], op);
return QS("Résous " + M("x " + OPT[op] + " \\frac{" + m * m + "}{x}") + "." + ANF, ivs, "On ne multiplie pas par " + M("x") + " (signe inconnu) : " + M("x - \\frac{" + m * m + "}{x} = \\frac{x^2 - " + m * m + "}{x}") + ", zéros " + M("\\pm " + m) + ", valeur interdite " + M(0) + ". " + M("S = " + IT(ivs)) + ".",
{ ctx: "x-et-1sur-x", guide: [GX("On ramène à 0 : " + M("x - \\frac{" + m * m + "}{x} = \\frac{?}{x}") + ". Numérateur ?", "x^2-" + m * m, M("x^2 - " + m * m) + "."), ...fracGuide([-m, m], [0], ivs)],
traps: [TS(signSet((x) => x * x - m * m, [-m, m], [], op), "Multiplier par x change le sens quand x < 0 : on perd des solutions (ou on en ajoute)."), ...fracTraps(f, [-m, m], [0], op)] }); },
() => { const F = pk([120, 150, 200, 240, 300]), v = pk([2, 3, 4, 5]), s = v + pk([1, 2, 3]), t = F / (s - v), n = Number.isInteger(t) ? t : Math.ceil(t), c = pk([["t-shirts imprimés", "la machine d'impression", "par t-shirt"], ["gâteaux", "le four", "par gâteau"], ["badges", "la presse", "par badge"]]);
return QN("Pour fabriquer des " + c[0] + ", une association loue " + c[1] + " " + M(F) + " CHF, puis chaque pièce coûte " + M(v) + " CHF de matériel. Le coût moyen par pièce est " + M("\\frac{" + F + " + " + v + "n}{n}") + ". À partir de combien de pièces ce coût moyen est-il d'au plus " + M(s) + " CHF ?", n,
M("\\frac{" + F + " + " + v + "n}{n} \\le " + s) + " ; comme " + M("n > 0") + ", on peut multiplier par " + M("n") + " sans changer le sens : " + M(F + " + " + v + "n \\le " + s + "n") + ", " + M((s - v) + "n \\ge " + F) + ", " + M("n \\ge " + (Number.isInteger(t) ? t : String(+t.toFixed(2)).replace(".", "{,}"))) + " : à partir de " + M(n) + " pièces.",
{ ctx: "cout-moyen", guide: [GS("Ici " + M("n > 0") + " : on multiplie par " + M("n") + ", on regroupe. " + M((s - v) + "n \\ge") + " ?", F, M(F) + "."), GS("Plus petit nombre entier " + M("n") + " ?", n, M(n) + ".")],
traps: [TR(Math.floor(t) === t ? t - 1 : Math.floor(t), "Avec moins de pièces, les frais fixes pèsent trop : arrondis vers le haut."), TR(F / s, "Il faut retirer le coût du matériel : " + (s - v) + "n ≥ " + F + ".")] }); },
],
};

const PROBS = {
ineqfrac: [() => P("On étudie le quotient q(x) = (x − 2)/(x + 3).", [["a) Valeur interdite", -3], ["b) Zéro de q", 2], ["c) Nombre d'entiers x de −10 à 10 tels que q(x) < 0", 4]], ["Le dénominateur s'annule en −3.", "q(x) < 0 entre −3 et 2 (exclus)."], "a) −3 ; b) 2 ; c) " + M("S = \\,]-3 \\,;\\, 2[") + " : les entiers −2, −1, 0, 1, soit 4.")],
f2expr: [() => P("Une parabole a pour sommet S(1 ; −4) et passe par (3 ; 0).", [["a) Coefficient a", 1], ["b) f(0)", -3], ["c) L'autre zéro", -1]], ["f(x) = a(x − 1)² − 4.", "Les zéros sont symétriques par rapport à x = 1."], "a) " + M("0 = 4a - 4") + ", a = 1 ; b) " + M("f(0) = 1 - 4 = -3") + " ; c) −1.")],
f2trois: [() => P("Une parabole passe par (0 ; 3), (1 ; 0) et (−1 ; 8).", [["a) c", 3], ["b) a", 1], ["c) b", -4]], ["c = f(0).", "a + b = −3 et a − b = 5."], "a) 3 ; b) " + M("2a = 2") + " ; c) " + M("b = -4") + " : " + M("f(x) = x^2 - 4x + 3") + ".")],
inter: [() => P("f(x) = x² − 2x − 1 et g(x) = x + 3.", [["a) Plus petite abscisse d'intersection", -1], ["b) Plus grande abscisse d'intersection", 4], ["c) Ordonnée du point le plus à droite", 7]], ["x² − 3x − 4 = 0.", "(x − 4)(x + 1) = 0."], "a) −1 ; b) 4 ; c) " + M("g(4) = 7") + ".")],
interpar: [() => P("f(x) = x² − 4 et g(x) = −x² + 2x.", [["a) Plus petite abscisse d'intersection", -1], ["b) Plus grande abscisse d'intersection", 2], ["c) Ordonnée du point d'abscisse 2", 0]], ["2x² − 2x − 4 = 0.", "x² − x − 2 = (x − 2)(x + 1)."], "a) −1 ; b) 2 ; c) " + M("f(2) = 0") + ".")],
ineq2: [() => P("On résout x² − 2x − 8 ≤ 0.", [["a) Plus petit zéro", -2], ["b) Plus grand zéro", 4], ["c) Nombre d'entiers solutions", 7]], ["(x − 4)(x + 2).", "Solution [−2 ; 4]."], "a) −2 ; b) 4 ; c) de −2 à 4 : 7 entiers.")],
};


IQ[2].push(() => { const op = pk(["<", "<=", ">", ">="]), k = R.int(2, 9), f = (x) => x * x - k * k, ivs = signSet(f, [-k, k], [], op), w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]),
faux = op[0] === "<" ? [[-Infinity, false, k, op === "<="]] : [[k, op === ">=", Infinity, false]];
return QS(w + " résout " + M("x^2 " + opLabel(op) + " " + k * k) + " : « je prends la racine : " + M("x " + opLabel(op) + " " + k) + " ». Trouve l'erreur, puis donne l'ensemble des solutions.", ivs,
"Erreur : " + w + " oublie les nombres négatifs ; par exemple " + M("(-" + (k + 1) + ")^2 = " + (k + 1) * (k + 1)) + (op[0] === "<" ? " ne vérifie pas l'inéquation, alors que " + M("-" + (k + 1) + " " + opLabel(op) + " " + k) + "." : " vérifie l'inéquation.") + " " + M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + ", zéros " + M(-k) + " et " + M(k) + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "erreur", guide: [GSet("Zéros de " + M("x^2 - " + k * k) + " ?", [-k, k], M(-k) + " et " + M(k) + "."), GSS("Solution ? (parabole tournée vers le haut)", ivs, M(IT(ivs)) + ".")],
traps: [TS(faux, "C'est la réponse de " + w + " : " + M("\\sqrt{x^2} = |x|") + ", il y a aussi des solutions négatives" + (op[0] === "<" ? " et une borne à gauche." : "."))] }); });


const DD = (grille) => { for (let t = 0; t < 60; t++) { const x0 = R.int(-4, 4), y0 = R.int(grille ? -4 : -6, grille ? 4 : 6), m1 = grille ? pk([-2, -1, 1, 2]) : nz(-4, 4), m2 = grille ? pk([-2, -1, 1, 2]) : nz(-4, 4), h1 = y0 - m1 * x0, h2 = y0 - m2 * x0;
if (m1 === m2 || x0 === 0 || Math.abs(x0) === Math.abs(y0) || !h1 || !h2 || h1 === h2 || (grille && (Math.abs(h1) > 6 || Math.abs(h2) > 6))) continue; return { x0, y0, m1, m2, h1, h2 }; } return null; };
const verif = (m, h, x0, y0) => M(m + " \\cdot " + par(x0) + sg(h) + " = " + y0);
IN[1].push(() => { const d = DD(false); if (!d) return null; const { x0, y0, m1, m2, h1, h2 } = d;
return QP("Les droites " + M("d : y = " + P2([m1, h1])) + " et " + M("e : y = " + P2([m2, h2])) + " se coupent en un point. Calcule ses coordonnées. Réponds « x ; y ».", [x0, y0],
"On égalise : " + M(P2([m1, h1]) + " = " + P2([m2, h2]) + " \\iff " + P2([m1 - m2, 0]) + " = " + (h2 - h1) + " \\iff x = " + x0) + ", puis " + M("y = " + y0) + " (" + verif(m1, h1, x0, y0) + ") : le point " + M("(" + x0 + " \\,;\\, " + y0 + ")") + ".",
{ ctx: "deux-droites", guide: [GS("On égalise les deux expressions de " + M("y") + " : " + M(P2([m1, h1]) + " = " + P2([m2, h2])) + ". " + M("x") + " = ?", x0, M(P2([m1 - m2, 0]) + " = " + (h2 - h1)) + ", donc " + M("x = " + x0) + "."), GS(M("y") + " = ? (remplace " + M("x") + " dans " + M("d") + ")", y0, verif(m1, h1, x0, y0) + "."), GP("Point d'intersection ?", [x0, y0], M("(" + x0 + " ; " + y0 + ")") + ".")],
traps: [TP([y0, x0], "On donne d'abord l'abscisse x, puis l'ordonnée y."), TP([-x0, -m1 * x0 + h1], "En regroupant les x, attention au signe : " + M(P2([m1 - m2, 0]) + " = " + (h2 - h1)) + ".")] }); });
IN[1].push(() => { const d = DD(true); if (!d) return null; const { x0, y0, m1, m2, h1, h2 } = d;
return QP("On a tracé les droites " + M("d : y = " + P2([m1, h1])) + " et " + M("e : y = " + P2([m2, h2])) + ". Lis les coordonnées de leur point d'intersection sur le graphique, puis vérifie-les dans les deux équations. Réponds « x ; y ».", [x0, y0],
"Les droites se croisent sur le nœud " + M("(" + x0 + " \\,;\\, " + y0 + ")") + " du quadrillage. Vérification : " + verif(m1, h1, x0, y0) + " et " + verif(m2, h2, x0, y0) + ".",
{ ctx: "deux-droites-graphe", fig: PL([{ f: (x) => m1 * x + h1 }, { f: (x) => m2 * x + h2 }]), guide: [GS("Abscisse du point où les deux droites se croisent ?", x0, M(x0) + "."), GS("Contrôle avec " + M("d") + " : pour " + M("x = " + x0) + ", " + M("y") + " = ?", y0, verif(m1, h1, x0, y0) + " : la lecture est juste."), GP("Point d'intersection ?", [x0, y0], M("(" + x0 + " ; " + y0 + ")") + ".")],
traps: [TP([y0, x0], "On donne d'abord l'abscisse x (horizontale), puis l'ordonnée y."), TP([0, h1], "Ça, c'est l'ordonnée à l'origine de d ; on cherche le point commun aux deux droites.")] }); });
const ALL = { f2expr: FE, f2trois: T3, inter: IN, interpar: IP, ineq2: IQ, ineqfrac: IFQ };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
f2expr: "Zéros connus : f(x) = a(x − x₁)(x − x₂). Sommet connu : f(x) = a(x − h)² + k. Un point de plus donne a.",
f2trois: "f(x) = ax² + bx + c ; chaque point donne une équation. Le point d'abscisse 0 donne c ; f(1) et f(−1) donnent a + b et a − b.",
inter: "Résous f(x) = g(x) : ramène tout d'un côté (… = 0). Les solutions sont les abscisses ; l'ordonnée se calcule avec f ou g.",
interpar: "Égale les deux expressions et ramène à « … = 0 ». Si les x² s'annulent, l'équation est du 1er degré. Δ donne le nombre de points.",
ineq2: "Cherche les zéros, puis le signe : a > 0 → négatif entre les zéros, positif à l'extérieur (l'inverse si a < 0). ≤, ≥ : zéros compris.",
ineqfrac: "Ramène tout à « … ≷ 0 » sans multiplier par le dénominateur. Zéros du numérateur, valeurs interdites (toujours exclues), puis tableau des signes.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
f2expr: ["Zéros et ordonnée, sommet et a", "Sommet et point, zéros et point, lecture", "Trois points, extremum, axe de symétrie"],
f2trois: ["Points d'abscisses 0, 1, −1", "Points 0, 1, 2 ; balle", "Sans abscisse 0, différences, sommet"],
inter: ["Deux droites, x² et une droite, point", "Cas général, Δ, coordonnées", "Tangente, coefficient a, distance"],
interpar: ["Deux paraboles", "Hyperbole, même a", "Point, Δ, symétrie"],
ineq2: ["Produit, différence de carrés, x² ≤ k", "Coefficient a, Δ < 0, carré parfait", "f(x) ≤ g(x), entiers, rectangle"],
ineqfrac: ["Quotient simple, numérateur constant, coefficients négatifs", "Comparer à un nombre, trois facteurs, différence de carrés", "Deux fractions, x et 1/x, coût moyen"],
});
})();




(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const gcd2 = (a, b) => (b ? gcd2(b, a % b) : Math.abs(a));
const r6 = (v) => +(+v).toFixed(6);
const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
const N = (v) => String(r6(v)).replace(".", "{,}");

const rq = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd2(n, d) || 1; return [n / g, d / g]; };
const qa = (x, y) => rq(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const qs = (x, y) => qa(x, [-y[0], y[1]]);
const qm = (x, y) => rq(x[0] * y[0], x[1] * y[1]);
const qd = (x, y) => rq(x[0] * y[1], x[1] * y[0]);
const qv = (x) => x[0] / x[1];
const qT = (x) => frac(x[0], x[1]);
const fT = (n, d) => (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}";
const fP = (n, d) => (n < 0 ? "\\left(-\\frac{" + -n + "}{" + d + "}\\right)" : "\\frac{" + n + "}{" + d + "}");
const irr = () => { let n, d; do { d = R.int(2, 9); n = R.int(1, 2 * d); } while (gcd2(n, d) !== 1 || n === d); return [n, d]; };

const irrS = () => { let n, d; do { d = R.int(2, 6); n = R.int(1, d + 2); } while (gcd2(n, d) !== 1 || n === d); return [n, d]; };
const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.radical ? { radical: true } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const TR = TRAP;
const P = (q, parts, hints, sol) => ({ q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const FA = " (fraction acceptée)";


const RE = {
1: [
() => { let a, b; do { a = nz(-12, 12); b = nz(-12, 12); } while (a > 0 && b > 0); const A = Math.abs(a), B = Math.abs(b), same = a * b > 0;
return Qv("Calcule : " + M(par(a) + " + " + par(b)), a + b, M(par(a) + " + " + par(b) + " = " + (a + b)) + ".",
{ ctx: "addition", guide: [same ? GS("Même signe : on additionne les distances à zéro. " + M(A + " + " + B) + " = ?", A + B, M(A + B) + ".") : GS("Signes contraires : la plus grande distance moins la plus petite. " + M(Math.max(A, B) + " - " + Math.min(A, B)) + " = ?", Math.abs(A - B), M(Math.abs(A - B)) + "."), GS("Résultat (avec son signe) ?", a + b, M(a + b) + ".")],
traps: [TR(-(a + b), "Signe du résultat : celui du nombre le plus loin de zéro."), TR(A + B === Math.abs(a + b) ? a - b : (a < 0 ? -1 : 1) * (A + B), "Signes contraires : on soustrait les distances.")] }); },
() => { const a = nz(-12, 12), b = -R.int(2, 12);
return Qv("Calcule : " + M(par(a) + " - " + par(b)), a - b, "Soustraire un nombre négatif, c'est ajouter son opposé : " + M(par(a) + " + " + -b + " = " + (a - b)) + ".",
{ ctx: "moins-negatif", guide: [GS("On remplace " + M("- " + par(b)) + " par " + M("+ " + -b) + ". " + M(par(a) + " + " + -b) + " = ?", a - b, M(a - b) + ".")], traps: [TR(a + b, "« − (" + b + ") » devient « + " + -b + " »."), TR(-(a - b), "Vérifie le signe du résultat.")] }); },
() => { let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while ((a > 0 && b > 0) || Math.abs(a) === 1 || Math.abs(b) === 1); const div = R.rand() < 0.5, p = a * b;
return div ? Qv("Calcule : " + M(par(p) + " : " + par(b)), a, "Signe : " + (p * b > 0 ? "même signe → +" : "signes contraires → −") + " ; " + M(Math.abs(p) + " : " + Math.abs(b) + " = " + Math.abs(a)) + " : " + M(a) + ".", { ctx: "division", guide: [GS("Le résultat est-il positif (1) ou négatif (−1) ?", Math.sign(a), p * b > 0 ? "Même signe : positif." : "Signes contraires : négatif."), GS("Résultat ?", a, M(a) + ".")], traps: [TR(-a, "Règle des signes : même signe → +, signes contraires → −.")] })
: Qv("Calcule : " + M(par(a) + " \\cdot " + par(b)), p, "Signe : " + (a * b > 0 ? "même signe → +" : "signes contraires → −") + " ; " + M(Math.abs(a) + " \\cdot " + Math.abs(b) + " = " + Math.abs(p)) + " : " + M(p) + ".", { ctx: "produit", guide: [GS("Le résultat est-il positif (1) ou négatif (−1) ?", Math.sign(p), a * b > 0 ? "Même signe : positif." : "Signes contraires : négatif."), GS("Résultat ?", p, M(p) + ".")], traps: [TR(-p, "Règle des signes : même signe → +, signes contraires → −."), TR(a + b, "C'est un produit.")] }); },


() => { const t0 = -R.int(2, 15), up = R.rand() < 0.5, d = R.int(5, 20), x = pk([["Le matin, il fait " + M(t0) + " °C. La température " + (up ? "monte" : "baisse") + " de " + M(d) + " °C. Quelle température fait-il ensuite (en °C) ?", "temperature"], ["Un plongeur est à " + M(t0) + " m (sous la surface). Il " + (up ? "remonte" : "descend") + " de " + M(d) + " m. À quelle altitude est-il ensuite (en m) ?", "plongeur"]]), v = up ? t0 + d : t0 - d; if (x[1] === "plongeur" ? up && v >= 0 : v < -25) return null;
return Qv(x[0], v, M(t0 + (up ? " + " : " - ") + d + " = " + v) + ".",
{ ctx: x[1], guide: [GS("Calcul " + M(par(t0) + (up ? " + " : " - ") + d) + " = ?", v, M(v) + ".")], traps: [TR(up ? -(Math.abs(t0) + d) : Math.abs(t0) - d, up ? "Monter, c'est ajouter : " + t0 + " + " + d + "." : "Descendre, c'est soustraire : on s'éloigne encore de zéro."), TR(-v, "Vérifie le signe.")] }); },
],
2: [
() => { const a = nz(-9, 9), b = R.int(2, 6), c = nz(-6, 6);
return Qv("Calcule : " + M(par(a) + " - " + b + " \\cdot " + par(c)), a - b * c, M(par(a) + " - " + par(b * c) + " = " + (a - b * c)) + ".",
{ ctx: "priorite", guide: [GS("D'abord le produit " + M(b + " \\cdot " + par(c)) + " ?", b * c, M(b * c) + "."), GS("Puis " + M(par(a) + " - " + par(b * c)) + " ?", a - b * c, M(a - b * c) + ".")], traps: [TR((a - b) * c, "La multiplication passe avant la soustraction."), TR(a + b * c, "Soustraire " + par(b * c) + " : attention au signe.")] }); },
() => { let ns, ops; do { ns = [nz(-9, 9), nz(-12, 12), nz(-9, 9), nz(-12, 12)]; ops = [pk(["+", "-"]), pk(["+", "-"]), pk(["+", "-"])]; } while (ns.filter((n) => n < 0).length < 2 || !ops.some((o, i) => o === "-" && ns[i + 1] < 0)); const v = ns.reduce((s, n, i) => (i ? (ops[i - 1] === "+" ? s + n : s - n) : n), 0);
const txt = ns.map((n, i) => (i ? " " + ops[i - 1] + " " : "") + (i ? par(n) : n)).join(""), simp = ns.map((n, i) => (i ? (ops[i - 1] === "+" ? n : -n) : n));
return Qv("Calcule : " + M(txt), v, "On écrit tout en additions : " + M(simp.map((n, i) => (i ? (n < 0 ? " - " + -n : " + " + n) : n)).join("")) + " = " + M(v) + ".",
{ ctx: "suite", guide: [GS("Somme des termes positifs (après avoir transformé les « − (−) ») ?", simp.filter((n) => n > 0).reduce((s, n) => s + n, 0), "Termes positifs : " + simp.filter((n) => n > 0).join(", ") + "."), GS("Somme des termes négatifs ?", simp.filter((n) => n < 0).reduce((s, n) => s + n, 0), "Termes négatifs : " + simp.filter((n) => n < 0).join(", ") + "."), GS("Résultat ?", v, M(v) + ".")], traps: [TR(ns.reduce((s, n, i) => (i ? (ops[i - 1] === "+" ? s + n : s + n) : n), 0), "« − (−a) » devient « + a » : le signe compte."), TR(-v, "Vérifie le signe final.")] }); },
() => { const a = pk([2, 3, 4, 5]), n = pk([2, 3, 4]), neg = R.rand() < 0.5, v = neg ? -(a ** n) : (-a) ** n;
return Qv("Calcule : " + M(neg ? "-" + a + "^" + n : "(-" + a + ")^" + n), v, neg ? "L'exposant porte seulement sur " + M(a) + " : " + M("-(" + a + "^" + n + ") = " + v) + "." : "Le négatif est multiplié " + n + " fois : " + (n % 2 ? "nombre impair de facteurs négatifs, résultat négatif" : "nombre pair de facteurs, résultat positif") + " : " + M(v) + ".",
{ ctx: neg ? "puiss-sans-par" : "puiss-par", guide: [GS(M(a + "^" + n) + " = ?", a ** n, M(a ** n) + "."), GS("Avec le signe ?", v, M(v) + ".")], traps: [TR(-v, neg ? "Sans parenthèses, −" + a + "^" + n + " = −(" + a + "^" + n + ")." : "(−" + a + ")^" + n + " : signe + si l'exposant est pair, − s'il est impair."), TR(-a * n, "Une puissance n'est pas un produit par l'exposant.")] }); },
() => { const lo = -R.int(3, 15), hi = R.int(2, 20), x = pk([["La température la plus basse de la journée est " + M(lo) + " °C et la plus haute " + M(hi) + " °C. Quel est l'écart de température (en °C) ?", "ecart-temp"], ["Un sous-marin est à " + M(lo * 10) + " m (sous le niveau de la mer) et un avion vole à " + M(hi * 100) + " m d'altitude. Quelle distance verticale les sépare (en m) ?", "denivele"]]), v = x[1] === "denivele" ? hi * 100 - lo * 10 : hi - lo;
return Qv(x[0], v, "Écart = plus grand − plus petit : " + M((x[1] === "denivele" ? hi * 100 : hi) + " - " + par(x[1] === "denivele" ? lo * 10 : lo) + " = " + v) + ".",
{ ctx: x[1], guide: [GS("Écart " + M((x[1] === "denivele" ? hi * 100 : hi) + " - " + par(x[1] === "denivele" ? lo * 10 : lo)) + " ?", v, M(v) + ".")], traps: [TR(x[1] === "denivele" ? hi * 100 + lo * 10 : hi + lo, "Soustraire un négatif, c'est ajouter : l'écart est plus grand que " + (x[1] === "denivele" ? hi * 100 : hi) + ".")] }); },
],
3: [

() => { const a = pk([2, 3]), n = pk([2, 3]), b = nz(-5, 5), c = -R.int(2, 6), k = pk([3, 5]), t1 = (-a) ** n, t2 = b * c, t3 = (-1) ** k, v = t1 - t2 + t3;
return Qv("Calcule : " + M("(-" + a + ")^" + n + " - " + par(b) + " \\cdot " + par(c) + " + (-1)^" + k), v,
M("(-" + a + ")^" + n + " = " + t1) + ", " + M(par(b) + " \\cdot " + par(c) + " = " + t2) + ", " + M("(-1)^" + k + " = " + t3) + " ; " + M(t1 + " - " + par(t2) + " + " + par(t3) + " = " + v) + ".",
{ ctx: "puiss-prio", guide: [GS(M("(-" + a + ")^" + n) + " = ?", t1, M(t1) + (n % 2 ? " (exposant impair : négatif)." : " (exposant pair : positif).")), GS(M(par(b) + " \\cdot " + par(c)) + " = ?", t2, M(t2) + "."), GS("Résultat ?", v, M(v) + ".")],
traps: [TR(-(a ** n) - t2 + t3, "(−" + a + ")^" + n + " : les parenthèses comptent."), TR(t1 + t2 + t3, "Soustraire " + par(t2) + " : attention au signe."), TR(t1 - t2 - t3, "(−1)^" + k + " = −1 (exposant impair).")] }); },

() => { const a = nz(-6, 6), b = R.int(1, 6), c = R.int(7, 12), d = pk([2, 3, -2]), e = nz(-9, 9), in1 = b - c, in2 = a - in1 * d, v = -in2 + e;
return Qv("Calcule : " + M("-[" + a + " - (" + b + " - " + c + ") \\cdot " + par(d) + "] + " + par(e)), v,
M(b + " - " + c + " = " + in1) + " ; " + M(a + " - " + par(in1) + " \\cdot " + par(d) + " = " + a + " - " + par(in1 * d) + " = " + in2) + " ; " + M("-" + par(in2) + " + " + par(e) + " = " + v) + ".",
{ ctx: "crochets", guide: [GS("D'abord la parenthèse " + M(b + " - " + c) + " ?", in1, M(in1) + "."), GS("Puis le crochet " + M("[" + a + " - " + par(in1) + " \\cdot " + par(d) + "]") + " ?", in2, M(in2) + "."), GS("Résultat ?", v, M("-" + par(in2) + " + " + par(e) + " = " + v) + ".")],
traps: [TR(in2 + e, "Le signe − devant le crochet change le signe de tout le crochet."), TR(-((a - in1) * d) + e, "La multiplication passe avant la soustraction dans le crochet.")] }); },
() => { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6), d = nz(-6, 6), e = pk([2, -2, 3, -3, 4]); const t = (a - b) * (c - d); if (t % e || a === b || c === d) return null;  const v = t / e;
return Qv("Calcule : " + M("\\frac{(" + a + " - " + par(b) + ") \\cdot (" + c + " - " + par(d) + ")}{" + e + "}"), v, M("(" + (a - b) + ") \\cdot (" + (c - d) + ") = " + t) + ", puis " + M(t + " : " + par(e) + " = " + v) + ".",
{ ctx: "fraction-rel", guide: [GS(M(a + " - " + par(b)) + " ?", a - b, M(a - b) + "."), GS(M(c + " - " + par(d)) + " ?", c - d, M(c - d) + "."), GS("Résultat ?", v, M(v) + ".")], traps: [TR(-v, "Compte les facteurs négatifs pour le signe."), TR(((a + b) * (c + d)) / e, "Soustraire un négatif, c'est ajouter.")] }); },
() => { const x = -R.int(1, 4), a = pk([2, 3, -1]), b = nz(-5, 5), c = nz(-6, 6), v = a * x * x + b * x + c;
return Qv("Calcule la valeur de " + M((a === 1 ? "" : a === -1 ? "-" : a) + "x^2" + (b < 0 ? " - " + -b : " + " + b) + "x" + (c < 0 ? " - " + -c : " + " + c)) + " pour " + M("x = " + x) + ".", v, M(a + " \\cdot " + par(x) + "^2" + (b < 0 ? " - " + -b : " + " + b) + " \\cdot " + par(x) + (c < 0 ? " - " + -c : " + " + c) + " = " + a * x * x + (b * x < 0 ? " - " + -b * x : " + " + b * x) + (c < 0 ? " - " + -c : " + " + c) + " = " + v) + ".",
{ ctx: "valeur-x", guide: [GS(M(par(x) + "^2") + " ?", x * x, M(x * x) + " (positif)."), GS(M(b + " \\cdot " + par(x)) + " ?", b * x, M(b * x) + "."), GS("Résultat ?", v, M(v) + ".")], traps: [TR(-a * x * x + b * x + c, "(" + x + ")² = " + x * x + " est positif."), TR(a * x * x - b * x + c, "Attention au signe de " + b + " · (" + x + ").")] }); },
() => { const ts = Array.from({ length: pk([4, 5]) }, () => R.int(-8, 6)), s = ts.reduce((a, b) => a + b, 0); if (s % ts.length || Math.abs(s / ts.length) <= 1) return null; const v = s / ts.length;
return Qv("Températures relevées à midi pendant " + M(ts.length) + " jours : " + ts.map((t) => M(t)).join(" ; ") + " (en °C). Quelle est la température moyenne ?", v, "Somme " + M(s) + ", divisée par " + M(ts.length) + " : " + M(v) + " °C.",
{ ctx: "moyenne", guide: [GS("Somme des températures ?", s, M(s) + "."), GS("Moyenne ?", v, M(s + " : " + ts.length + " = " + v) + ".")], traps: [TR(ts.reduce((a, b) => a + Math.abs(b), 0) / ts.length, "Les températures négatives se soustraient."), TR(-v, "Vérifie le signe de la somme.")] }); },
() => { const a = R.int(2, 6), b = R.int(2, 5), c = R.int(2, 4), sgn = [pk([1, -1]), pk([1, -1]), pk([1, -1])], A = sgn[0] * a * b * c, v = (A / (sgn[1] * b)) * (sgn[2] * c);
return Qv("Calcule : " + M(par(A) + " : " + par(sgn[1] * b) + " \\cdot " + par(sgn[2] * c)), v, "Division et multiplication ont la même priorité : on les effectue dans l'ordre, de gauche à droite. " + M(par(A) + " : " + par(sgn[1] * b) + " = " + A / (sgn[1] * b)) + ", puis " + M(par(A / (sgn[1] * b)) + " \\cdot " + par(sgn[2] * c) + " = " + v) + ".",
{ ctx: "gauche-droite", guide: [GS("· et : ont la même priorité : on commence par la gauche. La division d'abord ?", A / (sgn[1] * b), M(A / (sgn[1] * b)) + "."), GS("Puis la multiplication ?", v, M(v) + ".")], traps: [TR(A / (sgn[1] * b * sgn[2] * c), "Multiplications et divisions : de gauche à droite."), TR(-v, "Compte les signes négatifs.")] }); },
],
};


const FO = {
1: [
() => { let b, e; do { b = R.int(2, 6); e = R.int(2, 8); } while (b === e); const a = R.int(1, b - 1), c = R.int(1, 2 * e), n = a * e - c * b, d = b * e; if (n >= 0 || gcd2(a, b) !== 1 || gcd2(c, e) !== 1) return null;
return Qv("Calcule et simplifie : " + M(fT(a, b) + " - " + fT(c, e)) + FA, n / d, M("\\frac{" + a * e + "}{" + d + "} - \\frac{" + c * b + "}{" + d + "} = " + frac(n, d)) + " : le résultat est négatif.",
{ ctx: "diff-negative", guide: [GS("Dénominateur commun " + M(b + " \\cdot " + e) + " ?", d, M(d) + "."), GS("Numérateur " + M(a * e + " - " + c * b) + " ?", n, M(n) + "."), GS("Résultat simplifié" + FA + " ?", n / d, M(frac(n, d)) + ".")], traps: [TR(-n / d, "Le résultat est négatif : la 2e fraction est plus grande."), TR((a - c) / (b - e || 1), "On ne soustrait pas les dénominateurs.")] }); },
() => { const [a, b] = irr(), [c, e] = irr(), x = rq(-a * c, b * e);
return Qv("Calcule et simplifie : " + M(fP(-a, b) + " \\cdot " + fT(c, e)) + FA, qv(x), "Signe − ; " + M("\\frac{" + a + " \\cdot " + c + "}{" + b + " \\cdot " + e + "} = " + qT([a * c, b * e])) + " : " + M(qT(x)) + ".",
{ ctx: "produit", guide: [GS("Signe : positif (1) ou négatif (−1) ?", -1, "Négatif fois positif : négatif."), GS("Résultat" + FA + " ?", qv(x), M(qT(x)) + ".")], traps: [TR(-qv(x), "Négatif fois positif : le résultat est négatif."), TR(-(a * e) / (b * c), "Pour multiplier, on ne prend pas l'inverse.")] }); },
() => { const [a, b] = irr(), [c, e] = irr(), x = qd([-a, b], [c, e]);
return Qv("Calcule et simplifie : " + M(fP(-a, b) + " : " + fT(c, e)) + FA, qv(x), "Diviser, c'est multiplier par l'inverse : " + M(fP(-a, b) + " \\cdot \\frac{" + e + "}{" + c + "} = " + qT(x)) + ".",
{ ctx: "quotient", guide: [GS("Inverse de " + M(fT(c, e)) + FA + " ?", e / c, M("\\frac{" + e + "}{" + c + "}") + "."), GS("Résultat" + FA + " ?", qv(x), M(qT(x)) + ".")], traps: [TR(-(a * c) / (b * e), "Diviser, c'est multiplier par l'INVERSE."), TR(-qv(x), "Négatif divisé par positif : négatif.")] }); },
],
2: [
() => { const [a, b] = irr(), [c, e] = irr(), [f, g] = irr(), sgn = pk([1, -1]), x = qa([a, b], qm([sgn * c, e], [f, g]));
return Qv("Calcule et simplifie : " + M(fT(a, b) + (sgn < 0 ? " - " : " + ") + fT(c, e) + " \\cdot " + fT(f, g)) + FA, qv(x), "Le produit d'abord : " + M(fT(c, e) + " \\cdot " + fT(f, g) + " = " + qT(qm([c, e], [f, g]))) + ", puis " + M(qT(x)) + ".",
{ ctx: "priorite", guide: [GS("Produit " + M(fT(c, e) + " \\cdot " + fT(f, g)) + FA + " ?", qv(qm([c, e], [f, g])), M(qT(qm([c, e], [f, g]))) + "."), GS("Résultat" + FA + " ?", qv(x), M(qT(x)) + ".")], traps: [TR(qv(qm(qa([a, b], [sgn * c, e]), [f, g])), "La multiplication passe avant l'addition.")] }); },
() => { const [a, b] = irr(), [c, e] = irr(), [f, g] = irr(), x = qs([a, b], qs([c, e], [f, g]));
return Qv("Calcule et simplifie : " + M(fT(a, b) + " - \\left(" + fT(c, e) + " - " + fT(f, g) + "\\right)") + FA, qv(x), "Parenthèse : " + M(qT(qs([c, e], [f, g]))) + " ; puis " + M(fT(a, b) + " - " + (qv(qs([c, e], [f, g])) < 0 ? "\\left(" + qT(qs([c, e], [f, g])) + "\\right)" : qT(qs([c, e], [f, g]))) + " = " + qT(x)) + ".",
{ ctx: "parenthese", guide: [GS("Parenthèse" + FA + " ?", qv(qs([c, e], [f, g])), M(qT(qs([c, e], [f, g]))) + "."), GS("Résultat" + FA + " ?", qv(x), M(qT(x)) + ".")], traps: [TR(qv(qs(qs([a, b], [c, e]), [f, g])), "Le « − » devant la parenthèse change le signe de " + fT(f, g).replace(/\\frac\{(\d+)\}\{(\d+)\}/, "$1/$2") + ".")] }); },
() => { const [a, b] = irr(), [c, d] = irr(), k = pk([2, 3, -2, 4]), x = qd(qs([a, b], [c, d]), [k, 1]);
return Qv("Calcule et simplifie : " + M("\\left(" + fT(a, b) + " - " + fT(c, d) + "\\right) : " + par(k)) + FA, qv(x), "Parenthèse : " + M(qT(qs([a, b], [c, d]))) + ", divisée par " + M(par(k)) + " : " + M(qT(x)) + ".",
{ ctx: "div-entier", guide: [GS("Parenthèse" + FA + " ?", qv(qs([a, b], [c, d])), M(qT(qs([a, b], [c, d]))) + "."), GS("Divisée par " + M(par(k)) + FA + " ?", qv(x), M(qT(x)) + ".")], traps: [TR(qv(qm(qs([a, b], [c, d]), [k, 1])), "Diviser par " + k + ", c'est multiplier par 1/" + k + "."), TR(-qv(x), "Attention au signe.")] }); },
],
3: [
() => { const [a, b] = irrS(), [c, d] = irrS(), [e, f] = irrS(), [g, h] = irrS(), num = qs([a, b], [c, d]), den = qa([e, f], [g, h]); if (num[0] === 0) return null; const x = qd(num, den); if (Math.abs(x[0]) > 60 || Math.abs(x[1]) > 60) return null;
return Qv("Calcule et simplifie : " + M("\\dfrac{" + fT(a, b) + " - " + fT(c, d) + "}{" + fT(e, f) + " + " + fT(g, h) + "}") + FA, qv(x), "Numérateur " + M(qT(num)) + ", dénominateur " + M(qT(den)) + " ; quotient " + M(qT(x)) + ".",
{ ctx: "fraction-etagee", guide: [GS("Numérateur" + FA + " ?", qv(num), M(qT(num)) + "."), GS("Dénominateur" + FA + " ?", qv(den), M(qT(den)) + "."), GS("Quotient" + FA + " ?", qv(x), M(qT(x)) + ".")], traps: [TR(qv(qm(num, den)), "Une fraction de fractions est un quotient : multiplie par l'inverse du dénominateur.")] }); },
() => { const [a, b] = irrS(), [c, d] = irrS(), x = qs(qm([-a, b], [-a, b]), [c, d]);
return Qv("Calcule et simplifie : " + M("\\left(" + fT(-a, b) + "\\right)^2 - " + fT(c, d)) + FA, qv(x), M("\\left(" + fT(-a, b) + "\\right)^2 = " + fT(a * a, b * b)) + " (positif) ; puis " + M(qT(x)) + ".",
{ ctx: "carre", guide: [GS("Carré" + FA + " ?", (a * a) / (b * b), M(fT(a * a, b * b)) + "."), GS("Résultat" + FA + " ?", qv(x), M(qT(x)) + ".")], traps: [TR(qv(qs([-a * a, b * b], [c, d])), "Le carré d'un nombre négatif est positif."), TR(qv(qs([2 * a, b], [c, d])), "Au carré, on multiplie le nombre par lui-même (pas par 2).")] }); },
() => { const [p1, q1] = pk([[1, 3], [1, 4], [2, 5], [1, 5]]), [p2, q2] = pk([[1, 2], [1, 3], [3, 4], [2, 3]]), rest = qm(qs([1, 1], [p1, q1]), qs([1, 1], [p2, q2])), V = pk([60, 120, 240, 300]), v = qv(rest) * V; if (!Number.isInteger(v)) return null;
return Qv("Un réservoir contient " + M(V) + " L. On utilise " + M(fT(p1, q1)) + " du contenu, puis " + M(fT(p2, q2)) + " de ce qui reste. Combien de litres reste-t-il ?", v, "Il reste " + M("\\left(1 - " + fT(p1, q1) + "\\right) \\cdot \\left(1 - " + fT(p2, q2) + "\\right) = " + qT(rest)) + " du contenu, soit " + M(v) + " L.",
{ ctx: "reservoir", guide: [GS("Fraction restante après le 1er prélèvement" + FA + " ?", 1 - p1 / q1, M(qT(qs([1, 1], [p1, q1]))) + "."), GS("Fraction finale" + FA + " ?", qv(rest), M(qT(rest)) + "."), GS("Litres restants ?", v, M(v) + " L.")], traps: [TR(V * (1 - p1 / q1 - p2 / q2), "« De ce qui reste » : la 2e fraction porte sur le reste, pas sur le tout."), TR(V * qv(qm([p1, q1], [p2, q2])), "On demande ce qui RESTE.")] }); },
],
};


const CUB = (k) => (k < 0 ? "(" + k + ")" : k) + "^3";
const RA0 = {
1: [
() => { const k = R.int(2, 20);
return Qv("Calcule " + M("\\sqrt{" + k * k + "}") + ".", k, M("\\sqrt{" + k * k + "} = " + k) + " car " + M(k + "^2 = " + k * k) + ".",
{ ctx: "carre-parfait", guide: [GS("Essaie " + M(k - 1) + " : " + M((k - 1) + "^2") + " = ?", (k - 1) ** 2, M((k - 1) ** 2) + " : un peu moins que " + M(k * k) + "."), GS("Donc " + M("\\sqrt{" + k * k + "}") + " = ?", k, M(k) + ".")], traps: [TR((k * k) / 2, "La racine n'est pas la moitié."), TR(k * k, "Il faut le nombre qui, au carré, donne " + k * k + ".")] }); },
() => { const [k, kind] = pk([[pk([3, 4, 5, 6, 7, 8, 9]) / 10, "dec"], [pk([1, 2, 3]) / 10, "dec"], [0, "frac"]]); if (kind === "frac") { const n = R.int(1, 6), d = n + R.int(1, 6); return Qv("Calcule " + M("\\sqrt{\\frac{" + n * n + "}{" + d * d + "}}") + FA + ".", n / d, M("\\frac{\\sqrt{" + n * n + "}}{\\sqrt{" + d * d + "}} = \\frac{" + n + "}{" + d + "}") + ".", { ctx: "racine-fraction", guide: [GS(M("\\sqrt{" + n * n + "}") + " ?", n, M(n) + "."), GS(M("\\sqrt{" + d * d + "}") + " ?", d, M(d) + "."), GS("Résultat" + FA + " ?", n / d, M("\\frac{" + n + "}{" + d + "}") + ".")], traps: [TR((n * n) / (d * d) / 2, "On prend la racine du numérateur et du dénominateur."), TR(n * n / d, "Racine du dénominateur aussi.")] }); }
const sq = r6(k * k);
return Qv("Calcule " + M("\\sqrt{" + N(sq) + "}") + ".", k, M(N(k) + "^2 = " + N(sq)) + ", donc " + M("\\sqrt{" + N(sq) + "} = " + N(k)) + ".",
{ ctx: "racine-decimal", guide: [GS(M(N(sq)) + " = " + M(N(sq * 100)) + " : 100. Racine de " + M(N(sq * 100)) + " ?", r6(k * 10), M(N(k * 10)) + "."), GS("Divisée par 10 (racine de 100) ?", k, M(N(k)) + ".")], traps: [TR(r6(Math.sqrt(sq * 10)), "Attention à la virgule : vérifie en élevant au carré."), TR(r6(k / 10), "Vérifie : " + N(k / 10) + "² = " + N(k * k / 100) + ".")] }); },
() => { const s = R.int(4, 15), x = pk([["Un jardin carré a une aire de " + M(s * s) + " m². Quelle est la longueur de son côté (en m) ?", "jardin"], ["Un carrelage carré a une aire de " + M(s * s) + " cm². Combien mesure son côté (en cm) ?", "carrelage"], ["Un terrain carré a une aire de " + M(s * s * 100) + " m². Quelle est la longueur de son côté (en m) ?", "terrain"]]), v = x[1] === "terrain" ? s * 10 : s;
return Qv(x[0], v, "Côté " + M("= \\sqrt{" + (x[1] === "terrain" ? s * s * 100 : s * s) + "} = " + v) + ".",
{ ctx: x[1], fig: FIG.areaSquare("aire " + (x[1] === "terrain" ? s * s * 100 : s * s)), guide: [GS("Côté = racine de l'aire : ?", v, M(v) + ".")], traps: [TR((x[1] === "terrain" ? s * s * 100 : s * s) / 4, "Diviser par 4 donne le côté à partir du PÉRIMÈTRE, pas de l'aire."), TR((x[1] === "terrain" ? s * s * 100 : s * s) / 2, "La racine n'est pas la moitié.")] }); },
() => { const k = pk([2, 3, 4, 5, 6, 7, 8, 9, 10]) * (R.rand() < 0.35 ? -1 : 1), v = k ** 3;
return Qv("Calcule " + M("\\sqrt[3]{" + TH(v) + "}") + ".", k, M(CUB(k) + " = " + TH(v)) + ", donc " + M("\\sqrt[3]{" + TH(v) + "} = " + k) + (k < 0 ? " : la racine cubique d'un nombre négatif est négative." : "."),
{ ctx: k < 0 ? "racine-cubique-neg" : "racine-cubique", guide: [GS("Quel nombre, multiplié trois fois par lui-même, donne " + M(TH(v)) + " ? Essaie " + M(Math.abs(k)) + " : " + M(Math.abs(k) + "^3") + " = ?", Math.abs(k) ** 3, M(TH(Math.abs(k) ** 3)) + "."), GS("Donc la racine cubique (attention au signe) ?", k, M(k) + ".")],
traps: [TR(r6(v / 3), "La racine cubique n'est pas le tiers : on cherche le nombre dont le cube vaut " + TH(v) + "."), TR(-k, "Le cube garde le signe : " + M(CUB(k) + " = " + TH(v)) + ".")] }); },
() => { const k = pk([3, 4, 5, 6, 8, 10, 12, 15, 20]), V = k ** 3, x = pk([["Une boîte cubique a un volume de " + M(TH(V) + "\\text{ cm}^3") + ". Combien mesure son arête (en cm) ?", "boite"], ["Un dé géant a un volume de " + M(TH(V) + "\\text{ cm}^3") + ". Quelle est la longueur de son arête (en cm) ?", "de"], ["Un aquarium cubique contient " + M(TH(V / 1000)) + " L quand il est plein (" + M("1\\text{ L} = 1\\,000\\text{ cm}^3") + "). Quelle est son arête intérieure (en cm) ?", "aquarium"]]);
if (x[1] === "aquarium" && V % 1000) return RA0[1][0]();
return Qv(x[0], k, "Arête " + M("= \\sqrt[3]{" + TH(V) + "} = " + k) + " cm, car " + M(k + "^3 = " + TH(V)) + ".",
{ ctx: "arete-" + x[1], guide: [GS("Volume en cm³ ?", V, M(TH(V)) + " cm³."), GS("Arête = racine cubique du volume :", k, M(k) + " cm.")], traps: [TR(r6(V / 3), "Le volume n'est pas trois fois l'arête : on prend la racine cubique."), TR(r6(Math.sqrt(V)), "Racine cubique, pas racine carrée : le volume est un cube.")] }); },
],
2: [
() => { const n = pk([20, 40, 70, 100, 150, 300, 500, 888, 1400, 2000, 3000]) * (R.rand() < 0.3 ? -1 : 1), lo = Math.floor(Math.cbrt(n)), lo2 = Number.isInteger(Math.cbrt(n)) ? null : lo;
if (lo2 === null) return RA0[2][0]();
return Qv("Sans calculatrice, " + M("\\sqrt[3]{" + TH(n) + "}") + " est compris entre deux entiers consécutifs. Donne le plus petit.", lo, M(CUB(lo) + " = " + TH(lo ** 3) + " < " + TH(n) + " < " + TH((lo + 1) ** 3) + " = " + CUB(lo + 1)) + ", donc " + M(lo + " < \\sqrt[3]{" + TH(n) + "} < " + (lo + 1)) + ".",
{ ctx: n < 0 ? "encadrer-cubique-neg" : "encadrer-cubique", guide: [GS("Le cube de " + M(lo + 1) + " ?", (lo + 1) ** 3, M(TH((lo + 1) ** 3)) + "."), GS("Le cube de " + M(lo) + " ?", lo ** 3, M(TH(lo ** 3)) + "."), GS("Plus petit entier ?", lo, M(lo) + ".")],
traps: [TR(lo + 1, "C'est le plus grand des deux entiers."), TR(Math.floor(Math.sqrt(Math.abs(n))), "Racine cubique, pas racine carrée.")] }); },
() => { const [c, m] = pk([[2, 3], [2, 5], [3, 2], [3, 4], [4, 2], [5, 2], [6, 5], [2, 7], [3, 5]]), n = c ** 3 * m;
return Qv("On écrit " + M("\\sqrt[3]{" + TH(n) + "} = a\\sqrt[3]{" + m + "}") + ". Que vaut " + M("a") + " ?", c, M("\\sqrt[3]{" + TH(n) + "} = \\sqrt[3]{" + c ** 3 + " \\cdot " + m + "} = " + c + "\\sqrt[3]{" + m + "}") + ".",
{ ctx: "extraire-cubique", guide: [GS(M(TH(n) + " \\div " + m) + " ?", c ** 3, M(c ** 3) + ", un cube parfait."), GS("Racine cubique de " + M(c ** 3) + " ?", c, M(c) + ".")], traps: [TR(c ** 3, "On sort la racine cubique de " + c ** 3 + ", pas le nombre lui-même."), TR(n / m / 2, "C'est un cube, pas un carré : cherche le nombre dont le cube vaut " + c ** 3 + ".")] }); },
() => { const k = R.int(2, 7), m = pk([2, 3, 5, 6, 7]);
return Qv("Écris " + M("\\sqrt{" + k * k * m + "}") + " sous la forme " + M("a\\sqrt{b}") + " (touche √).", k * Math.sqrt(m), M("\\sqrt{" + k * k + " \\cdot " + m + "} = " + k + "\\sqrt{" + m + "}") + ".",
{ ctx: "simplifier", radical: true, canon: k + "√" + m, guide: [GS("Plus grand carré parfait qui divise " + M(k * k * m) + " ?", k * k, M(k * k * m + " = " + k * k + " \\cdot " + m) + "."), GSR("Résultat ?", k * Math.sqrt(m), M(k + "\\sqrt{" + m + "}") + ".")], traps: [TR(k * k * Math.sqrt(m), "On sort la racine du carré : √" + k * k + " = " + k + "."), TR(m * Math.sqrt(k * k), "Le facteur qui sort est la racine du carré parfait.")] }); },
() => { const [a, b, r] = pk([[2, 8, 4], [3, 12, 6], [2, 18, 6], [3, 27, 9], [5, 20, 10], [2, 32, 8], [6, 24, 12], [3, 48, 12]]), sw = R.rand() < 0.5;
return Qv("Calcule " + M("\\sqrt{" + (sw ? b : a) + "} \\cdot \\sqrt{" + (sw ? a : b) + "}") + ".", r, M("\\sqrt{" + a + " \\cdot " + b + "} = \\sqrt{" + a * b + "} = " + r) + ".",
{ ctx: "produit-entier", guide: [GS("Produit sous la racine " + M(a + " \\cdot " + b) + " ?", a * b, M(a * b) + "."), GS("Racine ?", r, M(r) + ".")], traps: [TR(r6(Math.sqrt(a) + Math.sqrt(b)), "√a · √b = √(a · b), pas √a + √b."), TR(a * b, "N'oublie pas la racine.")] }); },
() => { const [n, d, r] = pk([[72, 2, 6], [75, 3, 5], [98, 2, 7], [48, 3, 4], [80, 5, 4], [128, 2, 8], [63, 7, 3], [50, 2, 5]]);
return Qv("Calcule " + M("\\frac{\\sqrt{" + n + "}}{\\sqrt{" + d + "}}") + ".", r, M("\\sqrt{\\frac{" + n + "}{" + d + "}} = \\sqrt{" + n / d + "} = " + r) + ".",
{ ctx: "quotient", guide: [GS(M(n + " : " + d) + " ?", n / d, M(n / d) + "."), GS("Racine ?", r, M(r) + ".")], traps: [TR(n / d, "N'oublie pas la racine."), TR(r6(Math.sqrt(n) - Math.sqrt(d)), "√a : √b = √(a : b).")] }); },
],
3: [
() => { const m = pk([2, 3, 5]), a = R.int(2, 4), b = R.int(2, 5);
return Qv("Simplifie : " + M("\\sqrt{" + a * a * m + "} + \\sqrt{" + b * b * m + "}") + " (forme " + M("a\\sqrt{b}") + ").", (a + b) * Math.sqrt(m), M(a + "\\sqrt{" + m + "} + " + b + "\\sqrt{" + m + "} = " + (a + b) + "\\sqrt{" + m + "}") + ".",
{ ctx: "somme", radical: true, canon: (a + b) + "√" + m, guide: [GSR("Première racine simplifiée ?", a * Math.sqrt(m), M(a + "\\sqrt{" + m + "}") + "."), GSR("Seconde ?", b * Math.sqrt(m), M(b + "\\sqrt{" + m + "}") + "."), GSR("Somme ?", (a + b) * Math.sqrt(m), M((a + b) + "\\sqrt{" + m + "}") + ".")], traps: [TR(r6(Math.sqrt(a * a * m + b * b * m)), "√x + √y n'est pas √(x + y) : simplifie chaque racine d'abord.")] }); },
() => { const k = R.int(2, 6), m = pk([2, 3, 5, 7]), v = k * k * m;
return Qv("Calcule " + M("\\left(" + k + "\\sqrt{" + m + "}\\right)^2") + ".", v, M(k + "^2 \\cdot \\left(\\sqrt{" + m + "}\\right)^2 = " + k * k + " \\cdot " + m + " = " + v) + ".",
{ ctx: "carre-radical", guide: [GS(M(k + "^2") + " ?", k * k, M(k * k) + "."), GS(M("\\left(\\sqrt{" + m + "}\\right)^2") + " ?", m, M(m) + "."), GS("Produit ?", v, M(v) + ".")], traps: [TR(k * m, "Le " + k + " est aussi élevé au carré."), TR(2 * k * m, "Au carré, on multiplie par lui-même.")] }); },
() => { const c = R.int(2, 12), x = pk([["la diagonale d'un carré de côté " + M(c) + " cm", 2, "diag-carre"], ["la diagonale d'un rectangle de " + M(c) + " cm sur " + M(c) + " cm", 2, "diag-carre"], ["la hauteur d'un triangle équilatéral de côté " + M(2 * c) + " cm", 3, "hauteur"]]), v = c * Math.sqrt(x[1]);
return Qv("Calcule la valeur exacte de " + x[0] + " (forme " + M("a\\sqrt{b}") + ").", v, x[2] === "hauteur" ? M("h^2 = " + (2 * c) + "^2 - " + c + "^2 = " + 3 * c * c) + ", donc " + M("h = " + c + "\\sqrt{3}") + " cm." : M("d^2 = " + c + "^2 + " + c + "^2 = " + 2 * c * c) + ", donc " + M("d = " + c + "\\sqrt{2}") + " cm.",
{ ctx: x[2], radical: true, canon: c + "√" + x[1], guide: [GS("Pythagore : carré de la longueur cherchée ?", x[1] * c * c, M(x[1] * c * c) + "."), GSR("Valeur exacte ?", v, M(c + "\\sqrt{" + x[1] + "}") + ".")], traps: [TR(x[1] * c, "On prend la racine de " + x[1] * c * c + " : " + c + "√" + x[1] + "."), TR(r6(c * x[1] / 2), "Utilise Pythagore.")] }); },
() => { const [a, b, r] = pk([[4, 16, 4], [2, 32, 4], [9, 3, 3], [25, 5, 5], [3, 72, 6], [2, 4, 2], [4, 54, 6], [5, 200, 10]]), sw = R.rand() < 0.5;
return Qv("Calcule " + M("\\sqrt[3]{" + (sw ? b : a) + "} \\cdot \\sqrt[3]{" + (sw ? a : b) + "}") + ".", r, M("\\sqrt[3]{" + a + " \\cdot " + b + "} = \\sqrt[3]{" + a * b + "} = " + r) + ".",
{ ctx: "produit-cubique", guide: [GS("Produit sous la racine " + M(a + " \\cdot " + b) + " ?", a * b, M(a * b) + "."), GS("Racine cubique ?", r, M(r) + " car " + M(r + "^3 = " + a * b) + ".")], traps: [TR(r6(Math.cbrt(a) + Math.cbrt(b)), "On multiplie les racines, on n'additionne pas."), TR(a * b, "N'oublie pas la racine cubique du produit.")] }); },
() => { const s2 = R.int(3, 12), c = R.int(2, 6) * (R.rand() < 0.6 ? -1 : 1), v = s2 + c;
if (v === 0 || v === 1) return RA0[3][RA0[3].length - 1]();
return Qv("Calcule " + M("\\sqrt{" + s2 * s2 + "} + \\sqrt[3]{" + TH(c ** 3) + "}") + ".", v, M(s2 + (c < 0 ? " - " + -c : " + " + c) + " = " + v) + ", car " + M(CUB(c) + " = " + TH(c ** 3)) + ".",
{ ctx: "carree-cubique", guide: [GS(M("\\sqrt{" + s2 * s2 + "}") + " ?", s2, M(s2) + "."), GS(M("\\sqrt[3]{" + TH(c ** 3) + "}") + " ?", c, M(c) + "."), GS("Somme ?", v, M(v) + ".")], traps: [TR(s2 - c, "La racine cubique d'un négatif est négative : " + M("\\sqrt[3]{" + TH(c ** 3) + "} = " + c) + ".")] }); },
],
};






const cubeSimple = () => { const k = pk([2, 3, 4, 5, 6, 10]), v = k ** 3;
return Qv("Calcule " + M("\\sqrt[3]{" + TH(v) + "}") + ".", k, M(k + "^3 = " + TH(v)) + ", donc " + M("\\sqrt[3]{" + TH(v) + "} = " + k) + ".",
{ ctx: "racine-cubique", guide: [GS("Le cube de " + M(k) + " (" + M(k + " \\cdot " + k + " \\cdot " + k) + ") ?", v, M(TH(v)) + "."), GS("Donc la racine cubique ?", k, M(k) + ".")],
traps: [TR(r6(v / 3), "La racine cubique n'est pas le tiers : on cherche le nombre dont le cube vaut " + TH(v) + "."), TR(r6(Math.sqrt(v)), "Racine cubique, pas racine carrée.")] }); };
const RA = {
1: [RA0[1][0], RA0[1][1], RA0[1][2], cubeSimple],
2: [
() => { const n = R.int(20, 300), f = Math.floor(Math.sqrt(n)); if (f * f === n) return RA[2][0]();
return Qv("Sans calculatrice, " + M("\\sqrt{" + n + "}") + " est compris entre deux entiers consécutifs. Donne le plus petit.", f, M(f + "^2 = " + f * f + " < " + n + " < " + (f + 1) ** 2 + " = " + (f + 1) + "^2") + ", donc " + M(f + " < \\sqrt{" + n + "} < " + (f + 1)) + ".",
{ ctx: "encadrer", guide: [GS("Plus grand entier dont le carré est inférieur à " + M(n) + " ?", f, M(f + "^2 = " + f * f) + "."), GS("Donc le plus petit des deux entiers ?", f, M(f) + ".")], traps: [TR(f + 1, "C'est le plus grand des deux entiers."), TR(Math.round(n / 2), "La racine n'est pas la moitié.")] }); },
() => { const s2 = R.int(6, 25), A = s2 * s2, x = pk([["Une salle carrée a une aire de " + M(A) + " m². Quel est son périmètre (en m) ?", "salle"], ["Un tapis carré mesure " + M(A) + " dm². Quelle longueur de galon faut-il pour en faire le tour (en dm) ?", "tapis"], ["Un champ carré a une aire de " + M(A) + " a (" + M("1\\text{ a} = 100\\text{ m}^2") + "). Quel est son périmètre (en m) ?", "champ"]]);
const side = x[1] === "champ" ? s2 * 10 : s2, per = 4 * side;
return Qv(x[0], per, "Côté " + M("= \\sqrt{" + (x[1] === "champ" ? A * 100 : A) + "} = " + side) + " ; périmètre " + M("4 \\cdot " + side + " = " + per) + ".",
{ ctx: "perimetre-" + x[1], guide: [GS("Côté (racine de l'aire) ?", side, M(side) + "."), GS("Périmètre ?", per, M(per) + ".")], traps: [TR(A / 4, "Le côté se trouve avec la racine carrée, pas en divisant l'aire par 4."), TR(side, "C'est le côté ; on demande le tour complet.")] }); },
RA0[1][4],
],
3: [
() => { const [a, b] = pk([[2, 8], [3, 12], [4, 9], [2, 18], [5, 20], [3, 27], [4, 25], [8, 18]]), c = Math.sqrt(a * b), x = pk([["un rectangle de " + M(a) + " m sur " + M(b) + " m", "rectangle"], ["une terrasse rectangulaire de " + M(a) + " m sur " + M(b) + " m", "terrasse"]]);
return Qv("Un carré a la même aire que " + x[0] + ". Quel est le côté du carré (en m) ?", c, "Aire " + M(a + " \\cdot " + b + " = " + a * b) + " m² ; côté " + M("\\sqrt{" + a * b + "} = " + c) + " m.",
{ ctx: "meme-aire-" + x[1], guide: [GS("Aire du rectangle ?", a * b, M(a * b) + " m²."), GS("Côté du carré (racine de l'aire) ?", c, M(c) + " m.")], traps: [TR((a + b) / 2, "La moyenne des côtés ne donne pas la même aire."), TR(a * b, "C'est l'aire ; le côté est sa racine.")] }); },
() => { const [p1, p2, q] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
return Qv("Deux carrés ont des côtés de " + M(p1) + " cm et " + M(p2) + " cm. Quel est le côté d'un carré dont l'aire est la somme de leurs aires (en cm) ?", q, "Aires " + M(p1 * p1 + " + " + p2 * p2 + " = " + q * q) + " cm² ; côté " + M("\\sqrt{" + q * q + "} = " + q) + " cm.",
{ ctx: "deux-carres", guide: [GS("Somme des aires ?", q * q, M(q * q) + " cm²."), GS("Côté (racine) ?", q, M(q) + " cm.")], traps: [TR(p1 + p2, "On additionne les aires, pas les côtés.")] }); },
() => { const k = pk([3, 4, 5, 6, 10]), V = k ** 3, A = 6 * k * k;
return Qv("Un cube a un volume de " + M(TH(V) + "\\text{ cm}^3") + ". Quelle est l'aire totale de ses six faces (en cm²) ?", A, "Arête " + M("\\sqrt[3]{" + TH(V) + "} = " + k) + " cm ; une face " + M(k + "^2 = " + k * k) + " cm² ; six faces " + M(TH(A)) + " cm².",
{ ctx: "cube-aire", guide: [GS("Arête (racine cubique du volume) ?", k, M(k) + " cm."), GS("Aire d'une face ?", k * k, M(k * k) + " cm²."), GS("Aire totale ?", A, M(TH(A)) + " cm².")], traps: [TR(k * k, "C'est une seule face : le cube en a six.")] }); },
],
};

const RP = {
1: [RA0[1][3], RA0[2][3], RA0[3][1]],
2: [RA0[2][2], RA0[2][4], RA0[2][1], RA0[2][0]],
3: [RA0[3][0], RA0[3][2], RA0[3][3], RA0[3][4]],
};



const SQF = [2, 3, 5, 6, 7, 10, 11];
const twoP = () => { const p = pk([2, 3, 5, 7]); let q; do q = pk([2, 3, 5, 7, 11]); while (q === p); return [p, q]; };
const rT = (k, m) => (k === 1 ? "" : k === -1 ? "-" : k) + "\\sqrt{" + m + "}";
RP[2].push(() => { let k, m; do { k = R.int(8, 22); m = pk(SQF); } while (k * k * m > 3000);
const n = k * k * m;
return Qv("Écris " + M("\\sqrt{" + TH(n) + "}") + " sous la forme " + M("a\\sqrt{b}") + ", avec " + M("b") + " le plus petit possible (touche √).", k * Math.sqrt(m), M("\\sqrt{" + TH(n) + "} = \\sqrt{" + k * k + " \\cdot " + m + "} = " + k + "\\sqrt{" + m + "}") + ".",
{ ctx: "extraire-grand", radical: true, canon: k + "√" + m,
guide: [GS("Plus grand carré parfait qui divise " + M(TH(n)) + " ?", k * k, M(TH(n) + " = " + k * k + " \\cdot " + m) + "."), GS("Racine de ce carré parfait ?", k, M("\\sqrt{" + k * k + "} = " + k) + "."), GSR("Résultat ?", k * Math.sqrt(m), M(k + "\\sqrt{" + m + "}") + ".")],
traps: [TR(k * k * Math.sqrt(m), "On sort la racine du carré parfait : " + M("\\sqrt{" + k * k + "} = " + k) + ", pas " + k * k + "."), TR(m * k, "Le facteur qui sort est la racine du carré parfait ; " + m + " reste sous la racine.")] }); });
RP[2].push(() => { let c, m; do { c = pk([2, 3, 4, 5, 6, 10, 20]); m = pk([2, 3, 4, 5, 6, 7, 9]); } while (c ** 3 * m > 100000);
const s = R.rand() < 0.5 ? -1 : 1, n = s * c ** 3 * m, a = s * c;
return Qv("On écrit " + M("\\sqrt[3]{" + TH(n) + "} = a\\sqrt[3]{" + m + "}") + ". Que vaut " + M("a") + " ?", a,
M("\\sqrt[3]{" + TH(n) + "} = \\sqrt[3]{" + (s < 0 ? "(" + TH(-(c ** 3)) + ")" : TH(c ** 3)) + " \\cdot " + m + "} = " + a + "\\sqrt[3]{" + m + "}") + (s < 0 ? " : la racine cubique d'un nombre négatif est négative." : "."),
{ ctx: s < 0 ? "extraire-cubique-neg" : "extraire-cubique-grand",
guide: [GS("Plus grand cube parfait qui divise " + M(TH(c ** 3 * m)) + " ?", c ** 3, M(TH(c ** 3 * m) + " = " + TH(c ** 3) + " \\cdot " + m) + "."), GS("Racine cubique de ce cube, avec le signe ?", a, M(a) + ".")],
traps: [TR(-a, s < 0 ? "La racine cubique d'un nombre négatif est négative." : "Le nombre est positif : sa racine cubique aussi."), TR(s * c * c, "On cherche un cube parfait (" + c + " · " + c + " · " + c + "), pas un carré.")] }); });
RP[3].push(() => { const m = pk([2, 3, 5, 6, 7]); let ks, cs, tot;
do { ks = [R.int(2, 10), R.int(2, 10), R.int(2, 10)]; cs = [0, 1, 2].map(() => pk([2, 3, 4, 5, 6, 7]) * (R.rand() < 0.5 ? -1 : 1)); tot = cs[0] * ks[0] + cs[1] * ks[1] + cs[2] * ks[2]; }
while (new Set(ks).size < 3 || ks.some((k) => k * k * m > 1000) || Math.abs(tot) < 2);
const term = (i) => (i ? (cs[i] < 0 ? " - " : " + ") : cs[i] < 0 ? "-" : "") + Math.abs(cs[i]) + "\\sqrt{" + ks[i] * ks[i] * m + "}";
const simp = (i) => (i ? (cs[i] * ks[i] < 0 ? " - " : " + ") : cs[i] * ks[i] < 0 ? "-" : "") + Math.abs(cs[i] * ks[i]) + "\\sqrt{" + m + "}";
const E = term(0) + term(1) + term(2);
return Qv("Écris " + M(E) + " sous la forme " + M("a\\sqrt{b}") + ", avec " + M("b") + " le plus petit possible.", tot * Math.sqrt(m),
M(E + " = " + simp(0) + simp(1) + simp(2) + " = " + rT(tot, m)) + " : on simplifie chaque racine, puis on additionne les racines semblables.",
{ ctx: "somme-coef", radical: true, canon: tot + "√" + m,
guide: [GSR("Simplifie le premier terme " + M(term(0)) + " :", cs[0] * ks[0] * Math.sqrt(m), M(rT(cs[0] * ks[0], m)) + "."),
GS("Les trois termes sont des multiples de " + M("\\sqrt{" + m + "}") + ". Somme des nombres devant " + M("\\sqrt{" + m + "}") + " ?", tot, M(cs[0] * ks[0] + (cs[1] * ks[1] < 0 ? " - " : " + ") + Math.abs(cs[1] * ks[1]) + (cs[2] * ks[2] < 0 ? " - " : " + ") + Math.abs(cs[2] * ks[2]) + " = " + tot) + "."),
GSR("Résultat ?", tot * Math.sqrt(m), M(rT(tot, m)) + ".")],
traps: [TR((cs[0] + ks[0] + cs[1] + ks[1] + cs[2] + ks[2]) * Math.sqrt(m), "Le nombre qui sort de la racine se MULTIPLIE par le coefficient : " + M(Math.abs(cs[0]) + "\\sqrt{" + ks[0] * ks[0] * m + "} = " + Math.abs(cs[0]) + " \\cdot " + ks[0] + "\\sqrt{" + m + "}") + "."),
TR((Math.abs(cs[0] * ks[0]) + Math.abs(cs[1] * ks[1]) + Math.abs(cs[2] * ks[2])) * Math.sqrt(m), "Attention aux signes « − » devant les termes.")] }); });
RP[3].push(() => { const [p, q] = twoP(), a = R.int(2, 6), b = R.int(2, 6), c = pk([1, 2, 3]), A = a * a * p, B = b * b * q, k = c * a * b;
return Qv("Calcule " + M(rT(c, A) + " \\cdot \\sqrt{" + B + "}") + " et écris le résultat sous la forme " + M("a\\sqrt{b}") + ", avec " + M("b") + " le plus petit possible.", k * Math.sqrt(p * q),
M("\\sqrt{" + A + "} = " + a + "\\sqrt{" + p + "}") + " et " + M("\\sqrt{" + B + "} = " + b + "\\sqrt{" + q + "}") + " ; " + M((c > 1 ? c + " \\cdot " : "") + a + " \\cdot " + b + " \\cdot \\sqrt{" + p + " \\cdot " + q + "} = " + k + "\\sqrt{" + p * q + "}") + ".",
{ ctx: "produit-radicaux", radical: true, canon: k + "√" + p * q,
guide: [GSR("Simplifie " + M("\\sqrt{" + A + "}") + " :", a * Math.sqrt(p), M(a + "\\sqrt{" + p + "}") + "."), GSR("Simplifie " + M("\\sqrt{" + B + "}") + " :", b * Math.sqrt(q), M(b + "\\sqrt{" + q + "}") + "."),
GSR("Multiplie les nombres devant, et les racines entre elles :", k * Math.sqrt(p * q), M(k + "\\sqrt{" + p * q + "}") + ".")],
traps: [TR(k * p * q, M("\\sqrt{" + p + "} \\cdot \\sqrt{" + q + "} = \\sqrt{" + p * q + "}") + " : la racine reste."), TR(k * (Math.sqrt(p) + Math.sqrt(q)), "On multiplie les racines, on ne les additionne pas.")] }); });
RP[3].push(() => { let p, q, a, N0; do { [p, q] = twoP(); a = R.int(2, 5); N0 = a * a * p * q; } while (N0 > 1500);
const [c, d] = pk([[1, 1], [2, 1], [6, 2], [4, 2], [6, 3], [9, 3], [10, 5]]), f = c / d;
return Qv("Écris " + M("\\frac{" + rT(c, N0) + "}{" + rT(d, p) + "}") + " sous la forme " + M("a\\sqrt{b}") + ", avec " + M("b") + " le plus petit possible.", f * a * Math.sqrt(q),
M("\\frac{" + rT(c, N0) + "}{" + rT(d, p) + "} = " + (f !== 1 ? f + " \\cdot " : "") + "\\sqrt{\\frac{" + N0 + "}{" + p + "}} = " + (f !== 1 ? f + " \\cdot " : "") + "\\sqrt{" + a * a * q + "} = " + f * a + "\\sqrt{" + q + "}") + ".",
{ ctx: "quotient-radicaux", radical: true, canon: f * a + "√" + q,
guide: [...(f !== 1 ? [GS("Quotient des nombres devant les racines " + M(c + " \\div " + d) + " ?", f, M(f) + ".")] : []), GS("Quotient sous la racine " + M(N0 + " \\div " + p) + " ?", a * a * q, M(a * a * q) + "."),
GSR("Simplifie et termine :", f * a * Math.sqrt(q), M(f * a + "\\sqrt{" + q + "}") + ".")],
traps: [TR(f * a * q, "La racine de " + q + " reste : " + M("\\sqrt{" + a * a * q + "} = " + a + "\\sqrt{" + q + "}") + "."), TR(f * a * a * Math.sqrt(q), "On sort la racine de " + a * a + ", soit " + a + ".")] }); });


const TH = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]];
const CA = {
1: [
() => { const k = R.int(6, 15);
return Qv("Calcule : " + M("\\sqrt{" + k * k + "}"), k, M(k + "^2 = " + k * k) + ", donc " + M("\\sqrt{" + k * k + "} = " + k) + ".",
{ ctx: "racine", guide: [GS("Quel est le carré de " + M(k - 1) + " ?", (k - 1) ** 2, M((k - 1) ** 2) + " : trop petit."), GS("Et le carré de " + M(k) + " ?", k * k, M(k * k) + " : c'est le nombre sous la racine."), GS(M("\\sqrt{" + k * k + "}") + " = ?", k, M(k) + ".")],
traps: [TR((k * k) / 2, "La racine carrée n'est pas la moitié : on cherche le nombre qui, multiplié par lui-même, donne " + k * k + "."), TR(k + 1, M((k + 1) + "^2 = " + (k + 1) ** 2) + ", trop grand.")] }); },
() => { const k = R.int(11, 19);
return Qv("Calcule de tête : " + M(k + "^2"), k * k, M(k + "^2 = " + k + " \\cdot " + k + " = " + k + " \\cdot 10 + " + k + " \\cdot " + (k - 10) + " = " + 10 * k + " + " + k * (k - 10) + " = " + k * k) + ".",
{ ctx: "carre", guide: [GS(M(k + " \\cdot 10") + " = ?", 10 * k, M(10 * k) + "."), GS(M(k + " \\cdot " + (k - 10)) + " = ?", k * (k - 10), M(k * (k - 10)) + "."), GS(M(k + "^2") + " = ?", k * k, M(10 * k + " + " + k * (k - 10) + " = " + k * k) + ".")],
traps: [TR(2 * k, M(k + "^2") + ", c'est " + k + " · " + k + ", pas " + k + " · 2."), TR(100 + (k - 10) ** 2, "(10 + " + (k - 10) + ")² n'est pas 10² + " + (k - 10) + "² : il manque le double produit.")] }); },
() => { const k = pk([2, 3, 4, 5, 6, 10]);
return Qv("Calcule : " + M("\\sqrt[3]{" + TH(k ** 3) + "}"), k, M(k + "^3 = " + k + " \\cdot " + k + " \\cdot " + k + " = " + TH(k ** 3)) + ", donc " + M("\\sqrt[3]{" + TH(k ** 3) + "} = " + k) + ".",
{ ctx: "cube", guide: [GS("Quel est le cube de " + M(k) + " (" + M(k + " \\cdot " + k + " \\cdot " + k) + ") ?", k ** 3, M(TH(k ** 3)) + "."), GS(M("\\sqrt[3]{" + TH(k ** 3) + "}") + " = ?", k, M(k) + ".")],
traps: [TR(k ** 3 / 3, "La racine cubique n'est pas le tiers : on cherche le nombre dont le cube vaut " + k ** 3 + "."), TR(Math.sqrt(k ** 3), "Racine cubique, pas racine carrée.")] }); },
() => { const k = R.int(5, 15), c = pk([["Un carré a une aire de " + M(k * k + "\\text{ cm}^2") + ". Quelle est la longueur de son côté (en cm) ?", "aire"], ["Un potager carré mesure " + M(k * k + "\\text{ m}^2") + ". Quelle longueur de clôture faut-il pour un seul de ses côtés (en m) ?", "potager"], ["On veut ranger " + M(k * k) + " chaises en un carré parfait (autant de rangées que de chaises par rangée). Combien de chaises par rangée ?", "chaises"]]);
return Qv(c[0], k, "Côté " + M("= \\sqrt{" + k * k + "} = " + k) + " (car " + M(k + "^2 = " + k * k) + ").",
{ ctx: c[1], guide: [GS("Le côté au carré donne " + M(k * k) + " : côté " + M("= \\sqrt{" + k * k + "}") + " = ?", k, M(k) + ".")],
traps: [TR((k * k) / 4, "On ne divise pas par 4 (ça, c'est pour le périmètre)."), TR((k * k) / 2, "La racine n'est pas la moitié.")] }); },
],
2: [
() => { const a = pk([4, 9, 16, 25, 36, 49]), b = pk([4, 9, 25, 64, 81, 100].filter((x) => x !== a)), v = Math.sqrt(a * b);
return Qv("Calcule : " + M("\\sqrt{" + a + " \\cdot " + b + "}"), v, M("\\sqrt{" + a + " \\cdot " + b + "} = \\sqrt{" + a + "} \\cdot \\sqrt{" + b + "} = " + Math.sqrt(a) + " \\cdot " + Math.sqrt(b) + " = " + v) + ".",
{ ctx: "produit", guide: [GS(M("\\sqrt{" + a + "}") + " = ?", Math.sqrt(a), M(Math.sqrt(a)) + "."), GS(M("\\sqrt{" + b + "}") + " = ?", Math.sqrt(b), M(Math.sqrt(b)) + "."), GS("Produit ?", v, M(Math.sqrt(a) + " \\cdot " + Math.sqrt(b) + " = " + v) + ".")],
traps: [TR(Math.sqrt(a) + Math.sqrt(b), "√(a · b) = √a · √b : on multiplie, on n'additionne pas."), TR(a * b, "N'oublie pas la racine.")] }); },
() => { const k = pk([2, 3, 4, 5, 6, 7, 8, 9, 11, 12]), big = k > 9, n = big ? k * k / 100 : k * k / 100, v = k / 10;
return Qv("Calcule : " + M("\\sqrt{" + N(n) + "}"), v, M(N(n) + " = \\frac{" + k * k + "}{100}") + ", donc " + M("\\sqrt{" + N(n) + "} = \\frac{" + k + "}{10} = " + N(v)) + ".",
{ ctx: "decimal", guide: [GS("Écris " + M(N(n)) + " en centièmes : " + M(N(n) + " = \\frac{?}{100}") + ". Numérateur ?", k * k, M(k * k) + "."), GS(M("\\sqrt{" + k * k + "}") + " = ?", k, M(k) + "."), GS(M("\\sqrt{" + N(n) + "} = \\frac{" + k + "}{\\sqrt{100}}") + " = ?", v, M(N(v)) + ".")],
traps: [TR(k / 100, M("\\sqrt{100} = 10") + ", pas 100 : " + M("\\sqrt{" + N(n) + "} = " + N(v)) + "."), TR(n / 2, "La racine n'est pas la moitié.")] }); },
() => { const [a, b, c] = pk(TRIP);
return Qv("Calcule : " + M("\\sqrt{" + a + "^2 + " + b + "^2}"), c, M("\\sqrt{" + a * a + " + " + b * b + "} = \\sqrt{" + c * c + "} = " + c) + ".",
{ ctx: "somme-carres", guide: [GS(M(a + "^2 + " + b + "^2") + " = ?", c * c, M(a * a + " + " + b * b + " = " + c * c) + "."), GS(M("\\sqrt{" + c * c + "}") + " = ?", c, M(c) + ".")],
traps: [TR(a + b, "√(a² + b²) ≠ a + b : on calcule d'abord la somme sous la racine."), TR(c * c, "N'oublie pas la racine.")] }); },
() => { const [p, q] = pk([[1, 4], [4, 9], [9, 16], [1, 9], [16, 25], [4, 25], [9, 49], [25, 36]]), v = Math.sqrt(p) / Math.sqrt(q);
return Qv("Calcule : " + M("\\sqrt{\\frac{" + p + "}{" + q + "}}") + FA + ".", v, M("\\frac{\\sqrt{" + p + "}}{\\sqrt{" + q + "}} = \\frac{" + Math.sqrt(p) + "}{" + Math.sqrt(q) + "}") + ".",
{ ctx: "fraction", canon: Math.sqrt(p) + "/" + Math.sqrt(q), guide: [GS("Racine du numérateur ?", Math.sqrt(p), M(Math.sqrt(p)) + "."), GS("Racine du dénominateur ?", Math.sqrt(q), M(Math.sqrt(q)) + "."), GS(M("\\sqrt{\\frac{" + p + "}{" + q + "}}") + " = ?", v, M("\\frac{" + Math.sqrt(p) + "}{" + Math.sqrt(q) + "}") + ".")],
traps: [TR(p / q / 2, "La racine n'est pas la moitié."), TR(p / Math.sqrt(q), "Il faut prendre la racine du numérateur aussi.")] }); },
],
3: [
() => { const k = pk([2, 3, 4, 5]), neg = R.rand() < 0.5, dec = !neg, v = neg ? -k : k / 10, n = neg ? -(k ** 3) : (k ** 3) / 1000;
return Qv("Calcule : " + M("\\sqrt[3]{" + N(n) + "}"), v, neg ? M("(" + -k + ")^3 = " + -(k ** 3)) + " : la racine cubique d'un nombre négatif existe, " + M("\\sqrt[3]{" + n + "} = " + -k) + "." : M(N(n) + " = \\frac{" + k ** 3 + "}{1000}") + " et " + M("\\sqrt[3]{1000} = 10") + " : " + M("\\sqrt[3]{" + N(n) + "} = " + N(v)) + ".",
{ ctx: neg ? "cube-negatif" : "cube-decimal", guide: neg ? [GS("Cube de " + M(k) + " ?", k ** 3, M(k ** 3) + "."), GS("Un cube garde le signe : " + M("(" + -k + ")^3") + " = ?", -(k ** 3), M(-(k ** 3)) + "."), GS(M("\\sqrt[3]{" + n + "}") + " = ?", v, M(v) + ".")] : [GS(M(N(n)) + " en millièmes : numérateur ?", k ** 3, M(N(n) + " = \\frac{" + k ** 3 + "}{1000}") + "."), GS(M("\\sqrt[3]{" + k ** 3 + "}") + " = ?", k, M(k) + "."), GS(M("\\sqrt[3]{" + N(n) + "}") + " = ?", v, M(N(v)) + " (car " + M("\\sqrt[3]{1000} = 10") + ").")],
traps: neg ? [TR(k, "Le cube d'un négatif est négatif : la racine cubique de " + n + " est négative.")] : [TR(k / 100, M("\\sqrt[3]{1000} = 10") + ", donc on divise par 10."), TR(k / 1000, "La racine cubique de 1000 est 10, pas 1000.")] }); },
() => { const n = R.int(30, 400), f = Math.floor(Math.sqrt(n)); if (f * f === n) return null; const v = (f + 1) ** 2;
return Qv("Quel est le plus petit carré parfait strictement supérieur à " + M(n) + " ?", v, M(f + "^2 = " + f * f + " < " + n + " < " + (f + 1) + "^2 = " + v) + " : c'est " + M(v) + ".",
{ ctx: "encadrer", guide: [GS("Plus grand entier dont le carré est inférieur à " + M(n) + " ?", f, M(f + "^2 = " + f * f) + "."), GS("Carré suivant, " + M((f + 1) + "^2") + " = ?", v, M(v) + ".")],
traps: [TR(f * f, M(f * f) + " est plus petit que " + n + "."), TR(f + 1, "On demande le carré parfait, pas sa racine.")] }); },
() => { const k = pk([2, 3, 4, 5, 6, 10]), V = k ** 3, A = 6 * k * k, c = pk([["Un dé cubique a un volume de " + M(TH(V) + "\\text{ cm}^3") + ". Quelle est l'aire totale de ses six faces (en cm²) ?", "de"], ["Une boîte cubique contient exactement " + M(TH(V) + "\\text{ cm}^3") + ". Combien de cm² de carton faut-il pour ses six faces ?", "boite"], ["Un bloc de glace cubique a un volume de " + M(TH(V) + "\\text{ dm}^3") + ". Quelle est l'aire de ses six faces (en dm²) ?", "glace"]]);
return Qv(c[0], A, "Arête " + M("= \\sqrt[3]{" + TH(V) + "} = " + k) + " ; une face : " + M(k + "^2 = " + k * k) + " ; six faces : " + M("6 \\cdot " + k * k + " = " + A) + ".",
{ ctx: "cube-" + c[1], guide: [GS("Arête " + M("= \\sqrt[3]{" + TH(V) + "}") + " = ?", k, M(k) + "."), GS("Aire d'une face ?", k * k, M(k + "^2 = " + k * k) + "."), GS("Aire des six faces ?", A, M("6 \\cdot " + k * k + " = " + A) + ".")],
traps: [TR(k * k, "C'est l'aire d'une seule face ; un cube en a six."), TR(V / 6, "On passe par l'arête : racine cubique du volume.")] }); },
() => { const [a, b, v] = pk([[2, 8, 4], [3, 12, 6], [2, 18, 6], [5, 20, 10], [3, 27, 9], [2, 32, 8], [6, 24, 12]]);
return Qv("Calcule : " + M("\\sqrt{" + a + "} \\cdot \\sqrt{" + b + "}"), v, M("\\sqrt{" + a + "} \\cdot \\sqrt{" + b + "} = \\sqrt{" + a + " \\cdot " + b + "} = \\sqrt{" + a * b + "} = " + v) + ".",
{ ctx: "produit-racines", guide: [GS("On regroupe sous une seule racine : " + M(a + " \\cdot " + b) + " = ?", a * b, M(a * b) + "."), GS(M("\\sqrt{" + a * b + "}") + " = ?", v, M(v) + ".")],
traps: [TR(Math.sqrt(a + b), "√a · √b = √(a · b), pas √(a + b)."), TR(a * b, "N'oublie pas la racine.")] }); },
],
};

CA[2] = [CA[2][1], CA[2][2], () => { const k = R.int(11, 30), v = k * k;
return Qv("Quel nombre positif a pour carré " + M(TH(v)) + " ?", k, M(k + "^2 = " + TH(v)) + ", donc " + M("\\sqrt{" + TH(v) + "} = " + k) + ".",
{ ctx: "carre-3chiffres", guide: [GS("Le carré de " + M(Math.floor(k / 10) * 10) + " ?", (Math.floor(k / 10) * 10) ** 2, M((Math.floor(k / 10) * 10) ** 2) + " : on est proche."), GS("Le nombre ?", k, M(k) + ".")], traps: [TR(v / 2, "On cherche le nombre qui, multiplié par lui-même, donne " + TH(v) + ".")] }); }];
CA[3] = [CA[3][1], CA[3][2], () => { const [a, b, c] = pk(TRIP), A = c * c;
return Qv("Calcule " + M("\\sqrt{" + a + "^2 + " + b + "^2}") + ".", c, M(a + "^2 + " + b + "^2 = " + a * a + " + " + b * b + " = " + A) + ", et " + M("\\sqrt{" + A + "} = " + c) + ".",
{ ctx: "racine-somme", guide: [GS("Somme sous la racine ?", A, M(A) + "."), GS("Racine ?", c, M(c) + ".")], traps: [TR(a + b, "La racine d'une somme n'est pas la somme des racines.")] }); }];


const PV = {
1: [
() => { const t = pk([5, 10, 15, 20, 25, 30, 50]), p = 20 * R.int(2, 15), inc = (p * t) / 100, v = p + inc, c = pk([["Un article coûte", "son prix augmente"], ["Un abonnement de fitness coûte", "son prix augmente"], ["Une place de concert coûte", "le prix augmente"]]);
return Qv(c[0] + " " + M(p) + " CHF ; " + c[1] + " de " + M(t + "\\,\\%") + ". Nouveau prix (en CHF) ?", v, "Augmentation : " + M("\\frac{" + t + "}{100} \\cdot " + p + " = " + N(inc)) + " CHF ; nouveau prix " + M(p + " + " + N(inc) + " = " + N(v)) + " CHF.",
{ ctx: "hausse", guide: [GS("Montant de l'augmentation : " + M(t + "\\,\\%") + " de " + M(p) + " = ?", inc, M(N(inc)) + " CHF."), GS("Nouveau prix ?", v, M(p + " + " + N(inc) + " = " + N(v)) + " CHF.")],
traps: [TR(inc, "C'est l'augmentation ; il faut l'ajouter au prix de départ."), TR(p + t, "On ajoute " + t + " %, pas " + t + " CHF.")] }); },
() => { const t = pk([10, 15, 20, 25, 30, 40]), p = 20 * R.int(2, 15), red = (p * t) / 100, v = p - red, c = pk([["Un jean à", "est soldé"], ["Un vélo à", "bénéficie d'une réduction"], ["Une console à", "est en promotion"]]);
return Qv(c[0] + " " + M(p) + " CHF " + c[1] + " de " + M(t + "\\,\\%") + ". Combien le paie-t-on (en CHF) ?", v, "Réduction : " + M("\\frac{" + t + "}{100} \\cdot " + p + " = " + N(red)) + " CHF ; prix " + M(p + " - " + N(red) + " = " + N(v)) + " CHF.",
{ ctx: "baisse", guide: [GS("Montant de la réduction ?", red, M(N(red)) + " CHF."), GS("Prix payé ?", v, M(p + " - " + N(red) + " = " + N(v)) + " CHF.")],
traps: [TR(red, "C'est la réduction ; il faut la retirer du prix."), TR(p - t, "On retire " + t + " %, pas " + t + " CHF.")] }); },
() => { const t = pk([3, 5, 8, 12, 15, 20, 25, 40, 60]), up = R.rand() < 0.5, v = 1 + (up ? t : -t) / 100;
return Qv((up ? "Augmenter" : "Diminuer") + " une quantité de " + M(t + "\\,\\%") + " revient à la multiplier par quel nombre ?", v, M("100\\,\\% " + (up ? "+ " : "- ") + t + "\\,\\% = " + (100 + (up ? t : -t)) + "\\,\\%") + ", soit " + M(N(v)) + ".",
{ ctx: "coefficient", guide: [GS("On garde 100 % de la quantité, " + (up ? "plus" : "moins") + " " + M(t + "\\,\\%") + " : combien de % au total ?", 100 + (up ? t : -t), M(100 + (up ? t : -t) + "\\,\\%") + "."), GS("En nombre décimal (÷ 100) ?", v, M(N(v)) + ".")],
traps: [TR(t / 100, "Multiplier par " + N(t / 100) + " donnerait seulement le montant de la variation."), TR(1 + (up ? -t : t) / 100, up ? "Augmenter : le coefficient est plus grand que 1." : "Diminuer : le coefficient est plus petit que 1.")] }); },
],
2: [
() => { const a = 20 * R.int(2, 15), t = pk([-40, -25, -20, -10, 10, 15, 20, 25, 50, 75]), b = (a * (100 + t)) / 100, c = pk(["Le prix d'un article passe", "Le nombre d'abonnés d'une chaîne passe", "La fréquentation d'une piscine passe"]);
return Qv(c + " de " + M(a) + " à " + M(N(b)) + ". Quel est le pourcentage de variation ? (Réponds par un nombre, négatif pour une baisse.)", t, "Variation : " + M(N(b) + " - " + a + " = " + N(b - a)) + " ; " + M("\\frac{" + N(b - a) + "}{" + a + "} = " + N(t / 100)) + ", soit " + M(t + "\\,\\%") + ".",
{ ctx: "taux", guide: [GS("Variation (arrivée − départ) ?", b - a, M(N(b - a)) + "."), GS("On divise par la valeur de départ " + M(a) + " : ?", t / 100, M(N(t / 100)) + "."), GS("En pour cent ?", t, M(t + "\\,\\%") + ".")],
traps: [TR(r6(((b - a) / b) * 100), "Le pourcentage se calcule sur la valeur de DÉPART, pas d'arrivée."), TR(-t, "Attention au signe : " + (t > 0 ? "c'est une hausse." : "c'est une baisse."))] }); },
() => { const t = pk([10, 20, 25, 50, 60, 5]), p = 20 * R.int(2, 12), np = r6(p * (1 + t / 100));
return Qv("Après une augmentation de " + M(t + "\\,\\%") + ", un article coûte " + M(N(np)) + " CHF. Quel était son prix avant (en CHF) ?", p, "Le prix a été multiplié par " + M(N(1 + t / 100)) + " ; on divise : " + M(N(np) + " \\div " + N(1 + t / 100) + " = " + p) + " CHF.",
{ ctx: "avant-hausse", guide: [GS("Par quel nombre le prix de départ a-t-il été multiplié ?", 1 + t / 100, M(N(1 + t / 100)) + "."), GS("Prix de départ " + M("= " + N(np) + " \\div " + N(1 + t / 100)) + " = ?", p, M(p) + " CHF.")],
traps: [TR(r6(np * (1 - t / 100)), "On ne retire pas " + t + " % du nouveau prix : la hausse portait sur l'ancien."), TR(r6(np - t), "Ce sont des pourcents, pas des francs.")] }); },
() => { const c = pk([["Un loyer mensuel de", "augmente de", 1, [1200, 1500, 1800, 2000, 2400]], ["Un salaire mensuel de", "augmente de", 1, [4000, 4500, 5000, 6000]], ["La facture d'électricité annuelle de", "baisse de", -1, [800, 900, 1200, 1500]]]), p = pk(c[3]), t = pk([2, 3, 4, 5, 8]), v = r6(p * (1 + (c[2] * t) / 100));
return Qv(c[0] + " " + M(TH(p)) + " CHF " + c[1] + " " + M(t + "\\,\\%") + ". Nouveau montant (en CHF) ?", v, M(TH(p) + " \\cdot " + N(1 + (c[2] * t) / 100) + " = " + TH(v)) + " CHF.",
{ ctx: "quotidien", guide: [GS("Coefficient multiplicateur ?", 1 + (c[2] * t) / 100, M(N(1 + (c[2] * t) / 100)) + "."), GS("Nouveau montant ?", v, M(TH(p) + " \\cdot " + N(1 + (c[2] * t) / 100) + " = " + TH(v)) + " CHF.")],
traps: [TR(r6((p * t) / 100), "C'est seulement la variation."), TR(r6(p * (1 - (c[2] * t) / 100)), c[2] > 0 ? "Le montant augmente." : "Le montant baisse.")] }); },
],
3: [
() => { const a = pk([10, 20, 25, 50]), b = pk([10, 20, 25, 40, 50]), v = r6(((1 + a / 100) * (1 - b / 100) - 1) * 100); if (v === 0 || a === b && R.rand() < 0.3) return null;
return Qv("Un prix augmente de " + M(a + "\\,\\%") + ", puis baisse de " + M(b + "\\,\\%") + ". Quelle est la variation globale en pour cent ? (Négatif pour une baisse.)", v, "Coefficients " + M(N(1 + a / 100)) + " puis " + M(N(1 - b / 100)) + " ; " + M(N(1 + a / 100) + " \\cdot " + N(1 - b / 100) + " = " + N(r6((1 + a / 100) * (1 - b / 100)))) + ", soit " + M((v > 0 ? "+" : "") + N(v) + "\\,\\%") + ".",
{ ctx: "successives", guide: [GS("Coefficient de la hausse ?", 1 + a / 100, M(N(1 + a / 100)) + "."), GS("Coefficient de la baisse ?", 1 - b / 100, M(N(1 - b / 100)) + "."), GS("Coefficient global (produit) ?", r6((1 + a / 100) * (1 - b / 100)), M(N(r6((1 + a / 100) * (1 - b / 100)))) + "."), GS("Variation en % ?", v, M(N(v) + "\\,\\%") + ".")],
traps: [TR(a - b, "Les pourcentages ne s'additionnent pas : la baisse porte sur le prix déjà augmenté."), TR(-v, "Attention au signe.")] }); },
() => { const t = pk([10, 20, 25, 40]), x = 20 * R.int(3, 20), y = r6(x * (1 - t / 100));
return Qv("Après une baisse de " + M(t + "\\,\\%") + ", un prix vaut " + M(N(y)) + " CHF. Quel était le prix de départ (en CHF) ?", x, M(N(y) + " \\div " + N(1 - t / 100) + " = " + x) + " CHF (on divise, on n'ajoute pas " + t + " %).",
{ ctx: "avant-baisse", guide: [GS("Coefficient de la baisse ?", 1 - t / 100, M(N(1 - t / 100)) + "."), GS("Prix de départ " + M("= " + N(y) + " \\div " + N(1 - t / 100)) + " = ?", x, M(x) + " CHF.")],
traps: [TR(r6(y * (1 + t / 100)), "Ajouter " + t + " % au prix soldé ne redonne pas le prix de départ."), TR(r6(y + t), "Ce sont des pourcents, pas des francs.")] }); },
() => { const ht = 10 * R.int(3, 60), ttc = r6(ht * 1.081), ask = pk(["ht", "tva"]), C = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", "{,}"));
return Qv("En Suisse, la TVA normale est de " + M("8{,}1\\,\\%") + ". Un appareil coûte " + M(C(ttc)) + " CHF TVA comprise. " + (ask === "ht" ? "Quel est son prix hors taxe (en CHF) ?" : "Quel est le montant de la TVA (en CHF) ?"), ask === "ht" ? ht : r6(ttc - ht), "Prix hors taxe " + M("= " + C(ttc) + " \\div 1{,}081 = " + ht) + " CHF" + (ask === "tva" ? " ; TVA " + M("= " + C(ttc) + " - " + ht + " = " + C(r6(ttc - ht))) + " CHF" : "") + ".",
{ ctx: "tva-" + ask, guide: [GS("Coefficient de la TVA ?", 1.081, M("1 + 0{,}081 = 1{,}081") + "."), GS("Prix hors taxe ?", ht, M(C(ttc) + " \\div 1{,}081 = " + ht) + " CHF.")].concat(ask === "tva" ? [GS("Montant de la TVA ?", r6(ttc - ht), M(C(ttc) + " - " + ht + " = " + C(r6(ttc - ht))) + " CHF.")] : []),
traps: [TR(r6(ttc * (1 - 0.081)), "Retirer 8,1 % du prix TTC ne donne pas le prix HT : la TVA est calculée sur le prix HT."), TR(r6(ttc * 0.081), "La TVA se calcule sur le prix hors taxe, pas sur le prix TTC.")] }); },
],
};

const PROBS = {
carres: [() => P("Un carrelage carré est formé de 196 dalles carrées identiques de 30 cm de côté.", [["a) Nombre de dalles sur un côté", 14], ["b) Côté du carrelage (m)", 4.2], ["c) Aire du carrelage (m²)", 17.64]], ["√196.", "14 · 0,3 m."], "a) " + M("\\sqrt{196} = 14") + " ; b) " + M("14 \\cdot 0{,}3 = 4{,}2") + " m ; c) " + M("4{,}2^2 = 17{,}64") + " m².")],
pctvar: [() => P("Un vélo coûte 800 CHF. Il augmente de 10 %, puis il est soldé à −20 %.", [["a) Prix après la hausse (CHF)", 880], ["b) Prix soldé (CHF)", 704], ["c) Variation globale (%, négatif pour une baisse)", -12]], ["800 · 1,1.", "880 · 0,8."], "a) 880 ; b) 704 ; c) " + M("1{,}1 \\cdot 0{,}8 = 0{,}88") + " : " + M("-12\\,\\%") + " (et non −10 %).")],
rel: [() => P("À Genève, la température passe de −6 °C à 7 h à +9 °C à 14 h, puis baisse de 11 °C jusqu'à minuit.", [["a) Hausse entre 7 h et 14 h (°C)", 15], ["b) Température à minuit (°C)", -2], ["c) Moyenne des trois relevés (°C)", 1 / 3]], ["9 − (−6).", "9 − 11."], "a) " + M("9 - (-6) = 15") + " ; b) " + M("9 - 11 = -2") + " ; c) " + M("\\frac{-6 + 9 - 2}{3} = \\frac{1}{3}") + ".")],
fracops: [() => P("Calcule A = 1/2 − 3/4 · 2/3 et B = (1/2 − 3/4) · 2/3 (fractions acceptées).", [["a) A", 0], ["b) B", -1 / 6], ["c) A − B", 1 / 6]], ["A : le produit d'abord.", "B : la parenthèse d'abord."], "a) " + M("\\frac{1}{2} - \\frac{1}{2} = 0") + " ; b) " + M("-\\frac{1}{4} \\cdot \\frac{2}{3} = -\\frac{1}{6}") + " ; c) " + M("\\frac{1}{6}") + ".")],
racprop: [() => P("Un carré a une aire de 50 cm².", [["a) Son côté vaut a√2 : a ?", 5], ["b) Sa diagonale (cm)", 10], ["c) Aire du carré construit sur la diagonale (cm²)", 100]], ["√50 = √(25 · 2).", "Diagonale = côté · √2."], "a) " + M("5\\sqrt{2}") + " ; b) " + M("5\\sqrt{2} \\cdot \\sqrt{2} = 10") + " ; c) " + M("100") + ".")],
};


const camarade = () => pk(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
RA[2].push(() => { let [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]); if (R.rand() < 0.5) [a, b] = [b, a]; const w = camarade();
return Qv(w + " écrit : « " + M("\\sqrt{" + a * a + " + " + b * b + "} = \\sqrt{" + a * a + "} + \\sqrt{" + b * b + "} = " + a + " + " + b + " = " + (a + b)) + " ». Trouve l'erreur, puis calcule correctement " + M("\\sqrt{" + a * a + " + " + b * b + "}") + ".", c,
"Erreur : la racine d'une somme n'est pas la somme des racines. On calcule d'abord sous la racine : " + M("\\sqrt{" + a * a + " + " + b * b + "} = \\sqrt{" + c * c + "} = " + c) + ". (Contrôle : " + M(c + "^2 = " + c * c) + ", alors que " + M((a + b) + "^2 = " + (a + b) * (a + b)) + ".)",
{ ctx: "erreur", guide: [GS("D'abord sous la racine : " + M(a * a + " + " + b * b) + " = ?", c * c, M(c * c) + "."), GS(M("\\sqrt{" + c * c + "}") + " = ?", c, M(c) + ", car " + M(c + "^2 = " + c * c) + ".")],
traps: [TR(a + b, "C'est le résultat de " + w + " : " + M("\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}") + ".")] }); });
PV[2].push(() => { const t = pk([10, 20, 30, 40, 50]), p = pk([80, 120, 160, 200, 240, 400, 480]), p1 = r6(p * (1 + t / 100)), red = r6(p1 * t / 100), v = r6(p1 - red), w = camarade(), c = pk([["Le prix d'un vélo", "velo"], ["Le prix d'une trottinette", "trottinette"], ["Le prix d'un abonnement", "abonnement"]]);
return Qv(c[0] + " de " + M(p) + " CHF augmente de " + M(t + "\\,\\%") + ", puis baisse de " + M(t + "\\,\\%") + ". " + w + " affirme : « +" + t + " % puis −" + t + " %, ça s'annule : on revient à " + M(p) + " CHF ». Trouve l'erreur, puis donne le prix final (en CHF).", v,
"Erreur : la baisse se calcule sur le <b>nouveau</b> prix, plus grand. Hausse : " + M(p + " \\cdot " + N(1 + t / 100) + " = " + N(p1)) + " CHF ; baisse : " + M(N(p1) + " \\cdot " + N(1 - t / 100) + " = " + N(v)) + " CHF, moins que le prix de départ.",
{ ctx: "erreur", guide: [GS("Prix après la hausse de " + M(t + "\\,\\%") + " ?", p1, M(p + " \\cdot " + N(1 + t / 100) + " = " + N(p1)) + " CHF."), GS("Montant de la baisse : " + M(t + "\\,\\%") + " de " + M(N(p1)) + " ?", red, M(N(red)) + " CHF (plus que la hausse de " + M(N(r6(p * t / 100))) + " CHF)."), GS("Prix final ?", v, M(N(p1) + " - " + N(red) + " = " + N(v)) + " CHF.")],
traps: [TR(p, "C'est l'affirmation de " + w + " : les deux " + t + " % ne portent pas sur le même prix."), TR(p1, "C'est le prix après la hausse ; il reste la baisse.")] }); });
const ALL = { rel: RE, fracops: FO, rac: RA, racprop: RP, carres: CA, pctvar: PV };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
rel: "Addition : même signe → on additionne les distances ; signes contraires → on soustrait. Soustraire, c'est ajouter l'opposé. Produit et quotient : même signe → +, signes contraires → −.",
fracops: "Signe d'abord, puis priorités : × et : avant + et −. Diviser, c'est multiplier par l'inverse. Simplifie à la fin (ou avant de multiplier).",
rac: "La racine carrée de a est le nombre positif dont le carré vaut a : √49 = 7. Pour l'encadrer, cherche les carrés parfaits voisins : 7² = 49 < 55 < 64 = 8². La racine cubique de a est le nombre dont le cube vaut a : ∛125 = 5.",
racprop: "√(a · b) = √a · √b et √(a ÷ b) = √a ÷ √b ; sors les carrés parfaits : √72 = √(36 · 2) = 6√2. On additionne seulement des racines semblables : 2√3 + 5√3 = 7√3. Mais √(a + b) ≠ √a + √b. Racine cubique : ∛(−8) = −2, ∛1080 = ∛(216 · 5) = 6∛5.",
carres: "Carrés à connaître de 1 à 20 ; la racine carrée « défait » le carré, la racine cubique « défait » le cube. Attention : √(a + b) n'est pas √a + √b.",
pctvar: "+t % : multiplier par 1 + t/100 ; −t % : par 1 − t/100. Pour revenir au départ, on divise. Variations successives : on multiplie les coefficients.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
rel: ["Additionner, soustraire, multiplier", "Priorités, puissances, écarts", "Expressions, moyennes, enchaînements"],
fracops: ["Différence négative, produit, quotient", "Priorités, parenthèses", "Fractions étagées, carrés, problèmes"],
rac: ["Carrés parfaits, décimaux, côté d'un carré, cubes parfaits", "Encadrer, périmètre à partir de l'aire, arête d'un cube", "Même aire, somme d'aires, aire d'un cube"],
racprop: ["Racine cubique (aussi négative), produits, carré d'une racine", "Extraire (aussi de grands nombres), quotients, racine cubique (aussi négative), encadrer", "Sommes de racines (avec coefficients), produits et quotients de radicaux, longueurs exactes, √ + ∛"],
carres: ["Racines, carrés, cubes, côté d'un carré", "Décimaux, sommes de carrés, carrés à 3 chiffres", "Encadrer, aire d'un cube, racine d'une somme"],
pctvar: ["Hausse, réduction, coefficient", "Taux de variation, prix avant hausse, quotidien", "Variations successives, prix avant baisse, TVA"],
});
})();



(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const r6 = (v) => +(+v).toFixed(6);
const N = (v) => String(r6(v)).replace(".", "{,}");
const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.radical ? { radical: true } : {}, o.pi ? { pi: true } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const RS = (k, m) => M((k === 1 ? "" : k) + "\\sqrt{" + m + "}");
const RC = (k, m) => (k === 1 ? "" : k) + "√" + m;
const EXA = " (valeur exacte, touche √)";


const EU = {
1: [
() => { const [p, q] = pk([[1, 4], [2, 8], [4, 9], [3, 12], [1, 9], [4, 16], [9, 16]]), h = Math.sqrt(p * q);
return Qv("Dans un triangle rectangle, la hauteur issue de l'angle droit découpe l'hypoténuse en segments de " + M(p) + " cm et " + M(q) + " cm. Calcule la hauteur (en cm).", h, "Théorème de la hauteur : " + M("h^2 = p \\cdot q = " + p * q) + ", donc " + M("h = " + h) + " cm.",
{ ctx: "hauteur", fig: GF.altitude(p, q, { lp: p + " cm", lq: q + " cm", lh: "h = ?" }), guide: [GS(M("h^2 = p \\cdot q") + " = ?", p * q, M(p * q) + "."), GS(M("h") + " = ?", h, M(h) + " cm.")], traps: [TR((p + q) / 2, "C'est h² = p · q (produit), pas la moyenne."), TR(p * q, "N'oublie pas la racine.")] }); },
() => { const [p, c] = pk([[4, 9], [2, 8], [1, 9], [9, 16], [4, 25], [3, 12]]), a = Math.sqrt(p * c);
return Qv("Un triangle est rectangle en " + M("C") + ", d'hypoténuse " + M("c = " + c) + " cm. La projection de la cathète " + M("a") + " sur l'hypoténuse mesure " + M(p) + " cm. Calcule " + M("a") + " (en cm).", a, "Théorème d'Euclide : " + M("a^2 = p \\cdot c = " + p * c) + ", " + M("a = " + a) + " cm.",
{ ctx: "cathete", fig: GF.altitude(p, c - p, { lp: p + " cm", lq: "", lh: "", lc: "c = " + c + " cm", la: "a = ?" }), guide: [GS(M("a^2 = p \\cdot c") + " = ?", p * c, M(p * c) + "."), GS(M("a") + " = ?", a, M(a) + " cm.")], traps: [TR(Math.sqrt(p * (c - p)), "Euclide : a² = p · c (hypoténuse entière), pas p · q."), TR(p * c, "N'oublie pas la racine.")] }); },
() => { const [a, c] = pk([[6, 9], [6, 12], [10, 20], [12, 16], [15, 25], [8, 16]]), p = (a * a) / c;
return Qv("Un triangle rectangle a une hypoténuse de " + M(c) + " cm et une cathète " + M("a = " + a) + " cm. Calcule la projection " + M("p") + " de " + M("a") + " sur l'hypoténuse (en cm).", p, M("a^2 = p \\cdot c") + " : " + M("p = \\frac{" + a * a + "}{" + c + "} = " + N(p)) + " cm.",
{ ctx: "projection", fig: GF.altitude(p, c - p, { lp: "p = ?", lq: "", lh: "", la: "a = " + a + " cm", lc: "c = " + c + " cm" }), guide: [GS(M("a^2") + " = ?", a * a, M(a * a) + "."), GS(M("p = a^2 : c") + " = ?", p, M(N(p)) + " cm.")], traps: [TR(a * a * c, "On divise a² par c."), TR(c - a, "La projection n'est pas une différence de longueurs.")] }); },
],
2: [
() => { const [a, b, c] = pk([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), h = (a * b) / c;
return Qv("Un triangle rectangle a des cathètes de " + M(a) + " cm et " + M(b) + " cm. Calcule la hauteur relative à l'hypoténuse (en cm, valeur exacte).", h, M("c = " + c) + " ; aire " + M("\\frac{a \\cdot b}{2} = \\frac{c \\cdot h}{2}") + ", donc " + M("h = \\frac{" + a * b + "}{" + c + "} = " + N(h)) + " cm.",
{ ctx: "h-aire", fig: GF.altitude((a * a) / c, (b * b) / c, { lp: "", lq: "", lh: "h = ?", la: a + " cm", lb: b + " cm" }), guide: [GS("Hypoténuse " + M("c") + " ?", c, M(c) + " cm."), GS(M("h = \\frac{a \\cdot b}{c}") + " ?", h, M(N(h)) + " cm.")], traps: [TR((a + b) / 2, "Utilise l'aire : a · b = c · h."), TR(a * b, "Divise par l'hypoténuse.")] }); },
() => { const [h, p] = pk([[6, 4], [6, 3], [12, 9], [8, 4], [10, 5], [12, 8]]), q = (h * h) / p;
return Qv("Dans un triangle rectangle, la hauteur relative à l'hypoténuse mesure " + M(h) + " cm et l'un des segments de l'hypoténuse " + M(p) + " cm. Calcule l'autre segment (en cm).", q, M("h^2 = p \\cdot q") + " : " + M("q = \\frac{" + h * h + "}{" + p + "} = " + N(q)) + " cm.",
{ ctx: "segment", fig: GF.altitude(p, q, { lp: p + " cm", lq: "?", lh: "h = " + h + " cm" }), guide: [GS(M("h^2") + " ?", h * h, M(h * h) + "."), GS(M("q = h^2 : p") + " ?", q, M(N(q)) + " cm.")], traps: [TR(h - p, "Ce n'est pas une différence : h² = p · q."), TR(h * h * p, "On divise h² par p.")] }); },
() => { const [a, p] = pk([[6, 4], [10, 5], [12, 8], [15, 9], [20, 16]]), c = (a * a) / p;
return Qv("Dans un triangle rectangle, une cathète mesure " + M(a) + " cm et sa projection sur l'hypoténuse " + M(p) + " cm. Calcule l'hypoténuse (en cm).", c, M("a^2 = p \\cdot c") + " : " + M("c = \\frac{" + a * a + "}{" + p + "} = " + N(c)) + " cm.",
{ ctx: "hypotenuse", fig: GF.altitude(p, c - p, { lp: p + " cm", lq: "", lh: "", la: a + " cm", lc: "c = ?" }), guide: [GS(M("a^2") + " ?", a * a, M(a * a) + "."), GS(M("c") + " ?", c, M(N(c)) + " cm.")], traps: [TR(Math.sqrt(a * a - p * p), "Ça, c'est la hauteur (Pythagore dans le petit triangle) ; on demande c."), TR(a + p, "Utilise a² = p · c.")] }); },
],
3: [
() => { const [p, q] = pk([[9, 16], [4, 9], [1, 4], [4, 16], [2, 8]]), h = Math.sqrt(p * q), A = ((p + q) * h) / 2;
return Qv("La hauteur issue de l'angle droit d'un triangle rectangle découpe l'hypoténuse en " + M(p) + " cm et " + M(q) + " cm. Calcule l'aire du triangle (en cm²).", A, M("h = \\sqrt{" + p * q + "} = " + h) + " ; " + M("A = \\frac{" + (p + q) + " \\cdot " + h + "}{2} = " + N(A)) + " cm².",
{ ctx: "aire", fig: GF.altitude(p, q, { lp: p + " cm", lq: q + " cm", lh: "h" }), guide: [GS(M("h") + " ?", h, M(h) + " cm."), GS("Hypoténuse " + M("p + q") + " ?", p + q, M(p + q) + " cm."), GS("Aire ?", A, M(N(A)) + " cm².")], traps: [TR((p + q) * h, "Aire d'un triangle : base · hauteur ÷ 2."), TR((p * q) / 2, "Calcule d'abord h.")] }); },
() => { const [p, q, a, b] = pk([[9, 16, 15, 20], [3.6, 6.4, 6, 8], [1.8, 3.2, 3, 4], [25, 144, 65, 156]]), c = p + q, per = a + b + c;
return Qv("Dans un triangle rectangle, la hauteur relative à l'hypoténuse découpe celle-ci en " + M(N(p)) + " cm et " + M(N(q)) + " cm. Calcule le périmètre du triangle (en cm).", per, M("c = " + N(c)) + " ; " + M("a = \\sqrt{" + N(p) + " \\cdot " + N(c) + "} = " + a) + " ; " + M("b = \\sqrt{" + N(q) + " \\cdot " + N(c) + "} = " + b) + " ; périmètre " + M(N(per)) + " cm.",
{ ctx: "perimetre", fig: GF.altitude(p, q, { lp: N(p) + " cm", lq: N(q) + " cm", lh: "" }), guide: [GS(M("c") + " ?", c, M(N(c)) + "."), GS(M("a = \\sqrt{p \\cdot c}") + " ?", a, M(a) + "."), GS(M("b") + " ?", b, M(b) + "."), GS("Périmètre ?", per, M(N(per)) + " cm.")], traps: [TR(a + b, "N'oublie pas l'hypoténuse."), TR(2 * c, "Calcule les deux cathètes avec Euclide.")] }); },
() => { const [a, b, c] = pk([[6, 8, 10], [5, 12, 13], [9, 12, 15], [15, 20, 25]]), p = (a * a) / c, q = (b * b) / c, d = (b * b - a * a) / c;
return Qv("Un triangle rectangle a des cathètes de " + M(a) + " cm et " + M(b) + " cm. La hauteur issue de l'angle droit coupe l'hypoténuse en deux segments. De combien le plus long dépasse-t-il le plus court (en cm) ?", d, M("c = " + c) + " ; " + M("p = \\frac{" + a * a + "}{" + c + "} = " + N(p)) + ", " + M("q = \\frac{" + b * b + "}{" + c + "} = " + N(q)) + " ; écart " + M(Math.abs(d * 1e4 - Math.round(d * 1e4)) < 1e-6 ? N(d) : "\\frac{" + (b * b - a * a) + "}{" + c + "} \\approx " + N(Math.round(d * 100) / 100)) + " cm.",
{ ctx: "ecart", fig: GF.altitude(p, q, { lp: "", lq: "", lh: "", la: a + " cm", lb: b + " cm" }), guide: [GS(M("p") + " ?", p, M(N(p)) + "."), GS(M("q") + " ?", q, M(N(q)) + "."), GS("Écart ?", d, M(N(d)) + " cm.")], traps: [TR(b - a, "Ce sont les projections qu'on compare, pas les cathètes.")] }); },
],
};


const GC = {
1: [
() => { const [a, b, c] = pk([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), x = pk([["un écran rectangulaire de " + a + " × " + b + " pouces : quelle est sa diagonale (en pouces) ?", "ecran"], ["un portail rectangulaire de " + a + " dm sur " + b + " dm : quelle est la longueur de la barre posée en diagonale (en dm) ?", "portail"]]);
return Qv("On considère " + x[0], c, M("\\sqrt{" + a + "^2 + " + b + "^2} = \\sqrt{" + c * c + "} = " + c) + ".", { ctx: x[1], fig: GF.rect(b, a, { lw: b + (x[1] === "ecran" ? "" : " dm"), lh: a + (x[1] === "ecran" ? "" : " dm"), diag: "?" }), guide: [GS(M(a + "^2 + " + b + "^2") + " ?", c * c, M(c * c) + "."), GS("Diagonale ?", c, M(c) + ".")], traps: [TR(a + b, "Pythagore : on additionne les CARRÉS."), TR(c * c, "N'oublie pas la racine.")] }); },
() => { const [s, bb, h] = pk([[5, 6, 4], [10, 12, 8], [13, 10, 12], [17, 16, 15], [5, 8, 3]]);
return Qv("Un triangle isocèle a deux côtés de " + M(s) + " cm et une base de " + M(bb) + " cm. Calcule sa hauteur relative à la base (en cm).", h, "La hauteur coupe la base en son milieu : " + M("h = \\sqrt{" + s + "^2 - " + bb / 2 + "^2} = " + h) + " cm.",
{ ctx: "isocele", fig: GF.isoH(bb, s, { names: false, lb: bb + " cm", ls: s + " cm", lh: "h = ?" }), guide: [GS("Demi-base ?", bb / 2, M(bb / 2) + " cm."), GS(M("h") + " ?", h, M(h) + " cm.")], traps: [TR(Math.sqrt(s * s - bb * bb), "La hauteur coupe la base en deux : utilise la demi-base."), TR(s - bb / 2, "Pythagore, pas une soustraction de longueurs.")] }); },
() => { const k = pk([2, 3, 4, 5]);
return Qv("Un triangle équilatéral a des côtés de " + M(2 * k) + " cm. Calcule sa hauteur" + EXA + ".", k * Math.sqrt(3), M("h = \\sqrt{" + 2 * k + "^2 - " + k + "^2} = \\sqrt{" + 3 * k * k + "} = " + k + "\\sqrt{3}") + " cm.",
{ ctx: "equilateral", radical: true, canon: RC(k, 3), fig: GF.isoH(2 * k, 2 * k, { names: false, lb: 2 * k + " cm", ls: 2 * k + " cm", lh: "h = ?" }), guide: [GS(M("h^2") + " ?", 3 * k * k, M(3 * k * k) + "."), GSR("Valeur exacte ?", k * Math.sqrt(3), RS(k, 3) + " cm.")], traps: [TR(2 * k, "La hauteur est plus courte que le côté."), TR(k * Math.sqrt(2), "C'est √(4k² − k²) = k√3.")] }); },
],
2: [
() => { const [s, bb, h] = pk([[5, 6, 4], [10, 12, 8], [13, 10, 12], [17, 16, 15]]), A = (bb * h) / 2;
return Qv("Un toit a la forme d'un triangle isocèle : côtés " + M(s) + " m, base " + M(bb) + " m. Calcule son aire (en m²).", A, "Hauteur " + M("\\sqrt{" + s * s + " - " + (bb / 2) ** 2 + "} = " + h) + " ; aire " + M("\\frac{" + bb + " \\cdot " + h + "}{2} = " + A) + " m².",
{ ctx: "toit", fig: GF.isoH(bb, s, { names: false, lb: bb + " m", ls: s + " m", lh: "h" }), guide: [GS("Hauteur ?", h, M(h) + " m."), GS("Aire ?", A, M(A) + " m².")], traps: [TR(bb * h, "Aire d'un triangle : ÷ 2."), TR((bb * s) / 2, "Il faut la hauteur, pas le côté oblique.")] }); },
() => { const [a, b, c, d] = pk([[2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [3, 4, 12, 13]]);
return Qv("Un carton a pour dimensions " + M(a) + " dm, " + M(b) + " dm et " + M(c) + " dm. Quelle est la longueur de la plus longue baguette qu'on peut y glisser (diagonale de l'espace, en dm) ?", d, M("\\sqrt{" + a + "^2 + " + b + "^2 + " + c + "^2} = \\sqrt{" + d * d + "} = " + d) + " dm.",
{ ctx: "carton", fig: FIG.box(c + " dm", a + " dm", b + " dm"), guide: [GS("Diagonale du fond au carré (" + M(a + "^2 + " + b + "^2") + ") ?", a * a + b * b, M(a * a + b * b) + "."), GS("Diagonale de l'espace ?", d, M(d) + " dm.")], traps: [TR(Math.sqrt(a * a + b * b), "Ça, c'est la diagonale du fond ; il faut aussi la hauteur."), TR(a + b + c, "Pythagore deux fois, pas une somme.")] }); },
() => { const [d1, d2, s] = pk([[6, 8, 5], [10, 24, 13], [12, 16, 10], [16, 30, 17]]);
return Qv("Un losange a des diagonales de " + M(d1) + " cm et " + M(d2) + " cm. Calcule la longueur de son côté (en cm).", s, "Les diagonales se coupent en leur milieu à angle droit : " + M("\\sqrt{" + d1 / 2 + "^2 + " + d2 / 2 + "^2} = " + s) + " cm.",
{ ctx: "losange", fig: GF.losange(d2, d1, { lD: d2 + " cm", ld: d1 + " cm" }), guide: [GS("Demi-diagonales : " + M(d1 / 2) + " et ?", d2 / 2, M(d2 / 2) + "."), GS("Côté ?", s, M(s) + " cm.")], traps: [TR(Math.sqrt(d1 * d1 + d2 * d2), "On utilise les DEMI-diagonales."), TR((d1 + d2) / 2, "Pythagore dans un des quatre triangles rectangles.")] }); },
],
3: [
() => { const [B, b, l, h] = pk([[14, 8, 5, 4], [20, 10, 13, 12], [16, 4, 10, 8], [22, 10, 10, 8]]), A = ((B + b) * h) / 2;
return Qv("Un trapèze isocèle a des bases de " + M(B) + " cm et " + M(b) + " cm, et des côtés obliques de " + M(l) + " cm. Calcule son aire (en cm²).", A, "Débord de chaque côté " + M("\\frac{" + B + " - " + b + "}{2} = " + (B - b) / 2) + " ; hauteur " + M("\\sqrt{" + l + "^2 - " + (B - b) / 2 + "^2} = " + h) + " ; aire " + M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + A) + " cm².",
{ ctx: "trapeze", fig: GF.trapIso(B, b, h, { lB: B + " cm", lb: b + " cm", ll: l + " cm", lh: "h" }), guide: [GS("Débord de chaque côté ?", (B - b) / 2, M((B - b) / 2) + " cm."), GS("Hauteur ?", h, M(h) + " cm."), GS("Aire ?", A, M(A) + " cm².")], traps: [TR((B + b) * h, "Aire d'un trapèze : (B + b) · h ÷ 2."), TR(((B + b) * l) / 2, "Il faut la hauteur, pas le côté oblique.")] }); },
() => { const [r, h, g, obj] = pk([[3, 4, 5, "Un entonnoir"], [5, 12, 13, "Un chapeau pointu de fête"], [6, 8, 10, "Un abat-jour"], [8, 15, 17, "Un chapeau pointu de fête"]]);
return Qv(obj + " (cône) a un rayon de " + M(r) + " cm et une hauteur de " + M(h) + " cm. Calcule son aire latérale " + M("\\pi r g") + " (valeur exacte avec π, en cm²).", Math.PI * r * g, "Génératrice " + M("g = \\sqrt{" + r + "^2 + " + h + "^2} = " + g) + " ; aire " + M("\\pi \\cdot " + r + " \\cdot " + g + " = " + r * g + "\\pi") + " cm².",
{ ctx: "cone", fig: FIG.cone("r = " + r, "h = " + h), guide: [GS("Génératrice " + M("g") + " ?", g, M(g) + " cm."), GS("Aire latérale (touche π) ?", Math.PI * r * g, M(r * g + "\\pi") + " cm².")], traps: [TR(Math.PI * r * h, "On utilise la génératrice g, pas la hauteur."), TR(Math.PI * r * r, "Ça, c'est l'aire de la base.")] }); },
() => { const [a, b, c] = pk([[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), h = (a * b) / c, A = (a * b) / 2;
return Qv("Un terrain triangulaire est rectangle, de côtés " + M(a) + " m, " + M(b) + " m et " + M(c) + " m. On veut tirer un tuyau depuis le coin de l'angle droit jusqu'au côté le plus long, par le plus court chemin. Quelle est sa longueur (en m) ?", h, "Le plus court chemin est la hauteur : aire " + M(A) + " m², " + M("h = \\frac{2 \\cdot " + A + "}{" + c + "} = " + N(h)) + " m.",
{ ctx: "tuyau", fig: GF.altitude((a * a) / c, (b * b) / c, { lp: "", lq: "", lh: "?", la: a + " m", lb: b + " m" }), guide: [GS("Aire du terrain ?", A, M(A) + " m²."), GS("Hauteur relative à l'hypoténuse ?", h, M(N(h)) + " m.")], traps: [TR(c / 2, "La médiane n'est pas le plus court chemin : il faut la perpendiculaire."), TR(Math.min(a, b), "Le plus court chemin vers [hypoténuse] est perpendiculaire à celle-ci.")] }); },
],
};


const DR = {
1: [
() => { const m = 3 * R.int(2, 10);
return Qv("Dans le triangle " + M("ABC") + ", la médiane " + M("[CM]") + " mesure " + M(m) + " cm. " + M("G") + " est le centre de gravité. Calcule " + M("CG") + " (en cm).", (2 * m) / 3, "Le centre de gravité est aux deux tiers de la médiane depuis le sommet : " + M("\\frac{2}{3} \\cdot " + m + " = " + (2 * m) / 3) + " cm.",
{ ctx: "CG", fig: FIG.triLines("medianes", { m: m + " cm" }), guide: [GS("Un tiers de la médiane ?", m / 3, M(m / 3) + " cm."), GS(M("CG") + " (deux tiers) ?", (2 * m) / 3, M((2 * m) / 3) + " cm.")], traps: [TR(m / 2, "G n'est pas au milieu : il est aux 2/3 depuis le sommet."), TR(m / 3, "Ça, c'est GM ; CG en vaut le double.")] }); },
() => { const m = 3 * R.int(2, 10);
return Qv("La médiane " + M("[CM]") + " d'un triangle mesure " + M(m) + " cm. Calcule la distance " + M("GM") + " entre le centre de gravité et le milieu " + M("M") + " (en cm).", m / 3, M("GM = \\frac{1}{3} \\cdot " + m + " = " + m / 3) + " cm.",
{ ctx: "GM", fig: FIG.triLines("medianes", {}), guide: [GS(M("GM") + " ?", m / 3, M(m / 3) + " cm.")], traps: [TR((2 * m) / 3, "Ça, c'est AG (côté sommet)."), TR(m / 2, "G partage la médiane en 2/3 et 1/3.")] }); },
() => { const [a, b, c] = pk([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [3, 4, 5]]);
return Qv("Un triangle rectangle a des cathètes de " + M(a) + " cm et " + M(b) + " cm. Quel est le rayon de son cercle circonscrit (en cm) ?", c / 2, "Le centre du cercle circonscrit est le milieu de l'hypoténuse : " + M("r = \\frac{" + c + "}{2} = " + N(c / 2)) + " cm.",
{ ctx: "circonscrit", fig: FIG.rightTriangle([a + " cm", b + " cm", ""]), guide: [GS("Hypoténuse ?", c, M(c) + " cm."), GS("Rayon ?", c / 2, M(N(c / 2)) + " cm.")], traps: [TR(c, "Le diamètre est l'hypoténuse : le rayon en est la moitié."), TR((a + b) / 2, "Calcule d'abord l'hypoténuse.")] }); },
],
2: [
() => { const A = 2 * R.int(15, 50);
return Qv("Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + A + "°") + ". " + M("I") + " est le point d'intersection des bissectrices. Que mesure " + M("\\widehat{BIC}") + " (en degrés) ?", 90 + A / 2, M("\\widehat{B} + \\widehat{C} = " + (180 - A) + "°") + " ; leurs moitiés font " + M((180 - A) / 2 + "°") + " ; " + M("\\widehat{BIC} = 180° - " + (180 - A) / 2 + "° = " + (90 + A / 2) + "°") + ".",
{ ctx: "bissectrices", fig: FIG.triLines("bissectrices", { A: A + "°" }), guide: [GS(M("\\widehat{B} + \\widehat{C}") + " ?", 180 - A, M(180 - A) + "°."), GS("Leurs moitiés ?", (180 - A) / 2, M((180 - A) / 2) + "°."), GS(M("\\widehat{BIC}") + " ?", 90 + A / 2, M(90 + A / 2) + "°.")], traps: [TR(180 - A, "Les bissectrices coupent B et C en deux."), TR(A / 2, "Utilise la somme des angles du triangle BIC.")] }); },
() => { const g = 2 * R.int(2, 12);
return Qv("Dans un triangle, le centre de gravité " + M("G") + " est à " + M(g) + " cm du sommet " + M("B") + ". Quelle est la longueur de la médiane issue de " + M("B") + " (en cm) ?", (3 * g) / 2, M("BG = \\frac{2}{3} BM") + ", donc " + M("BM = \\frac{3}{2} \\cdot " + g + " = " + (3 * g) / 2) + " cm.",
{ ctx: "mediane", guide: [GS("Un tiers de la médiane (" + M("BG : 2") + ") ?", g / 2, M(g / 2) + " cm."), GS("Médiane ?", (3 * g) / 2, M((3 * g) / 2) + " cm.")], traps: [TR(3 * g, "BG vaut les 2/3 de la médiane, pas 1/3."), TR(2 * g, "G n'est pas au milieu de la médiane.")] }); },
() => { const B = R.int(35, 80);
return Qv("Dans le triangle " + M("ABC") + ", " + M("\\widehat{B} = " + B + "°") + ". On trace la hauteur issue de " + M("A") + ", qui coupe " + M("[BC]") + " en " + M("H") + ". Que mesure " + M("\\widehat{BAH}") + " (en degrés) ?", 90 - B, "Le triangle " + M("ABH") + " est rectangle en " + M("H") + " : " + M("180° - 90° - " + B + "° = " + (90 - B) + "°") + ".",
{ ctx: "hauteur", fig: GF.footH(B, B + "°", "?"), guide: [GS("Angle en " + M("H") + " ?", 90, "90° : la hauteur est perpendiculaire."), GS(M("\\widehat{BAH}") + " ?", 90 - B, M(90 - B) + "°.")], traps: [TR(180 - B, "Le triangle ABH a aussi un angle droit en H."), TR(B, "Ce n'est pas l'angle en B.")] }); },
],
3: [
() => { const m = R.int(2, 6), a = 3 * m;
return Qv("Un triangle équilatéral a des côtés de " + M(a) + " cm. Calcule le rayon de son cercle circonscrit (distance du centre à un sommet)" + EXA + ".", m * Math.sqrt(3), "Hauteur " + M("h = \\frac{" + a + "\\sqrt{3}}{2}") + " ; le centre (centre de gravité) est aux 2/3 : " + M("r = \\frac{2}{3} h = \\frac{" + a + "\\sqrt{3}}{3} = " + (m === 1 ? "" : m) + "\\sqrt{3}") + " cm.",
{ ctx: "equilateral-R", radical: true, canon: RC(m, 3), guide: [GSR("Hauteur ?", (a * Math.sqrt(3)) / 2, M("\\frac{" + a + "\\sqrt{3}}{2}") + "."), GSR("Rayon (2/3 de la hauteur) ?", m * Math.sqrt(3), RS(m, 3) + " cm.")], traps: [TR(a / 2, "Le centre n'est pas au milieu d'un côté."), TR((a * Math.sqrt(3)) / 2, "Ça, c'est la hauteur entière.")] }); },
() => { const [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), r = (a + b - c) / 2;
return Qv("Un triangle rectangle a des côtés de " + M(a) + ", " + M(b) + " et " + M(c) + " cm. Le rayon de son cercle inscrit vaut " + M("r = \\frac{a + b - c}{2}") + ". Calcule-le (en cm).", r, M("\\frac{" + a + " + " + b + " - " + c + "}{2} = " + N(r)) + " cm.",
{ ctx: "inscrit", guide: [GS(M("a + b - c") + " ?", a + b - c, M(a + b - c) + "."), GS(M("r") + " ?", r, M(N(r)) + " cm.")], traps: [TR(c / 2, "Ça, c'est le rayon du cercle CIRCONSCRIT."), TR(a + b - c, "Divise par 2.")] }); },
() => { const A = 2 * R.int(20, 45), B = 2 * R.int(15, 40); if (A + B >= 170) return null; const C = 180 - A - B;
return Qv("Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + A + "°") + " et " + M("\\widehat{B} = " + B + "°") + ". " + M("I") + " est le centre du cercle inscrit. Que mesure " + M("\\widehat{AIB}") + " ?", 180 - A / 2 - B / 2, "Les bissectrices coupent A et B en deux : " + M("180° - " + A / 2 + "° - " + B / 2 + "° = " + (180 - A / 2 - B / 2) + "°") + " (ou " + M("90° + \\frac{" + C + "°}{2}") + ").",
{ ctx: "AIB", guide: [GS("Moitiés de A et de B : somme ?", A / 2 + B / 2, M(A / 2 + B / 2) + "°."), GS(M("\\widehat{AIB}") + " ?", 180 - A / 2 - B / 2, M(180 - A / 2 - B / 2) + "°.")], traps: [TR(C, "Ce n'est pas l'angle C."), TR(180 - A - B, "Les bissectrices partagent A et B en deux.")] }); },
],
};



DR[3].push(
() => { const [m, h, s] = pk([[5, 12, 13], [8, 6, 10], [9, 12, 15], [6, 8, 10], [12, 9, 15], [8, 15, 17], [15, 8, 17]]), g = (2 * h) / 3;
return Qv("Le triangle " + M("ABC") + " est isocèle en " + M("A") + " : " + M("AB = AC = " + s) + " cm et " + M("BC = " + 2 * m) + " cm. " + M("G") + " est son centre de gravité. Calcule " + M("AG") + " (en cm, fraction acceptée).", g,
"Dans un triangle isocèle, la hauteur issue de " + M("A") + " est aussi la médiane : elle tombe au milieu " + M("H") + " de " + M("[BC]") + ". " + M("AH = \\sqrt{" + s * s + " - " + m * m + "} = " + h) + " ; " + M("G") + " est aux deux tiers de la médiane : " + M("AG = \\frac{2}{3} \\cdot " + h + " = " + N(g)) + " cm.",
{ ctx: "isocele-G", fig: GF.isoH(2 * m, s, { lb: 2 * m + " cm", ls: s + " cm", lh: "", names: ["B", "C", "A"] }), guide: [GS(M("BH") + " (H milieu de [BC]) ?", m, M(m) + " cm."), GS(M("AH") + " (Pythagore) ?", h, M(h) + " cm."), GS(M("AG") + " ?", g, M("\\frac{2}{3} \\cdot " + h + " = " + N(g)) + " cm.")],
traps: [TR((2 * s) / 3, "G est sur la médiane [AH], pas sur le côté [AB] : calcule d'abord AH."), TR(h, "C'est la médiane entière ; G est aux 2/3 depuis A."), TR(h / 3, "Ça, c'est GH ; AG en vaut le double.")] }); },
() => { const A = R.int(35, 85);
return Qv("Le triangle " + M("ABC") + " a tous ses angles aigus et " + M("\\widehat{A} = " + A + "°") + ". " + M("H") + " est son orthocentre (intersection des hauteurs). Que mesure " + M("\\widehat{BHC}") + " (en degrés) ?", 180 - A,
"Soient " + M("K") + " et " + M("L") + " les pieds des hauteurs issues de " + M("B") + " et " + M("C") + ". Le quadrilatère " + M("AKHL") + " a deux angles droits (en " + M("K") + " et " + M("L") + ") : " + M("\\widehat{KHL} = 360° - 90° - 90° - " + A + "° = " + (180 - A) + "°") + ", et " + M("\\widehat{BHC}") + " lui est opposé par le sommet.",
{ ctx: "orthocentre", guide: [GS("Somme des angles du quadrilatère " + M("AKHL") + " ?", 360, "360°."), GS(M("\\widehat{KHL} = \\widehat{BHC}") + " ?", 180 - A, M(180 - A) + "°.")],
traps: [TR(90 + A / 2, "Ça, c'est l'angle BIC formé par les bissectrices ; ici ce sont les hauteurs."), TR(A, "Les angles en K et L sont droits : BHC = 180° − A."), TR(90 - A, "Utilise le quadrilatère AKHL et ses deux angles droits.")] }); },
() => { const [m, d, s] = pk([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 5, 13], [4, 3, 5], [12, 9, 15]]);
return Qv("Le point " + M("P") + " est sur la médiatrice du segment " + M("[AB]") + ", avec " + M("AB = " + 2 * m) + " cm et " + M("PA = " + s) + " cm. Calcule la distance de " + M("P") + " à la droite " + M("(AB)") + " (en cm).", d,
"La médiatrice coupe " + M("[AB]") + " perpendiculairement en son milieu " + M("I") + " : " + M("AI = " + m) + ". Le triangle " + M("PIA") + " est rectangle en " + M("I") + " : " + M("PI = \\sqrt{" + s * s + " - " + m * m + "} = " + d) + " cm (et " + M("PB = PA = " + s) + ").",
{ ctx: "mediatrice-pythagore", fig: GF.isoH(2 * m, s, { lb: 2 * m + " cm", ls: s + " cm", lh: "?", names: ["A", "B", "P"] }), guide: [GS(M("AI") + " (I milieu de [AB]) ?", m, M(m) + " cm."), GS(M("PI") + " ?", d, M(d) + " cm.")],
traps: [TR(s * s - m * m, "C'est PI² : prends la racine."), TR(s - m, "Pythagore : PI² = PA² − AI²."), TR(Math.hypot(s, m), "PA est l'hypoténuse : on soustrait les carrés.")] }); });


const EX = {
1: [
() => { const k = R.int(2, 9);
return Qv("Calcule la diagonale d'un carré de côté " + M(k) + " cm" + EXA + ".", k * Math.SQRT2, M("d = \\sqrt{" + k + "^2 + " + k + "^2} = \\sqrt{" + 2 * k * k + "} = " + k + "\\sqrt{2}") + " cm.",
{ ctx: "diag-carre", fig: FIG.square(k + " cm"), radical: true, canon: RC(k, 2), guide: [GS(M("d^2") + " ?", 2 * k * k, M(2 * k * k) + "."), GSR("Valeur exacte ?", k * Math.SQRT2, RS(k, 2) + " cm.")], traps: [TR(2 * k, "La diagonale est plus courte que deux côtés."), TR(k * Math.sqrt(3), "Pour un carré : k√2.")] }); },
() => { const k = R.int(2, 7);
return Qv("Calcule la hauteur d'un triangle équilatéral de côté " + M(2 * k) + " cm" + EXA + ".", k * Math.sqrt(3), M("\\sqrt{" + 4 * k * k + " - " + k * k + "} = \\sqrt{" + 3 * k * k + "} = " + k + "\\sqrt{3}") + " cm.",
{ ctx: "h-equi", fig: GF.isoH(2 * k, 2 * k, { names: false, lb: 2 * k + " cm", ls: 2 * k + " cm", lh: "h = ?" }), radical: true, canon: RC(k, 3), guide: [GS(M("h^2") + " ?", 3 * k * k, M(3 * k * k) + "."), GSR("Valeur exacte ?", k * Math.sqrt(3), RS(k, 3) + " cm.")], traps: [TR(k * Math.SQRT2, "Pour l'équilatéral : k√3."), TR(2 * k, "La hauteur est plus courte que le côté.")] }); },
() => { const k = R.int(2, 9);
return Qv("Un carré a une aire de " + M(2 * k * k) + " cm². Calcule son côté" + EXA + ".", k * Math.SQRT2, M("\\sqrt{" + 2 * k * k + "} = \\sqrt{" + k * k + " \\cdot 2} = " + k + "\\sqrt{2}") + " cm.",
{ ctx: "cote-aire", fig: FIG.areaSquare(2 * k * k + " cm²"), radical: true, canon: RC(k, 2), guide: [GS("Plus grand carré parfait qui divise " + M(2 * k * k) + " ?", k * k, M(k * k) + "."), GSR("Côté ?", k * Math.SQRT2, RS(k, 2) + " cm.")], traps: [TR(k * k, "Le côté est la racine de l'aire."), TR((2 * k * k) / 4, "Diviser par 4 donne le côté à partir du périmètre.")] }); },
],
2: [
() => { const k = R.int(1, 5);
return Qv("Calcule l'aire d'un triangle équilatéral de côté " + M(2 * k) + " cm" + EXA + ".", k * k * Math.sqrt(3), "Hauteur " + RS(k, 3) + " ; aire " + M("\\frac{" + 2 * k + " \\cdot " + (k === 1 ? "" : k) + "\\sqrt{3}}{2} = " + (k * k === 1 ? "" : k * k) + "\\sqrt{3}") + " cm².",
{ ctx: "aire-equi", fig: GF.isoH(2 * k, 2 * k, { names: false, lb: 2 * k + " cm", ls: 2 * k + " cm", lh: "h" }), radical: true, canon: RC(k * k, 3), guide: [GSR("Hauteur ?", k * Math.sqrt(3), RS(k, 3) + "."), GSR("Aire ?", k * k * Math.sqrt(3), RS(k * k, 3) + " cm².")], traps: [TR(2 * k * k * Math.sqrt(3), "Aire d'un triangle : ÷ 2."), TR(k * k * Math.SQRT2, "C'est √3 pour l'équilatéral.")] }); },
() => { const k = R.int(1, 6);
return Qv("Un rectangle mesure " + M(k) + " cm sur " + M(2 * k) + " cm. Calcule sa diagonale" + EXA + ".", k * Math.sqrt(5), M("\\sqrt{" + k * k + " + " + 4 * k * k + "} = \\sqrt{" + 5 * k * k + "} = " + (k === 1 ? "" : k) + "\\sqrt{5}") + " cm.",
{ ctx: "diag-rect", fig: GF.rect(2 * k, k, { lw: 2 * k + " cm", lh: k + " cm", diag: "?" }), radical: true, canon: RC(k, 5), guide: [GS(M("d^2") + " ?", 5 * k * k, M(5 * k * k) + "."), GSR("Valeur exacte ?", k * Math.sqrt(5), RS(k, 5) + " cm.")], traps: [TR(3 * k, "Pythagore, pas la somme des côtés."), TR(k * Math.sqrt(3), "k² + (2k)² = 5k².")] }); },
() => { const k = R.int(2, 9);
return Qv("La diagonale d'un carré mesure " + RS(k, 2) + " cm. Calcule son périmètre (en cm).", 4 * k, "Diagonale " + M("c\\sqrt{2}") + " : le côté vaut " + M(k) + " cm ; périmètre " + M(4 * k) + " cm.",
{ ctx: "perim-diag", fig: FIG.square("c = ?", RC(k, 2) + " cm"), guide: [GS("Côté ?", k, M(k) + " cm."), GS("Périmètre ?", 4 * k, M(4 * k) + " cm.")], traps: [TR(4 * k * Math.SQRT2, "Le côté vaut k (la diagonale vaut k√2)."), TR(k * k, "Périmètre : 4 côtés.")] }); },
],
3: [
() => { const k = R.int(2, 9);
return Qv("Calcule la diagonale de l'espace d'un cube d'arête " + M(k) + " cm" + EXA + ".", k * Math.sqrt(3), "Diagonale d'une face " + RS(k, 2) + " ; puis " + M("\\sqrt{" + 2 * k * k + " + " + k * k + "} = " + k + "\\sqrt{3}") + " cm.",
{ ctx: "cube", fig: FIG.cube(k + " cm", "diag"), radical: true, canon: RC(k, 3), guide: [GS("Carré de la diagonale d'une face ?", 2 * k * k, M(2 * k * k) + "."), GSR("Diagonale de l'espace ?", k * Math.sqrt(3), RS(k, 3) + " cm.")], traps: [TR(k * Math.SQRT2, "Ça, c'est la diagonale d'une face."), TR(3 * k, "Pythagore deux fois.")] }); },
() => { const k = R.int(1, 4);
return Qv("Un hexagone régulier a des côtés de " + M(2 * k) + " cm (six triangles équilatéraux). Calcule son aire" + EXA + ".", 6 * k * k * Math.sqrt(3), "Un triangle : " + RS(k * k, 3) + " cm² ; six triangles : " + RS(6 * k * k, 3) + " cm².",
{ ctx: "hexagone", fig: FIG.hexTri(2 * k + " cm"), radical: true, canon: RC(6 * k * k, 3), guide: [GSR("Aire d'un triangle équilatéral de côté " + M(2 * k) + " ?", k * k * Math.sqrt(3), RS(k * k, 3) + "."), GSR("Aire de l'hexagone ?", 6 * k * k * Math.sqrt(3), RS(6 * k * k, 3) + " cm².")], traps: [TR(k * k * Math.sqrt(3), "Il y a six triangles."), TR(3 * k * k * Math.sqrt(3), "Six triangles, pas trois.")] }); },
() => { const k = R.int(2, 6);
return Qv("Un disque est inscrit dans un carré de côté " + M(2 * k) + " cm. Calcule l'aire de la partie du carré hors du disque (valeur exacte, touche π, en cm²).", 4 * k * k - Math.PI * k * k, "Carré " + M(4 * k * k) + " cm², disque " + M("\\pi \\cdot " + k + "^2 = " + k * k + "\\pi") + " : " + M(4 * k * k + " - " + k * k + "\\pi") + " cm².",
{ ctx: "carre-disque", fig: FIG.squareDisk(2 * k + " cm"), pi: true, guide: [GS("Aire du carré ?", 4 * k * k, M(4 * k * k) + "."), GS("Aire du disque (touche π) ?", Math.PI * k * k, M(k * k + "\\pi") + "."), ({ ask: "Différence ?", spec: { kind: "value", value: 4 * k * k - Math.PI * k * k, pi: true }, sol: M(4 * k * k + " - " + k * k + "\\pi") + "." })], traps: [TR(4 * k * k - Math.PI * 4 * k * k, "Le rayon vaut la moitié du côté : " + k + "."), TR(Math.PI * k * k, "On demande la partie HORS du disque.")] }); },
],
};


const AT = {
1: [
() => { const a = R.int(25, 80), b = R.int(25, 80);
return Qv("Dans un triangle, deux angles mesurent " + M(a + "°") + " et " + M(b + "°") + ". Que mesure le troisième (en degrés) ?", 180 - a - b, "Somme des angles : " + M("180° - " + a + "° - " + b + "° = " + (180 - a - b) + "°") + ".",
{ ctx: "triangle", fig: FIG.triAngles([a + "°", b + "°", "?"]), guide: [GS("Somme des deux angles connus ?", a + b, M(a + b) + "°."), GS("Troisième angle ?", 180 - a - b, M(180 - a - b) + "°.")], traps: [TR(360 - a - b, "Dans un triangle, la somme vaut 180° (360° pour un quadrilatère)."), TR(a + b, "On soustrait de 180°.")] }); },
() => { const s = 2 * R.int(10, 70);
return Qv("Un triangle isocèle a un angle au sommet de " + M(s + "°") + ". Que mesure chacun des angles à la base (en degrés) ?", (180 - s) / 2, M("\\frac{180° - " + s + "°}{2} = " + (180 - s) / 2 + "°") + " : les angles à la base sont égaux.",
{ ctx: "isocele", guide: [GS("Somme des deux angles à la base ?", 180 - s, M(180 - s) + "°."), GS("Chacun ?", (180 - s) / 2, M((180 - s) / 2) + "°.")], traps: [TR(180 - s, "Les deux angles à la base se partagent ce total."), TR(s, "Les angles à la base sont égaux entre eux, pas à l'angle au sommet.")] }); },
() => { const a = R.int(60, 120), b = R.int(60, 120), c = R.int(50, 110); if (a + b + c >= 340) return null;
return Qv("Un quadrilatère a trois angles de " + M(a + "°") + ", " + M(b + "°") + " et " + M(c + "°") + ". Que mesure le quatrième (en degrés) ?", 360 - a - b - c, "Somme des angles d'un quadrilatère : " + M("360°") + " ; " + M("360 - " + a + " - " + b + " - " + c + " = " + (360 - a - b - c)) + "°.",
{ ctx: "quadrilatere", guide: [GS("Somme des trois angles ?", a + b + c, M(a + b + c) + "°."), GS("Quatrième ?", 360 - a - b - c, M(360 - a - b - c) + "°.")], traps: [TR(180 - (a + b + c) % 180, "Un quadrilatère se découpe en deux triangles : 360°."), TR(Math.abs(180 - a - b - c), "La somme vaut 360°, pas 180°.")] }); },
],
2: [
() => { const a = R.int(30, 75), b = R.int(30, 75);
return Qv("Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + a + "°") + " et " + M("\\widehat{B} = " + b + "°") + ". On prolonge " + M("[BC]") + " au-delà de " + M("C") + ". Que mesure l'angle extérieur en " + M("C") + " (en degrés) ?", a + b, "Angle " + M("\\widehat{C} = " + (180 - a - b) + "°") + " ; extérieur " + M("180° - " + (180 - a - b) + "° = " + (a + b) + "°") + " (somme des deux autres angles).",
{ ctx: "exterieur", guide: [GS(M("\\widehat{C}") + " ?", 180 - a - b, M(180 - a - b) + "°."), GS("Angle extérieur ?", a + b, M(a + b) + "°.")], traps: [TR(180 - a - b, "Ça, c'est l'angle intérieur C."), TR(360 - a - b, "Angle extérieur = 180° − angle intérieur.")] }); },
() => { const b = R.int(25, 85);
return Qv("Un triangle isocèle a deux angles à la base de " + M(b + "°") + ". Que mesure l'angle au sommet (en degrés) ?", 180 - 2 * b, M("180° - 2 \\cdot " + b + "° = " + (180 - 2 * b) + "°") + ".",
{ ctx: "sommet", guide: [GS("Somme des angles à la base ?", 2 * b, M(2 * b) + "°."), GS("Angle au sommet ?", 180 - 2 * b, M(180 - 2 * b) + "°.")], traps: [TR(180 - b, "Il y a DEUX angles à la base de " + b + "°."), TR(b, "Les angles à la base sont égaux entre eux.")] }); },
() => { const a = R.int(40, 140); if (a === 90) return null;
return Qv("Dans un parallélogramme, un angle mesure " + M(a + "°") + ". Que mesure un angle voisin (consécutif), en degrés ?", 180 - a, "Deux angles consécutifs d'un parallélogramme sont supplémentaires : " + M("180° - " + a + "° = " + (180 - a) + "°") + ".",
{ ctx: "parallelogramme", guide: [GS("Angle consécutif ?", 180 - a, M(180 - a) + "°.")], traps: [TR(a, "Ce sont les angles OPPOSÉS qui sont égaux."), TR(360 - a, "Consécutifs : supplémentaires (180°).")] }); },
],
3: [
() => { const n = pk([5, 6, 8, 9, 10, 12]), v = ((n - 2) * 180) / n;
return Qv("Que mesure chaque angle d'un polygone régulier à " + M(n) + " côtés (en degrés) ?", v, "Somme des angles " + M("(" + n + " - 2) \\cdot 180° = " + (n - 2) * 180 + "°") + " ; chacun " + M((n - 2) * 180 + " : " + n + " = " + N(v) + "°") + ".",
{ ctx: "polygone", guide: [GS("Somme des angles (" + M("(n - 2) \\cdot 180") + ") ?", (n - 2) * 180, M((n - 2) * 180) + "°."), GS("Chaque angle ?", v, M(N(v)) + "°.")], traps: [TR(360 / n, "Ça, c'est l'angle au centre (ou extérieur), pas l'angle intérieur."), TR(180 - 360 / n === v ? (n * 180) / n : (n * 180) / n, "La somme vaut (n − 2) · 180°.")] }); },
() => { const [p, q, r] = pk([[1, 2, 3], [2, 3, 4], [1, 3, 5], [2, 3, 5], [3, 4, 5]]), k = 180 / (p + q + r); if (!Number.isInteger(k)) return null;
return Qv("Les angles d'un triangle sont proportionnels à " + M(p) + ", " + M(q) + " et " + M(r) + ". Que mesure le plus grand (en degrés) ?", r * k, M(p + " + " + q + " + " + r + " = " + (p + q + r)) + " parts ; une part " + M("180° : " + (p + q + r) + " = " + k + "°") + " ; le plus grand " + M(r + " \\cdot " + k + " = " + r * k + "°") + ".",
{ ctx: "proportion", guide: [GS("Une part (en degrés) ?", k, M(k) + "°."), GS("Plus grand angle ?", r * k, M(r * k) + "°.")], traps: [TR(r * 10, "Il faut d'abord trouver la valeur d'une part."), TR(k, "Ça, c'est une part ; le plus grand vaut " + r + " parts.")] }); },
() => { const n = pk([9, 10, 12, 15, 18, 20]), v = ((n - 2) * 180) / n;
return Qv("Chaque angle d'un polygone régulier mesure " + M(N(v) + "°") + ". Combien a-t-il de côtés ?", n, "Angle extérieur " + M("180° - " + N(v) + "° = " + N(180 - v) + "°") + " ; " + M("360 : " + N(180 - v) + " = " + n) + " côtés.",
{ ctx: "nb-cotes", guide: [GS("Angle extérieur (" + M("180° -") + " angle) ?", 180 - v, M(N(180 - v)) + "°."), GS("Nombre de côtés (" + M("360 :") + " angle extérieur) ?", n, M(n) + ".")], traps: [TR(Math.round(360 / v), "On divise 360° par l'angle EXTÉRIEUR."), TR(Math.round(180 / (180 - v)), "La somme des angles extérieurs vaut 360°.")] }); },
],
};

const PROBS = {
euclide: [() => P("Triangle rectangle : la hauteur issue de l'angle droit coupe l'hypoténuse en 9 cm et 16 cm.", [["a) Hauteur (cm)", 12], ["b) Plus petite cathète (cm)", 15], ["c) Aire (cm²)", 150]], ["h² = 9 · 16.", "a² = 9 · 25."], "a) 12 ; b) " + M("\\sqrt{9 \\cdot 25} = 15") + " ; c) " + M("\\frac{25 \\cdot 12}{2} = 150") + ".")],
geocomb: [() => P("Une tente a la forme d'un prisme : la façade est un triangle isocèle de côtés 2,5 m et de base 4 m ; la tente est longue de 3 m.", [["a) Hauteur de la façade (m)", 1.5], ["b) Aire de la façade (m²)", 3], ["c) Volume de la tente (m³)", 9]], ["Demi-base 2 m.", "Volume = aire de la façade · longueur."], "a) " + M("\\sqrt{6{,}25 - 4} = 1{,}5") + " ; b) 3 ; c) 9.")],
droitesrem: [() => P("Triangle ABC rectangle en C, AC = 6 cm, BC = 8 cm.", [["a) Rayon du cercle circonscrit (cm)", 5], ["b) Longueur de la médiane issue de C (cm)", 5], ["c) Distance de C au centre de gravité (cm)", 10 / 3]], ["Hypoténuse 10.", "La médiane issue de l'angle droit vaut la moitié de l'hypoténuse."], "a) 5 ; b) 5 ; c) " + M("\\frac{2}{3} \\cdot 5 = \\frac{10}{3}") + ".")],
exactes: [() => P("Un carré a un côté de 4 cm.", [["a) d² (carré de la diagonale)", 32], ["b) Aire du carré construit sur la diagonale (cm²)", 32], ["c) Rapport de cette aire à celle du carré", 2]], ["d = 4√2.", "(4√2)² = 32."], "a) 32 ; b) 32 ; c) 2.")],
angtri: [() => P("Un pentagone régulier ABCDE.", [["a) Somme des angles (°)", 540], ["b) Chaque angle (°)", 108], ["c) Angle ABE du triangle isocèle ABE (°)", 36]], ["(5 − 2) · 180.", "ABE isocèle en A, angle en A = 108°."], "a) 540 ; b) 108 ; c) " + M("\\frac{180 - 108}{2} = 36") + ".")],
};

const ALL = { euclide: EU, geocomb: GC, droitesrem: DR, exactes: EX, angtri: AT };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
euclide: "Triangle rectangle, hauteur h sur l'hypoténuse c = p + q : h² = p · q ; a² = p · c ; b² = q · c ; et a · b = c · h.",
geocomb: "Cherche le triangle rectangle caché (hauteur d'un isocèle, demi-diagonales, débord d'un trapèze), puis Pythagore.",
droitesrem: "Centre de gravité : aux 2/3 de chaque médiane depuis le sommet. Triangle rectangle : le centre du cercle circonscrit est le milieu de l'hypoténuse.",
exactes: "Carré de côté a : diagonale a√2. Équilatéral de côté a : hauteur a√3/2. Garde les racines, ne passe pas aux décimaux.",
angtri: "Triangle : 180°. Quadrilatère : 360°. Polygone à n côtés : (n − 2) · 180°. Isocèle : angles à la base égaux.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
euclide: ["Hauteur, cathète, projection", "Hauteur par l'aire, segment, hypoténuse", "Aire, périmètre, écart"],
geocomb: ["Diagonale, isocèle, équilatéral", "Toit, carton, losange", "Trapèze, cône, plus court chemin"],
droitesrem: ["Centre de gravité, cercle circonscrit", "Bissectrices, médiane, hauteur", "Problèmes : équilatéral, isocèle, cercle inscrit, orthocentre, médiatrice"],
exactes: ["Diagonale, hauteur, côté", "Aire de l'équilatéral, rectangle, périmètre", "Cube, hexagone, disque inscrit"],
angtri: ["Triangle, isocèle, quadrilatère", "Angle extérieur, sommet, parallélogramme", "Polygones réguliers, angles proportionnels"],
});
})();



(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const r6 = (v) => +(+v).toFixed(6);
const D = Math.PI / 180, sin = (a) => Math.sin(a * D), cos = (a) => Math.cos(a * D), tan = (a) => Math.tan(a * D), deg = (x) => x / D;
const N = (v, k) => String(k === undefined ? r6(v) : +(+v).toFixed(k)).replace(".", "{,}");
const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 0.02 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}, o.radical ? { radical: true } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value }, round ? { round } : {}) })), hints, sol });
const F = (lab, ang) => FIG.trigTriangle(lab, ang);
const GSr = (ask, value, sol, round) => ({ ask, spec: { kind: "value", value, round }, sol });


const TG = {
1: [
() => { const a = R.int(20, 70), h = R.int(4, 15), v = h * sin(a);
return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + M(h) + " cm et un angle aigu " + M(a + "°") + ". Calcule le côté opposé à cet angle (au centième, en cm).", v, M("\\sin " + a + "° = \\frac{\\text{opp}}{" + h + "}") + ", donc " + M("\\text{opp} = " + h + " \\cdot \\sin " + a + "° \\approx " + N(v, 2)) + " cm.",
{ ctx: "sin-opp", round: 0.01, fig: F(["", "?", h + " cm"], a + "°"), guide: [GSr("Opposé et hypoténuse : sinus. " + M("\\sin " + a + "°") + " (au millième) ?", sin(a), M(N(sin(a), 3)) + ".", 0.001), GSr("Opposé ?", v, M(N(v, 2)) + " cm.", 0.01)], traps: [TR(h * cos(a), "Le côté OPPOSÉ va avec le sinus (le cosinus donne l'adjacent)."), TR(h / sin(a), "On multiplie l'hypoténuse par sin, on ne divise pas.")] }); },
() => { const a = R.int(20, 70), h = R.int(4, 15), v = h * cos(a);
return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + M(h) + " cm et un angle aigu " + M(a + "°") + ". Calcule le côté adjacent à cet angle (au centième, en cm).", v, M("\\cos " + a + "° = \\frac{\\text{adj}}{" + h + "}") + ", donc " + M("\\text{adj} = " + h + " \\cdot \\cos " + a + "° \\approx " + N(v, 2)) + " cm.",
{ ctx: "cos-adj", round: 0.01, fig: F(["?", "", h + " cm"], a + "°"), guide: [GSr("Adjacent et hypoténuse : cosinus. " + M("\\cos " + a + "°") + " (au millième) ?", cos(a), M(N(cos(a), 3)) + ".", 0.001), GSr("Adjacent ?", v, M(N(v, 2)) + " cm.", 0.01)], traps: [TR(h * sin(a), "Le côté ADJACENT va avec le cosinus."), TR(h * tan(a), "Avec l'hypoténuse : sinus ou cosinus, pas tangente.")] }); },
() => { const a = R.int(20, 65), d = R.int(3, 12), v = d * tan(a);
return Qv("Dans un triangle rectangle, le côté adjacent à un angle de " + M(a + "°") + " mesure " + M(d) + " cm. Calcule le côté opposé (au centième, en cm).", v, M("\\tan " + a + "° = \\frac{\\text{opp}}{" + d + "}") + ", " + M("\\text{opp} = " + d + " \\cdot \\tan " + a + "° \\approx " + N(v, 2)) + " cm.",
{ ctx: "tan-opp", round: 0.01, fig: F([d + " cm", "?", ""], a + "°"), guide: [GSr("Opposé et adjacent : tangente. " + M("\\tan " + a + "°") + " (au millième) ?", tan(a), M(N(tan(a), 3)) + ".", 0.001), GSr("Opposé ?", v, M(N(v, 2)) + " cm.", 0.01)], traps: [TR(d * sin(a), "Sans l'hypoténuse : c'est la tangente (opposé ÷ adjacent)."), TR(d / tan(a), "opp = adj · tan, on multiplie.")] }); },
],
2: [
() => { const o = R.int(3, 12), d = R.int(3, 12); if (o === d) return null; const v = deg(Math.atan(o / d));
return Qv("Les cathètes d'un triangle rectangle mesurent " + M(o) + " cm (opposée à " + M("\\alpha") + ") et " + M(d) + " cm (adjacente). Calcule " + M("\\alpha") + " (au dixième de degré).", v, M("\\tan \\alpha = \\frac{" + o + "}{" + d + "}") + ", " + M("\\alpha = \\tan^{-1}\\left(\\frac{" + o + "}{" + d + "}\\right) \\approx " + N(v, 1) + "°") + ".",
{ ctx: "atan", round: 0.1, fig: F([d + " cm", o + " cm", ""], "α ?"), guide: [GSr(M("\\tan \\alpha = \\frac{opp}{adj}") + " (au millième) ?", o / d, M(N(o / d, 3)) + ".", 0.001), GSr(M("\\alpha = \\tan^{-1}(\\ldots)") + " ?", v, M(N(v, 1) + "°") + ".", 0.1)], traps: [TR(deg(Math.atan(d / o)), "tan α = OPPOSÉ ÷ adjacent : " + o + " ÷ " + d + "."), TR(90 - v + (o > d ? 0 : 0) + 0.0001 === v ? 0 : 90 - v, "Ça, c'est l'autre angle aigu.")] }); },
() => { const o = R.int(2, 9), h = o + R.int(1, 8), v = deg(Math.asin(o / h));
return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + M(h) + " cm et le côté opposé à " + M("\\alpha") + " mesure " + M(o) + " cm. Calcule " + M("\\alpha") + " (au dixième de degré).", v, M("\\sin \\alpha = \\frac{" + o + "}{" + h + "}") + ", " + M("\\alpha = \\sin^{-1}\\left(\\frac{" + o + "}{" + h + "}\\right) \\approx " + N(v, 1) + "°") + ".",
{ ctx: "asin", round: 0.1, fig: F(["", o + " cm", h + " cm"], "α ?"), guide: [GSr(M("\\sin \\alpha") + " (au millième) ?", o / h, M(N(o / h, 3)) + ".", 0.001), GSr(M("\\alpha") + " ?", v, M(N(v, 1) + "°") + ".", 0.1)], traps: [TR(deg(Math.acos(o / h)), "Opposé et hypoténuse : sinus, donc sin⁻¹."), TR(deg(Math.atan(o / h)), "Avec l'hypoténuse, ce n'est pas la tangente.")] }); },
() => { const a = R.int(25, 65), o = R.int(3, 12), v = o / sin(a);
return Qv("Le côté opposé à un angle de " + M(a + "°") + " d'un triangle rectangle mesure " + M(o) + " cm. Calcule l'hypoténuse (au centième, en cm).", v, M("\\sin " + a + "° = \\frac{" + o + "}{h}") + ", donc " + M("h = \\frac{" + o + "}{\\sin " + a + "°} \\approx " + N(v, 2)) + " cm.",
{ ctx: "hyp", round: 0.01, fig: F(["", o + " cm", "?"], a + "°"), guide: [GSr(M("\\sin " + a + "°") + " (au millième) ?", sin(a), M(N(sin(a), 3)) + ".", 0.001), GSr("Hypoténuse (" + M(o + " : \\sin " + a + "°") + ") ?", v, M(N(v, 2)) + " cm.", 0.01)], traps: [TR(o * sin(a), "L'hypoténuse est le plus long côté : on DIVISE par sin."), TR(o / cos(a), "Le côté donné est opposé : sinus.")] }); },
],
3: [
() => { const a = R.int(20, 60), dist = R.int(15, 60), eye = 1.6, v = dist * tan(a) + eye;
return Qv("Une personne dont les yeux sont à " + M("1{,}6") + " m du sol se tient à " + M(dist) + " m d'un immeuble. Elle voit son sommet sous un angle de " + M(a + "°") + " avec l'horizontale. Quelle est la hauteur de l'immeuble (au centième, en m) ?", v, M(dist + " \\cdot \\tan " + a + "° \\approx " + N(dist * tan(a), 2)) + " m au-dessus des yeux, plus " + M("1{,}6") + " m : " + M(N(v, 2)) + " m.",
{ ctx: "immeuble", round: 0.01, fig: F([dist + " m", "?", ""], a + "°"), guide: [GSr("Hauteur au-dessus des yeux ?", dist * tan(a), M(N(dist * tan(a), 2)) + " m.", 0.01), GSr("Hauteur totale ?", v, M(N(v, 2)) + " m.", 0.01)], traps: [TR(dist * tan(a), "N'oublie pas d'ajouter la hauteur des yeux."), TR(dist * sin(a) + eye, "La distance est horizontale (adjacent) : tangente.")] }); },
() => { const L = pk([5, 6, 8, 10]), a = R.int(60, 78), h = L * sin(a), dd = L * cos(a);
return Qv("Une échelle de " + M(L) + " m est appuyée contre un mur ; elle fait un angle de " + M(a + "°") + " avec le sol. À quelle distance du mur se trouve son pied (au centième, en m) ?", dd, M(L + " \\cdot \\cos " + a + "° \\approx " + N(dd, 2)) + " m (et elle atteint " + M(N(h, 2)) + " m de haut).",
{ ctx: "echelle", round: 0.01, fig: F(["?", "", L + " m"], a + "°"), guide: [GSr(M("\\cos " + a + "°") + " (au millième) ?", cos(a), M(N(cos(a), 3)) + ".", 0.001), GSr("Distance au mur ?", dd, M(N(dd, 2)) + " m.", 0.01)], traps: [TR(h, "Ça, c'est la hauteur atteinte (côté opposé à l'angle au sol)."), TR(L * tan(a), "L'échelle est l'hypoténuse : cosinus.")] }); },
() => { const h = pk([120, 150, 200, 250]), dd = pk([1500, 2000, 2500]), v = deg(Math.atan(h / dd));
return Qv("Une route monte de " + M(h) + " m sur une distance horizontale de " + M(N(dd / 1000) + "\\ \\text{km}") + ". Quel angle fait-elle avec l'horizontale (au dixième de degré) ?", v, M("\\tan \\alpha = \\frac{" + h + "}{" + dd + "}") + " ; " + M("\\alpha \\approx " + N(v, 1) + "°") + " (pente " + M(N((100 * h) / dd, 1) + "\\,\\%") + ").",
{ ctx: "route", round: 0.1, fig: FIG.trigTriangle([N(dd / 1000) + " km", h + " m", ""], "α ?", v), guide: [GSr("Même unité : " + M("\\tan \\alpha = \\frac{" + h + "}{" + dd + "}") + " (au millième) ?", h / dd, M(N(h / dd, 3)) + ".", 0.001), GSr(M("\\alpha") + " ?", v, M(N(v, 1) + "°") + ".", 0.1)], traps: [TR((100 * h) / dd, "Ça, c'est la pente en % ; on demande l'angle en degrés."), TR(deg(Math.atan(h / (dd / 1000))), "Convertis les km en m avant de diviser.")] }); },
],
};


const TE = {
1: [
() => { const h = 2 * R.int(2, 9);
return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + M(h) + " cm et un angle aigu " + M("30°") + ". Calcule, sans calculatrice, le côté opposé à cet angle (en cm).", h / 2, M("\\sin 30° = \\frac{1}{2}") + " : " + M("\\frac{" + h + "}{2} = " + h / 2) + " cm.",
{ ctx: "sin30", fig: F(["", "?", h + " cm"], "30°"), guide: [GS(M("\\sin 30°") + " (fraction) ?", 0.5, M("\\frac{1}{2}") + "."), GS("Côté opposé ?", h / 2, M(h / 2) + " cm.")], traps: [TR((h * Math.sqrt(3)) / 2, "Ça, c'est le côté adjacent (cos 30°)."), TR(h * 30 / 90, "On utilise sin 30° = 1/2.")] }); },
() => { const a = pk([45, 45, 30, 60]), v = a === 45 ? 100 : r6(100 * tan(a));
if (a !== 45) return Qv("Une route est inclinée de " + M(a + "°") + ". Quelle est sa pente en % (au dixième) ?", v, "Pente " + M("= \\tan " + a + "° \\cdot 100\\,\\% \\approx " + N(v, 1) + "\\,\\%") + ".", { ctx: "pente-" + a, round: 0.1, fig: F(["", "", ""], a + "°"), guide: [GSr(M("\\tan " + a + "°") + " (au millième) ?", tan(a), M(N(tan(a), 3)) + ".", 0.001), GSr("Pente en % ?", v, M(N(v, 1) + "\\,\\%") + ".", 0.1)], traps: [TR(a, "Un angle n'est pas une pente : pente = tan(angle) · 100 %."), TR((a / 90) * 100, "Pas une règle de trois : utilise la tangente.")] });
return Qv("Une rampe est inclinée de " + M("45°") + ". Quelle est sa pente en % ?", 100, M("\\tan 45° = 1") + " : on monte d'autant qu'on avance, soit " + M("100\\,\\%") + ".", { ctx: "pente-45", fig: F(["", "", ""], "45°"), guide: [GS(M("\\tan 45°") + " ?", 1, M(1) + "."), GS("Pente en % ?", 100, M("100\\,\\%") + ".")], traps: [TR(45, "Un angle n'est pas une pente."), TR(50, "45° est la moitié de 90°, mais la pente n'est pas proportionnelle à l'angle.")] }); },
() => { const k = R.int(2, 9);
return Qv("Un triangle rectangle isocèle a une hypoténuse de " + M(2 * k) + " cm. Calcule la longueur d'une cathète (valeur exacte, touche √).", k * Math.SQRT2, M("\\cos 45° = \\frac{\\sqrt{2}}{2}") + " : " + M(2 * k + " \\cdot \\frac{\\sqrt{2}}{2} = " + k + "\\sqrt{2}") + " cm.",
{ ctx: "cos45", radical: true, canon: k + "√2", fig: F(["?", "", 2 * k + " cm"], "45°"), guide: [GSR(M("\\cos 45°") + " ?", Math.SQRT2 / 2, M("\\frac{\\sqrt{2}}{2}") + "."), GSR("Cathète ?", k * Math.SQRT2, M(k + "\\sqrt{2}") + " cm.")], traps: [TR(k, "Les cathètes ne valent pas la moitié de l'hypoténuse."), TR(2 * k * Math.SQRT2, "On multiplie par √2/2, pas par √2.")] }); },
],
2: [
() => { const k = R.int(2, 9);
return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + M(2 * k) + " cm et un angle aigu " + M("60°") + ". Calcule le côté opposé à cet angle (valeur exacte, touche √).", k * Math.sqrt(3), M("\\sin 60° = \\frac{\\sqrt{3}}{2}") + " : " + M(2 * k + " \\cdot \\frac{\\sqrt{3}}{2} = " + k + "\\sqrt{3}") + " cm.",
{ ctx: "sin60", radical: true, canon: k + "√3", fig: F(["", "?", 2 * k + " cm"], "60°"), guide: [GSR(M("\\sin 60°") + " ?", Math.sqrt(3) / 2, M("\\frac{\\sqrt{3}}{2}") + "."), GSR("Côté opposé ?", k * Math.sqrt(3), M(k + "\\sqrt{3}") + " cm.")], traps: [TR(k, "Ça, c'est le côté adjacent (cos 60° = 1/2)."), TR(k * Math.SQRT2, "C'est √3/2 pour 60°.")] }); },
() => { const p = pk([5, 8, 10, 12, 15]), v = deg(Math.atan(p / 100));
return Qv("Un panneau indique une pente de " + M(p + "\\,\\%") + ". Quel angle la route fait-elle avec l'horizontale (au dixième de degré) ?", v, M("\\tan \\alpha = " + N(p / 100)) + ", " + M("\\alpha = \\tan^{-1}(" + N(p / 100) + ") \\approx " + N(v, 1) + "°") + ".",
{ ctx: "angle-pente", round: 0.1, fig: F(["100", String(p), ""], "α ?"), guide: [GS(M("\\tan \\alpha") + " (décimal) ?", p / 100, M(N(p / 100)) + " : on monte de " + p + " m pour 100 m."), GSr(M("\\alpha") + " ?", v, M(N(v, 1) + "°") + ".", 0.1)], traps: [TR(p, "Une pente de " + p + " % n'est pas un angle de " + p + "°."), TR((p * 90) / 100, "Utilise tan⁻¹, pas une règle de trois.")] }); },
() => { const [o, h] = pk([[3, 5], [4, 5], [5, 13], [12, 13], [8, 17]]), c = Math.sqrt(h * h - o * o) / h;
return Qv("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin \\alpha = \\frac{" + o + "}{" + h + "}") + ". Calcule " + M("\\cos \\alpha") + " (fraction).", c, M("\\cos^2 \\alpha = 1 - \\frac{" + o * o + "}{" + h * h + "} = \\frac{" + (h * h - o * o) + "}{" + h * h + "}") + ", " + M("\\cos \\alpha = \\frac{" + Math.sqrt(h * h - o * o) + "}{" + h + "}") + ".",
{ ctx: "pythagore-trig", guide: [GS(M("\\cos^2 \\alpha") + " (fraction) ?", c * c, M("\\frac{" + (h * h - o * o) + "}{" + h * h + "}") + "."), GS(M("\\cos \\alpha") + " ?", c, M("\\frac{" + Math.sqrt(h * h - o * o) + "}{" + h + "}") + ".")], traps: [TR(1 - o / h, "sin² + cos² = 1 : ce sont les CARRÉS."), TR(c * c, "N'oublie pas la racine.")] }); },
],
3: [
() => { const k = R.int(1, 6);
return Qv("Dans un triangle rectangle, le côté adjacent à un angle de " + M("30°") + " mesure " + M(3 * k) + " cm. Calcule le côté opposé (valeur exacte, touche √).", k * Math.sqrt(3), M("\\tan 30° = \\frac{\\sqrt{3}}{3}") + " : " + M(3 * k + " \\cdot \\frac{\\sqrt{3}}{3} = " + (k === 1 ? "" : k) + "\\sqrt{3}") + " cm.",
{ ctx: "tan30", radical: true, canon: (k === 1 ? "" : k) + "√3", fig: F([3 * k + " cm", "?", ""], "30°"), guide: [GSR(M("\\tan 30°") + " ?", Math.sqrt(3) / 3, M("\\frac{\\sqrt{3}}{3}") + "."), GSR("Côté opposé ?", k * Math.sqrt(3), M((k === 1 ? "" : k) + "\\sqrt{3}") + " cm.")], traps: [TR(3 * k * Math.sqrt(3), "tan 30° = √3/3 (moins que 1), pas √3."), TR(1.5 * k, "Ça serait sin 30° avec l'hypoténuse.")] }); },
() => { const p = pk([6, 8, 10, 12]), dkm = pk([1.5, 2, 2.5, 3]), v = p * dkm * 10;
return Qv("Une route de montagne a une pente de " + M(p + "\\,\\%") + ". De combien de mètres monte-t-on pour " + M(N(dkm) + "\\ \\text{km}") + " parcourus à l'horizontale ?", v, M(p + "\\,\\%") + " : " + M(p) + " m pour 100 m ; " + M(N(dkm * 1000) + " \\cdot " + N(p / 100) + " = " + N(v)) + " m.",
{ ctx: "denivele", fig: FIG.trigTriangle([N(dkm) + " km", "?", ""], "", Math.atan(p / 100) * 180 / Math.PI), guide: [GS("Distance horizontale en m ?", dkm * 1000, M(N(dkm * 1000)) + " m."), GS("Montée ?", v, M(N(v)) + " m.")], traps: [TR(p * dkm, "Convertis les km en m."), TR(r6(dkm * 1000 * sin(p)), "Une pente en % n'est pas un angle.")] }); },
() => { const k = R.int(2, 6);
return Qv("Un triangle équilatéral a des côtés de " + M(2 * k) + " cm. Calcule son aire avec " + M("\\sin 60°") + " (valeur exacte, touche √, en cm²).", k * k * Math.sqrt(3), "Hauteur " + M(2 * k + " \\cdot \\sin 60° = " + k + "\\sqrt{3}") + " ; aire " + M("\\frac{" + 2 * k + " \\cdot " + k + "\\sqrt{3}}{2} = " + k * k + "\\sqrt{3}") + " cm².",
{ ctx: "aire-equi", fig: GF.isoH(2 * k, 2 * k, { names: false, lb: 2 * k + " cm", ls: 2 * k + " cm", lh: "h" }), radical: true, canon: k * k + "√3", guide: [GSR("Hauteur ?", k * Math.sqrt(3), M(k + "\\sqrt{3}") + "."), GSR("Aire ?", k * k * Math.sqrt(3), M(k * k + "\\sqrt{3}") + " cm².")], traps: [TR(2 * k * k * Math.sqrt(3), "Aire d'un triangle : ÷ 2."), TR(k * k, "N'oublie pas le facteur √3.")] }); },
],
};


const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
const fr = (p, q) => "\\frac{" + p + "}{" + q + "}";
const pick3 = () => { const [a, b, c] = pk(TRI), sw = R.rand() < 0.5; return sw ? [b, a, c] : [a, b, c]; };
const Qx = (q, value, sol, o) => Qv(q, value, sol, Object.assign({ canon: o.canon }, o));
const TRL = {
1: [
() => { const [p, q, c] = pick3();
return Qx("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + fr(p, c)) + ". Calcule " + M("\\cos\\alpha") + " (fraction).", q / c, M("\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - " + fr(p * p, c * c) + " = " + fr(q * q, c * c)) + ", donc " + M("\\cos\\alpha = " + fr(q, c)) + " (positif : l'angle est aigu).",
{ ctx: "sin-vers-cos", canon: q + "/" + c, guide: [GS(M("\\sin^2\\alpha") + " = ? (fraction)", (p * p) / (c * c), M("\\left(" + fr(p, c) + "\\right)^2 = " + fr(p * p, c * c)) + "."), GS(M("\\cos^2\\alpha = 1 - \\sin^2\\alpha") + " = ?", (q * q) / (c * c), M(fr(q * q, c * c)) + "."), GS(M("\\cos\\alpha") + " = ?", q / c, M(fr(q, c)) + " (racine positive).")],
traps: [TR(1 - p / c, "On utilise les carrés : cos²α = 1 − sin²α, pas cos α = 1 − sin α."), TR((q * q) / (c * c), "C'est cos²α ; il reste à prendre la racine."), TR(p / c, "C'est le sinus ; on cherche le cosinus.")] }); },
() => { const [p, q, c] = pick3();
return Qx("L'angle " + M("\\alpha") + " est aigu et " + M("\\cos\\alpha = " + fr(q, c)) + ". Calcule " + M("\\sin\\alpha") + " (fraction).", p / c, M("\\sin^2\\alpha = 1 - " + fr(q * q, c * c) + " = " + fr(p * p, c * c)) + ", donc " + M("\\sin\\alpha = " + fr(p, c)) + ".",
{ ctx: "cos-vers-sin", canon: p + "/" + c, guide: [GS(M("\\sin^2\\alpha = 1 - \\cos^2\\alpha") + " = ? (fraction)", (p * p) / (c * c), M("1 - " + fr(q * q, c * c) + " = " + fr(p * p, c * c)) + "."), GS(M("\\sin\\alpha") + " = ?", p / c, M(fr(p, c)) + ".")],
traps: [TR(1 - q / c, "sin²α + cos²α = 1 porte sur les carrés."), TR((p * p) / (c * c), "C'est sin²α ; prends la racine.")] }); },
() => { const [a0, b0, c] = pk([[3, 4, 5], [7, 24, 25]]), sw = R.rand() < 0.5, p = sw ? b0 : a0, q = sw ? a0 : b0, dS = (p / c).toFixed(2), dC = (q / c).toFixed(2);
const ask = pk(["tan", "cos"]);
return ask === "tan"
? Qx("Pour un angle aigu " + M("\\alpha") + ", " + M("\\sin\\alpha = " + dS.replace(".", "{,}")) + " et " + M("\\cos\\alpha = " + dC.replace(".", "{,}")) + ". Calcule " + M("\\tan\\alpha") + " (fraction ou décimal).", p / q, M("\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{" + dS.replace(".", "{,}") + "}{" + dC.replace(".", "{,}") + "} = " + fr(p, q)) + ".",
{ ctx: "tan-quotient", guide: [GS(M("\\tan\\alpha = \\sin\\alpha \\div \\cos\\alpha") + " = ?", p / q, M(fr(p, q)) + ".")], traps: [TR(q / p, "tan α = sin α ÷ cos α (et non l'inverse)."), TR((p * q) / (c * c), "On divise, on ne multiplie pas.")] })
: Qx("Pour un angle aigu " + M("\\alpha") + ", " + M("\\sin\\alpha = " + dS.replace(".", "{,}")) + ". Calcule " + M("\\cos\\alpha") + " (décimal).", q / c, M("\\cos\\alpha = \\sqrt{1 - " + dS.replace(".", "{,}") + "^2} = \\sqrt{" + (1 - (p / c) ** 2).toFixed(4).replace(/0+$/, "").replace(".", "{,}") + "} = " + dC.replace(".", "{,}")) + ".",
{ ctx: "decimal", guide: [GS(M(dS.replace(".", "{,}") + "^2") + " = ?", (p / c) ** 2, M(((p / c) ** 2).toFixed(4).replace(/0+$/, "").replace(".", "{,}")) + "."), GS(M("1 - " + dS.replace(".", "{,}") + "^2") + " = ?", 1 - (p / c) ** 2, M((1 - (p / c) ** 2).toFixed(4).replace(/0+$/, "").replace(".", "{,}")) + "."), GS(M("\\cos\\alpha") + " = ?", q / c, M(dC.replace(".", "{,}")) + ".")], traps: [TR(1 - p / c, "On travaille avec les carrés : cos²α = 1 − sin²α."), TR((q / c) ** 2, "C'est cos²α ; prends la racine.")] }); },
],
2: [
() => { const [p, q, c] = pick3();
return Qx("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + fr(p, c)) + ". Calcule " + M("\\tan\\alpha") + " (fraction).", p / q, M("\\cos\\alpha = \\sqrt{1 - " + fr(p * p, c * c) + "} = " + fr(q, c)) + ", puis " + M("\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = " + fr(p, c) + " \\div " + fr(q, c) + " = " + fr(p, q)) + ".",
{ ctx: "sin-vers-tan", canon: p + "/" + q, guide: [GS("D'abord " + M("\\cos\\alpha") + " = ?", q / c, M(fr(q, c)) + "."), GS(M("\\tan\\alpha = \\sin\\alpha \\div \\cos\\alpha") + " = ?", p / q, M(fr(p, c) + " \\div " + fr(q, c) + " = " + fr(p, q)) + ".")],
traps: [TR(q / p, "tan α = sin α ÷ cos α : opposé sur adjacent."), TR(q / c, "C'est cos α ; il faut encore diviser.")] }); },
() => { const [p, q, c] = pick3(), ask = pk(["sin", "cos"]), v = ask === "sin" ? p / c : q / c;
return Qx("L'angle " + M("\\alpha") + " est aigu et " + M("\\tan\\alpha = " + fr(p, q)) + ". Calcule " + M("\\" + ask + "\\alpha") + " (fraction).", v, "On dessine un triangle rectangle avec opposé " + M(p) + " et adjacent " + M(q) + " : hypoténuse " + M("\\sqrt{" + p * p + " + " + q * q + "} = " + c) + ". " + M("\\" + ask + "\\alpha = " + (ask === "sin" ? fr(p, c) : fr(q, c))) + ".",
{ ctx: "tan-vers-" + ask, canon: (ask === "sin" ? p : q) + "/" + c, guide: [GS("Triangle d'opposé " + M(p) + " et d'adjacent " + M(q) + ". Hypoténuse ?", c, M("\\sqrt{" + p * p + " + " + q * q + "} = " + c) + "."), GS(M("\\" + ask + "\\alpha") + " = ?", v, M(ask === "sin" ? fr(p, c) : fr(q, c)) + (ask === "sin" ? " (opposé sur hypoténuse)." : " (adjacent sur hypoténuse)."))],
traps: [TR(ask === "sin" ? q / c : p / c, ask === "sin" ? "Le sinus, c'est l'opposé sur l'hypoténuse." : "Le cosinus, c'est l'adjacent sur l'hypoténuse."), TR(ask === "sin" ? p / (p + q) : q / (p + q), "L'hypoténuse se calcule avec Pythagore, pas en additionnant.")] }); },
() => { let p, q; do { q = R.int(3, 7); p = R.int(1, q - 1); } while (gcd(p, q) !== 1 || Number.isInteger(Math.sqrt(q * q - p * p)));
const r = q * q - p * p; let k = 1, m = r; for (let i = 2; i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; k *= i; }
const ex = (k === 1 ? "" : k) + "\\sqrt{" + m + "}", sw = R.rand() < 0.5;
return Qv("L'angle " + M("\\alpha") + " est aigu et " + M((sw ? "\\cos" : "\\sin") + "\\alpha = " + fr(p, q)) + ". Calcule la valeur exacte de " + M((sw ? "\\sin" : "\\cos") + "\\alpha") + ".", Math.sqrt(r) / q, M((sw ? "\\sin" : "\\cos") + "^2\\alpha = 1 - " + fr(p * p, q * q) + " = " + fr(r, q * q)) + ", donc " + M((sw ? "\\sin" : "\\cos") + "\\alpha = \\frac{" + ex + "}{" + q + "}") + ".",
{ ctx: "exacte", radical: true, canon: (k === 1 ? "" : k) + "sqrt(" + m + ")/" + q, guide: [GS(M((sw ? "\\sin" : "\\cos") + "^2\\alpha") + " = ? (fraction)", r / (q * q), M("1 - " + fr(p * p, q * q) + " = " + fr(r, q * q)) + "."), GSR(M((sw ? "\\sin" : "\\cos") + "\\alpha") + " = ? (valeur exacte, avec √)", Math.sqrt(r) / q, M("\\frac{\\sqrt{" + r + "}}{" + q + "} = \\frac{" + ex + "}{" + q + "}") + ".")],
traps: [TR(1 - p / q, "On travaille avec les carrés."), TR(r / (q * q), "C'est le carré ; prends la racine.")] }); },
],
3: [
() => { const [p, q, c] = pick3(), v = 1 + p / c;
return Qx("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + fr(p, c)) + ". Calcule " + M("\\sin^2\\alpha + \\cos^2\\alpha + \\tan\\alpha \\cdot \\cos\\alpha") + " (fraction).", v, M("\\sin^2\\alpha + \\cos^2\\alpha = 1") + " et " + M("\\tan\\alpha \\cdot \\cos\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} \\cdot \\cos\\alpha = \\sin\\alpha") + " : " + M("1 + " + fr(p, c) + " = " + fr(c + p, c)) + ".",
{ ctx: "simplifier", canon: (c + p) + "/" + c, guide: [GS(M("\\sin^2\\alpha + \\cos^2\\alpha") + " = ?", 1, "Toujours " + M(1) + "."), GS(M("\\tan\\alpha \\cdot \\cos\\alpha") + " = ? (c'est une des trois valeurs)", p / c, M("\\sin\\alpha = " + fr(p, c)) + "."), GS("Total ?", v, M(fr(c + p, c)) + ".")],
traps: [TR(1 + q / c, "tan α · cos α = sin α (et non cos α)."), TR(p / c, "N'oublie pas sin²α + cos²α = 1.")] }); },
() => { const t = pk([2, 3, 4, 5]), ask = pk(["cos", "sin"]), v = ask === "cos" ? 1 / Math.sqrt(1 + t * t) : t / Math.sqrt(1 + t * t);
return Qv("L'angle " + M("\\alpha") + " est aigu et " + M("\\tan\\alpha = " + t) + ". Calcule la valeur exacte de " + M("\\" + ask + "\\alpha") + ".", v, "Triangle rectangle d'opposé " + M(t) + " et d'adjacent " + M(1) + " : hypoténuse " + M("\\sqrt{" + (1 + t * t) + "}") + ". " + M("\\" + ask + "\\alpha = \\frac{" + (ask === "cos" ? 1 : t) + "}{\\sqrt{" + (1 + t * t) + "}}") + ".",
{ ctx: "tan-entier-" + ask, radical: true, canon: (ask === "cos" ? 1 : t) + "/sqrt(" + (1 + t * t) + ")", fig: F(["1", String(t), "?"], "α"), guide: [GS(M("\\tan\\alpha = " + t + " = \\frac{" + t + "}{1}") + " : opposé " + M(t) + ", adjacent " + M(1) + ". Hypoténuse (au carré) ?", 1 + t * t, M(t * t + " + 1 = " + (1 + t * t)) + " : hypoténuse " + M("\\sqrt{" + (1 + t * t) + "}") + "."), GSR(M("\\" + ask + "\\alpha") + " = ? (avec √)", v, M("\\frac{" + (ask === "cos" ? 1 : t) + "}{\\sqrt{" + (1 + t * t) + "}}") + ".")],
traps: [TR(ask === "cos" ? 1 / t : t / (1 + t), ask === "cos" ? "1/t, c'est l'adjacent sur l'opposé, pas le cosinus." : "L'hypoténuse vient de Pythagore."), TR(ask === "cos" ? t / Math.sqrt(1 + t * t) : 1 / Math.sqrt(1 + t * t), ask === "cos" ? "Ça, c'est le sinus." : "Ça, c'est le cosinus.")] }); },
() => { const [p, q, c] = pick3(), v = q / p;
return Qx("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + fr(p, c)) + ". Calcule " + M("\\tan(90° - \\alpha)") + " (fraction).", v, "Dans le triangle rectangle, l'autre angle aigu vaut " + M("90° - \\alpha") + " : son opposé est l'adjacent de " + M("\\alpha") + ". Donc " + M("\\tan(90° - \\alpha) = \\frac{\\cos\\alpha}{\\sin\\alpha} = " + fr(q, c) + " \\div " + fr(p, c) + " = " + fr(q, p)) + ".",
{ ctx: "complementaire", canon: q + "/" + p, guide: [GS(M("\\cos\\alpha") + " = ?", q / c, M(fr(q, c)) + "."), GS(M("\\sin(90° - \\alpha)") + " = ? (l'opposé de l'autre angle est l'adjacent de α)", q / c, M("\\cos\\alpha = " + fr(q, c)) + "."), GS(M("\\tan(90° - \\alpha) = \\frac{\\sin(90° - \\alpha)}{\\cos(90° - \\alpha)}") + " = ?", v, M(fr(q, p)) + ".")],
traps: [TR(p / q, "Ça, c'est tan α ; pour l'angle complémentaire, opposé et adjacent s'échangent."), TR(q / c, "C'est cos α ; il faut encore diviser.")] }); },
],
};

const PROBS = {
trigrel: [() => P("Dans un triangle rectangle, l'angle aigu α vérifie sin α = 0,6. L'hypoténuse mesure 15 cm.", [["a) cos α (décimal)", 0.8], ["b) Côté opposé à α (cm)", 9], ["c) Côté adjacent à α (cm)", 12]], ["cos²α = 1 − 0,36.", "opposé = 15 · sin α."], "a) " + M("\\sqrt{0{,}64} = 0{,}8") + " ; b) " + M("15 \\cdot 0{,}6 = 9") + " ; c) " + M("15 \\cdot 0{,}8 = 12") + " cm.")],
trigo: [() => P("Un cerf-volant est retenu par un fil tendu de 40 m qui fait un angle de 35° avec le sol (fil tenu à 1 m du sol).", [["a) Hauteur au-dessus de la main (m, au centième)", 22.94, 0.01], ["b) Hauteur au-dessus du sol (m, au centième)", 23.94, 0.01], ["c) Distance horizontale main–cerf-volant (m, au centième)", 32.77, 0.01]], ["Le fil est l'hypoténuse.", "sin pour la hauteur, cos pour l'horizontale."], "a) " + M("40 \\sin 35° \\approx 22{,}94") + " ; b) " + M("23{,}94") + " ; c) " + M("40 \\cos 35° \\approx 32{,}77") + ".")],
trigexact: [() => P("Un triangle rectangle a une hypoténuse de 12 cm et un angle de 30°.", [["a) Côté opposé à 30° (cm)", 6], ["b) Côté adjacent (cm, valeur exacte : tape 6√3)", 6 * Math.sqrt(3)], ["c) Aire (cm², valeur exacte : tape 18√3)", 18 * Math.sqrt(3)]], ["sin 30° = 1/2.", "cos 30° = √3/2."], "a) 6 ; b) " + M("6\\sqrt{3}") + " ; c) " + M("\\frac{6 \\cdot 6\\sqrt{3}}{2} = 18\\sqrt{3}") + ".")],
};


TG[2].push(() => { const al = R.pick([25, 35, 40, 50, 55, 65]), c = R.int(6, 15), v = +(c * Math.sin((al * Math.PI) / 180)).toFixed(2), faux = +(c * Math.cos((al * Math.PI) / 180)).toFixed(2), w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + M(c) + " cm et un angle aigu " + M("\\alpha") + " vaut " + M(al + "°") + ". Pour le côté <b>opposé</b> à " + M("\\alpha") + ", " + w + " écrit : « " + M(c + " \\cdot \\cos " + al + "° \\approx " + dec(faux)) + " cm ». Trouve l'erreur, puis calcule ce côté (au centième, en cm).", v,
"Erreur : le cosinus relie le côté <b>adjacent</b> et l'hypoténuse. Pour le côté opposé : " + M("\\sin \\alpha = \\frac{\\text{opposé}}{\\text{hypoténuse}}") + ", donc " + M(c + " \\cdot \\sin " + al + "° \\approx " + dec(v)) + " cm.",
{ round: 0.01, ctx: "erreur", guide: [GS("Quelle fonction relie l'opposé et l'hypoténuse ? Donne " + M("\\sin " + al + "°") + " (au millième).", Math.sin((al * Math.PI) / 180), M("\\sin " + al + "° \\approx " + dec(+Math.sin((al * Math.PI) / 180).toFixed(3))) + ".", 0.001), GS("Côté opposé : " + M(c + " \\cdot \\sin " + al + "°") + " ≈ ? (au centième)", v, M(dec(v)) + " cm.", 0.01)],
traps: [TRAP(faux, "C'est le calcul de " + w + " : " + M("c \\cdot \\cos \\alpha") + " donne le côté adjacent.")] }); });
const ALL = { trigo: TG, trigexact: TE, trigrel: TRL };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
trigo: "SOH-CAH-TOA : sin = opposé/hypoténuse, cos = adjacent/hypoténuse, tan = opposé/adjacent. Pour un angle : sin⁻¹, cos⁻¹, tan⁻¹ (calculatrice en degrés).",
trigexact: "sin 30° = cos 60° = 1/2 ; sin 60° = cos 30° = √3/2 ; sin 45° = cos 45° = √2/2 ; tan 45° = 1. Pente (%) = tan(angle) · 100.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
trigo: ["Sinus, cosinus, tangente : un côté", "Calculer un angle, l'hypoténuse", "Immeuble, échelle, route"],
trigexact: ["30°, 45°, pente de 100 %", "60°, angle d'une pente, sin² + cos²", "tan 30°, dénivelé, aire de l'équilatéral"],
});
})();



(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const r6 = (v) => +(+v).toFixed(6);
const den = (v) => { for (let d = 1; d <= 120; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; };
const fS = (v) => { const d = den(v); return d === 1 ? String(Math.round(v)) : Math.round(v * d) + "/" + d; };
const fT = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
const xm = (r) => (r === 0 ? "x" : r > 0 ? "x - " + r : "x + " + -r);
const xs = (r) => xm(r).replace(/ /g, "");
const show = (spec) => spec.values.map(fS).join(" ; ");
const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { let c; try { c = show(tr.spec); if (seen.has(c) || tr.spec.kind !== spec.kind || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status === "correct") return false; } catch (e) { return false; } seen.add(c); return true; }
return isFinite(tr.v) && Math.abs(tr.v - spec.value) > 1e-9; }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const QN = (q, value, sol, o) => mk(q, Object.assign({ kind: "value", value }, o.radical ? { radical: true } : {}), sol, o);
const QSet = (q, vals, sol, o) => mk(q, { kind: "set", values: [...new Set(vals)] }, sol, o);
const QX = (q, expr, form, sol, o) => mk(q, Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol, Object.assign({ canon: expr }, o, { traps: (o.traps || []).filter((tr) => { try { return !Expr.equivalent(Expr.parse(tr.e), Expr.parse(expr)); } catch (e) { return false; } }) }));
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals)] }, sol });
const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
const TSet = (vals, m) => ({ spec: { kind: "set", values: [...new Set(vals)] }, m });
const TX = (e, m) => ({ e, m });
const TR = TRAP;
const P = (q, parts, hints, sol) => ({ q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });


const VA = {
1: [
() => { const a = R.int(2, 12), b = R.int(1, 12);
return QN("Calcule : " + M("|-" + a + "| + |" + b + "|"), a + b, M(a + " + " + b + " = " + (a + b)) + " : la valeur absolue est une distance à zéro, toujours positive.", { ctx: "somme", guide: [GS(M("|-" + a + "|") + " ?", a, M(a) + "."), GS("Résultat ?", a + b, M(a + b) + ".")], traps: [TR(b - a, "|−" + a + "| = " + a + " (positif).")] }); },
() => { const a = R.int(1, 9), b = a + R.int(2, 9);
return QN("Calcule : " + M("|" + a + " - " + b + "|"), b - a, "On calcule d'abord l'intérieur : " + M("|" + (a - b) + "| = " + (b - a)) + ".", { ctx: "difference", guide: [GS("Intérieur " + M(a + " - " + b) + " ?", a - b, M(a - b) + "."), GS("Valeur absolue ?", b - a, M(b - a) + ".")], traps: [TR(a - b, "Une valeur absolue n'est jamais négative."), TR(a + b, "On calcule d'abord ce qui est entre les barres.")] }); },
() => { const a = nz(-9, 9), b = nz(-9, 9); if (a === b) return null;
return QN("Quelle est la distance entre " + M(a) + " et " + M(b) + " sur la droite des nombres ? (" + M("|a - b|") + ")", Math.abs(a - b), M("|" + a + " - " + par(b) + "| = |" + (a - b) + "| = " + Math.abs(a - b)) + ".", { ctx: "distance", guide: [GS(M(a + " - " + par(b)) + " ?", a - b, M(a - b) + "."), GS("Distance ?", Math.abs(a - b), M(Math.abs(a - b)) + ".")], traps: [TR(Math.abs(a + b), "Distance : on soustrait, |a − b|."), TR(a - b, "Une distance est positive.")] }); },
],
2: [
() => { const a = R.int(2, 9), b = R.int(3, 12); if (a === b) return null;
return QSet("Résous : " + M("|" + a + " - x| = " + b) + ".", [a - b, a + b], M(a + " - x = \\pm " + b) + " : " + M("x = " + (a - b)) + " ou " + M("x = " + (a + b)) + ".", { ctx: "eq", guide: [GSet("Valeurs de " + M(a + " - x") + " ?", [b, -b], M("\\pm " + b) + "."), GSet("Solutions ?", [a - b, a + b], M(a - b) + " et " + M(a + b) + ".")], traps: [TSet([a + b], "|…| = " + b + " : deux cas, +" + b + " et −" + b + "."), TSet([a - b, -a - b], "Isole x correctement dans chaque cas.")] }); },
() => { const a = nz(-6, 6), x = nz(-6, 6), v = Math.abs(2 * x - a) - Math.abs(x);
return QN("Calcule " + M("|2x " + (a < 0 ? "+ " + -a : "- " + a) + "| - |x|") + " pour " + M("x = " + x) + ".", v, M("|" + (2 * x - a) + "| - |" + x + "| = " + Math.abs(2 * x - a) + " - " + Math.abs(x) + " = " + v) + ".", { ctx: "valeur", guide: [GS(M("|2x " + (a < 0 ? "+ " + -a : "- " + a) + "|") + " ?", Math.abs(2 * x - a), M(Math.abs(2 * x - a)) + "."), GS("Résultat ?", v, M(v) + ".")], traps: [TR(2 * x - a - x, "Prends la valeur absolue de chaque bloc."), TR(Math.abs(2 * x - a - x), "|A| − |B| n'est pas |A − B|.")] }); },
() => { const c = nz(-5, 5), r = R.int(1, 6);
return QN("Combien d'entiers " + M("x") + " vérifient " + M("|" + xm(c) + "| \\le " + r) + " ?", 2 * r + 1, "De " + M(c - r) + " à " + M(c + r) + " : " + M(2 * r + 1) + " entiers.", { ctx: "compte", guide: [GS("Plus petit entier ?", c - r, M(c - r) + "."), GS("Nombre d'entiers ?", 2 * r + 1, M(2 * r + 1) + ".")], traps: [TR(2 * r, "Les bornes sont comprises (≤)."), TR(r + 1, "Distance au plus " + r + " de part et d'autre de " + c + ".")] }); },
],
3: [
() => { const c = R.int(1, 5), d = R.int(2, 6);
return QSet("Résous : " + M("\\left|\\frac{x}{2} - " + c + "\\right| = " + d) + ".", [2 * (c - d), 2 * (c + d)], M("\\frac{x}{2} = " + c + " \\pm " + d) + " : " + M("x = " + 2 * (c + d)) + " ou " + M("x = " + 2 * (c - d)) + ".", { ctx: "eq-frac", guide: [GSet("Valeurs de " + M("\\frac{x}{2}") + " ?", [c + d, c - d], M(c + d) + " et " + M(c - d) + "."), GSet("Solutions ?", [2 * (c - d), 2 * (c + d)], M(2 * (c - d)) + " et " + M(2 * (c + d)) + ".")], traps: [TSet([c - d, c + d], "Multiplie par 2 pour obtenir x.")] }); },
() => { const a = R.int(1, 6), b = a + R.int(2, 8);
return QSet("Résous : " + M("|" + xm(a) + "| = |" + xm(b) + "|") + ".", [(a + b) / 2], "x est à égale distance de " + M(a) + " et " + M(b) + " : le milieu " + M(fT((a + b) / 2)) + ".", { ctx: "milieu", guide: [GSet("Solution ?", [(a + b) / 2], M(fT((a + b) / 2)) + ".")], traps: [TSet([a, b], "Ce sont les points de référence ; x est entre les deux.")] }); },
() => { const k = R.int(2, 9);
return QN("Combien de solutions l'équation " + M("|x| = x - " + k) + " a-t-elle ?", 0, "Si " + M("x \\ge 0") + " : " + M("x = x - " + k) + " impossible ; si " + M("x < 0") + " : " + M("-x = x - " + k) + ", " + M("x = " + fT(k / 2)) + " > 0, refusé. Aucune solution.", { ctx: "aucune", guide: [GS("Cas " + M("x < 0") + " : valeur trouvée ?", k / 2, M(fT(k / 2)) + ", positive : contradiction."), GS("Nombre de solutions ?", 0, "0.")], traps: [TR(1, "Vérifie la condition de chaque cas."), TR(2, "Vérifie chaque solution dans l'équation de départ.")] }); },
],
};


const RD = {
1: [
() => { const m = pk([2, 3, 5, 6, 7]), k = R.int(1, 5), a = k * m;
return QN("Rends rationnel le dénominateur : " + M("\\frac{" + a + "}{\\sqrt{" + m + "}}") + " (forme " + M("a\\sqrt{b}") + ").", k * Math.sqrt(m), M("\\frac{" + a + "\\sqrt{" + m + "}}{" + m + "} = " + (k === 1 ? "" : k) + "\\sqrt{" + m + "}") + ".", { ctx: "simple", radical: true, canon: (k === 1 ? "" : k) + "√" + m, guide: [GS("On multiplie haut et bas par " + M("\\sqrt{" + m + "}") + " : nouveau dénominateur ?", m, M(m) + "."), GSR("Résultat ?", k * Math.sqrt(m), M((k === 1 ? "" : k) + "\\sqrt{" + m + "}") + ".")], traps: [TR(a * Math.sqrt(m), "Le dénominateur devient " + m + " : il faut diviser."), TR(a / m, "Il reste une racine au numérateur.")] }); },
() => { const m = pk([2, 3, 5]), k = R.int(2, 6);
return QN("Écris sans racine au dénominateur : " + M("\\frac{" + k + "}{\\sqrt{" + m + "}}") + ". Donne la valeur exacte (touche √).", k / Math.sqrt(m), M("\\frac{" + k + "\\sqrt{" + m + "}}{" + m + "}") + ".", { ctx: "fraction", guide: [GS("Nouveau dénominateur ?", m, M(m) + "."), GSR("Résultat ?", k / Math.sqrt(m), M("\\frac{" + k + "\\sqrt{" + m + "}}{" + m + "}") + ".")], traps: [TR(k * Math.sqrt(m), "Divise par " + m + ".")] }); },
() => { const m = pk([2, 3, 5]), k = R.int(1, 4), v = k * k * m;
return QN("Calcule " + M("\\left(\\frac{" + k * m + "}{\\sqrt{" + m + "}}\\right)^2") + ".", v, M("\\frac{" + k * m + "}{\\sqrt{" + m + "}} = " + (k === 1 ? "" : k) + "\\sqrt{" + m + "}") + ", au carré " + M(v) + ".", { ctx: "carre", guide: [GS("Carré du numérateur ?", k * k * m * m, M(k * k * m * m) + "."), GS("Divisé par " + M(m) + " ?", v, M(v) + ".")], traps: [TR(k * k * m * m, "Le dénominateur au carré vaut " + m + ".")] }); },
],
2: [
() => { const m = pk([2, 3, 5, 6, 7]), a = R.int(1, 3); if (a * a === m) return null; const d = a * a - m;
return QN("Rends rationnel le dénominateur de " + M("\\frac{1}{" + a + " + \\sqrt{" + m + "}}") + ". Donne la valeur exacte (touche √).", 1 / (a + Math.sqrt(m)), "On multiplie par le conjugué " + M(a + " - \\sqrt{" + m + "}") + " : " + M("\\frac{" + a + " - \\sqrt{" + m + "}}{" + a * a + " - " + m + "} = \\frac{" + a + " - \\sqrt{" + m + "}}{" + d + "}") + ".", { ctx: "conjugue", guide: [GS("Dénominateur " + M("(" + a + " + \\sqrt{" + m + "})(" + a + " - \\sqrt{" + m + "})") + " ?", d, M(a * a + " - " + m + " = " + d) + "."), GSR("Résultat ?", 1 / (a + Math.sqrt(m)), M("\\frac{" + a + " - \\sqrt{" + m + "}}{" + d + "}") + ".")], traps: [TR((a + Math.sqrt(m)) / d, "On multiplie par le CONJUGUÉ (signe opposé)."), TR((a - Math.sqrt(m)) / (a * a + m), "(a + b)(a − b) = a² − b².")] }); },
() => { const m = pk([2, 3, 5]), k = R.int(2, 5), v = (2 * k) / Math.sqrt(m) + Math.sqrt(m);
return QN("Simplifie " + M("\\frac{" + 2 * k + "}{\\sqrt{" + m + "}} + \\sqrt{" + m + "}") + " (valeur exacte, touche √).", v, M("\\frac{" + 2 * k + "\\sqrt{" + m + "}}{" + m + "} + \\sqrt{" + m + "} = \\frac{" + (2 * k + m) + "\\sqrt{" + m + "}}{" + m + "}") + ".", { ctx: "somme", guide: [GSR("Premier terme rendu rationnel ?", (2 * k) / Math.sqrt(m), M("\\frac{" + 2 * k + "\\sqrt{" + m + "}}{" + m + "}") + "."), GSR("Somme ?", v, M("\\frac{" + (2 * k + m) + "\\sqrt{" + m + "}}{" + m + "}") + ".")], traps: [TR(Math.sqrt(m) * (2 * k + 1), "Mets au même dénominateur.")] }); },
() => { const m = pk([2, 3, 5]), k = R.int(2, 6);
return QN("Un rectangle a une aire de " + M(k * m) + " cm² et une largeur de " + M("\\sqrt{" + m + "}") + " cm. Calcule sa longueur (valeur exacte, touche √).", k * Math.sqrt(m), M("\\frac{" + k * m + "}{\\sqrt{" + m + "}} = " + k + "\\sqrt{" + m + "}") + " cm.", { ctx: "rectangle", radical: true, canon: k + "√" + m, guide: [GSR("Longueur ?", k * Math.sqrt(m), M(k + "\\sqrt{" + m + "}") + " cm.")], traps: [TR(k * m * Math.sqrt(m), "Aire ÷ largeur : on divise."), TR(k, "Rends rationnel : multiplie par √" + m + "/√" + m + ".")] }); },
],
3: [
() => { const a = pk([3, 4, 5]), m = pk([2, 3, 5, 7]); if (a * a === m) return null; const d = a * a - m, v = (2 * a) / d;
return QN("Calcule " + M("\\frac{1}{" + a + " - \\sqrt{" + m + "}} + \\frac{1}{" + a + " + \\sqrt{" + m + "}}") + " (fraction).", v, "Même dénominateur " + M("(" + a + ")^2 - " + m + " = " + d) + " ; numérateur " + M("(" + a + " + \\sqrt{" + m + "}) + (" + a + " - \\sqrt{" + m + "}) = " + 2 * a) + " : " + M(fT(v)) + ".", { ctx: "somme-conj", guide: [GS("Dénominateur commun ?", d, M(d) + "."), GS("Numérateur ?", 2 * a, M(2 * a) + " (les racines s'annulent)."), GS("Résultat ?", v, M(fT(v)) + ".")], traps: [TR(2 / d, "Le numérateur vaut 2a, pas 2."), TR((2 * a) / (a * a + m), "(a − √m)(a + √m) = a² − m.")] }); },
() => { const m = pk([2, 3, 5]), k = R.int(2, 6), v = (k * k * m) / m;
return QN("Calcule " + M("\\left(\\frac{" + k + "}{\\sqrt{" + m + "}}\\right)^2 \\cdot " + m) + " ?", k * k, M("\\frac{" + k * k + "}{" + m + "} \\cdot " + m + " = " + k * k) + ".", { ctx: "verif", guide: [GS(M("\\left(\\frac{" + k + "}{\\sqrt{" + m + "}}\\right)^2") + " (fraction) ?", (k * k) / m, M(fT((k * k) / m)) + "."), GS("Fois " + M(m) + " ?", k * k, M(k * k) + ".")], traps: [TR(k * k * m, "(√" + m + ")² = " + m + " au dénominateur.")] }); },
() => { const m = pk([2, 3]), a = pk([1, 2]), d = a * a - m, v = (a + Math.sqrt(m)) / d;
return QN("Rends rationnel : " + M("\\frac{\\sqrt{" + m + "} + " + a + "}{" + a + " - \\sqrt{" + m + "}} \\cdot \\frac{1}{\\sqrt{" + m + "} + " + a + "}") + " (valeur exacte, touche √).", 1 / (a - Math.sqrt(m)), "On simplifie d'abord par " + M("\\sqrt{" + m + "} + " + a) + " : " + M("\\frac{1}{" + a + " - \\sqrt{" + m + "}} = \\frac{" + a + " + \\sqrt{" + m + "}}{" + d + "}") + ".", { ctx: "simplifier", guide: [GSR("Après simplification, " + M("\\frac{1}{" + a + " - \\sqrt{" + m + "}}") + " rendu rationnel ?", 1 / (a - Math.sqrt(m)), M("\\frac{" + a + " + \\sqrt{" + m + "}}{" + d + "}") + ".")], traps: [TR(v * d * d, "Le dénominateur vaut " + d + "."), TR(-1 / (a - Math.sqrt(m)), "Attention au signe : " + a * a + " − " + m + " = " + d + ".")] }); },
],
};


const FR = {
1: [
() => { const a = nz(-7, 7), k = nz(-6, 6); if (a === k) return null;
return QX("Simplifie " + M("\\frac{" + poly(pmul([1, -a], [1, -k])) + "}{" + xm(a) + "}") + " (pour " + M("x \\ne " + a) + ").", xs(k), "nodiv", "Le numérateur vaut " + M("(" + xm(a) + ")(" + xm(k) + ")") + " : " + M(xm(k)) + ".", { ctx: "trinome", guide: [GX("Factorise le numérateur", "(" + xs(a) + ")*(" + xs(k) + ")", M("(" + xm(a) + ")(" + xm(k) + ")") + "."), GX("Après simplification", xs(k), M(xm(k)) + ".")], traps: [TX(xs(-k), "Attention au signe du facteur restant.")] }); },
() => { const k = R.int(1, 8);
return QX("Simplifie " + M("\\frac{x^2 - " + k * k + "}{x + " + k + "}") + ".", "x-" + k, "nodiv", "Différence de carrés : " + M("\\frac{(x - " + k + ")(x + " + k + ")}{x + " + k + "} = x - " + k) + ".", { ctx: "diff-carres", guide: [GX("Factorise le numérateur", "(x-" + k + ")*(x+" + k + ")", M("(x - " + k + ")(x + " + k + ")") + "."), GX("Résultat", "x-" + k, M("x - " + k) + ".")], traps: [TX("x+" + k, "C'est le facteur x + " + k + " qui se simplifie."), TX("x-" + k * k, "On ne simplifie pas terme à terme.")] }); },
() => { const a = R.int(2, 6), k = nz(-6, 6);
return QX("Simplifie " + M("\\frac{" + a + "x " + (a * k < 0 ? "- " + -a * k : "+ " + a * k) + "}{" + a + "}") + ".", "x" + (k < 0 ? k : "+" + k), "nodiv", "Mise en évidence : " + M("\\frac{" + a + "(x " + (k < 0 ? "- " + -k : "+ " + k) + ")}{" + a + "}") + ".", { ctx: "evidence", guide: [GX("Après mise en évidence de " + M(a) + " au numérateur", a + "*(x" + (k < 0 ? k : "+" + k) + ")", M(a + "(x " + (k < 0 ? "- " + -k : "+ " + k) + ")") + "."), GX("Résultat", "x" + (k < 0 ? k : "+" + k), M("x " + (k < 0 ? "- " + -k : "+ " + k)) + ".")], traps: [TX("x+" + a * k, "On divise TOUT le numérateur par " + a + ".")] }); },
],
2: [
() => { const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5); if (new Set([a, b, c]).size < 3) return null;
return QX("Simplifie " + M("\\frac{" + poly(pmul([1, -a], [1, -b])) + "}{" + poly(pmul([1, -a], [1, -c])) + "}") + ".", "(" + xs(b) + ")/(" + xs(c) + ")", "", "Facteur commun " + M(xm(a)) + " : " + M("\\frac{" + xm(b) + "}{" + xm(c) + "}") + ".", { ctx: "deux-trinomes", guide: [GX("Factorise le numérateur", "(" + xs(a) + ")*(" + xs(b) + ")", M("(" + xm(a) + ")(" + xm(b) + ")") + "."), GX("Résultat", "(" + xs(b) + ")/(" + xs(c) + ")", M("\\frac{" + xm(b) + "}{" + xm(c) + "}") + ".")], traps: [TX("(" + xs(-b) + ")/(" + xs(-c) + ")", "Zéro p ↔ facteur (x − p).")] }); },
() => { const k = R.int(1, 6);
return QX("Simplifie " + M("\\frac{" + k + " - x}{x - " + k + "}") + ".", "-1", "", M(k + " - x = -(x - " + k + ")") + " : le quotient vaut " + M("-1") + ".", { ctx: "oppose", guide: [GX("Écris " + M(k + " - x") + " avec " + M("x - " + k), "-(x-" + k + ")", M("-(x - " + k + ")") + "."), GX("Résultat", "-1", M("-1") + ".")], traps: [TX("1", k + " − x est l'OPPOSÉ de x − " + k + ".")] }); },
() => { const a = R.int(2, 5), k = R.int(1, 6);
return QX("Simplifie " + M("\\frac{" + a + "x^2 - " + a * k * k + "}{" + a + "x + " + a * k + "}") + ".", "x-" + k, "nodiv", M("\\frac{" + a + "(x - " + k + ")(x + " + k + ")}{" + a + "(x + " + k + ")} = x - " + k) + ".", { ctx: "evidence-diff", guide: [GX("Numérateur factorisé", a + "*(x-" + k + ")*(x+" + k + ")", M(a + "(x - " + k + ")(x + " + k + ")") + "."), GX("Résultat", "x-" + k, M("x - " + k) + ".")], traps: [TX(a + "*(x-" + k + ")", "Le " + a + " se simplifie aussi (il est au dénominateur).")] }); },
],
3: [
() => { const a = nz(-4, 4), b = nz(-4, 4); if (a === b) return null;
return QX("Simplifie " + M("\\frac{1}{" + xm(a) + "} - \\frac{1}{" + xm(b) + "}") + " en une seule fraction.", "(" + (a - b) + ")/((" + xs(a) + ")*(" + xs(b) + "))", "onefrac", M("\\frac{(" + xm(b) + ") - (" + xm(a) + ")}{(" + xm(a) + ")(" + xm(b) + ")} = \\frac{" + (a - b) + "}{(" + xm(a) + ")(" + xm(b) + ")}") + ".", { ctx: "difference", guide: [GX("Numérateur après réduction", String(a - b), M(a - b) + "."), GX("Une seule fraction", "(" + (a - b) + ")/((" + xs(a) + ")*(" + xs(b) + "))", M("\\frac{" + (a - b) + "}{(" + xm(a) + ")(" + xm(b) + ")}") + ".")], traps: [TX("(" + (b - a) + ")/((" + xs(a) + ")*(" + xs(b) + "))", "Attention à l'ordre : (x − b) − (x − a) = a − b.")] }); },
() => { const a = nz(-4, 4), k = R.int(2, 5);
return QX("Simplifie " + M("\\frac{" + poly([1, -a]) + "}{" + k + "} \\cdot \\frac{" + 2 * k + "}{" + poly(pmul([1, -a], [1, a])) + "}") + ".", "2/(x" + (a < 0 ? a : "+" + a) + ")", "", M(poly(pmul([1, -a], [1, a])) + " = (" + xm(a) + ")(" + xm(-a) + ")") + " : " + M("\\frac{2}{" + xm(-a) + "}") + ".", { ctx: "produit", guide: [GX("Factorise " + M(poly(pmul([1, -a], [1, a]))), "(" + xs(a) + ")*(" + xs(-a) + ")", M("(" + xm(a) + ")(" + xm(-a) + ")") + "."), GX("Résultat", "2/(x" + (a < 0 ? a : "+" + a) + ")", M("\\frac{2}{" + xm(-a) + "}") + ".")], traps: [TX("2/(x" + (a < 0 ? "+" + -a : "-" + a) + ")", "C'est (" + xm(a) + ") qui se simplifie.")] }); },
() => { const a = nz(-5, 5);
return QX("Simplifie " + M("\\frac{x^2 " + (2 * a < 0 ? "- " + -2 * a : "+ " + 2 * a) + "x + " + a * a + "}{x^2 - " + a * a + "}") + ".", "(x" + (a < 0 ? a : "+" + a) + ")/(x" + (a < 0 ? "+" + -a : "-" + a) + ")", "", "Carré parfait et différence de carrés : " + M("\\frac{(" + xm(-a) + ")^2}{(" + xm(-a) + ")(" + xm(a) + ")} = \\frac{" + xm(-a) + "}{" + xm(a) + "}") + ".", { ctx: "carre-parfait", guide: [GX("Numérateur factorisé", "(" + xs(-a) + ")^2", M("(" + xm(-a) + ")^2") + "."), GX("Résultat", "(x" + (a < 0 ? a : "+" + a) + ")/(x" + (a < 0 ? "+" + -a : "-" + a) + ")", M("\\frac{" + xm(-a) + "}{" + xm(a) + "}") + ".")], traps: [TX("1", "Il reste un facteur en haut et en bas.")] }); },
],
};


FR[3].push(() => { const a = R.int(1, 7), s = pk([1, -1]), k = R.int(2, 4), m = R.int(2, 5), d = xm(-s * a), r = xm(s * a), A = a * a;
const e = k + "*(" + xs(s * a) + ")";
return QX("Simplifie " + M("\\frac{x^2 - " + A + "}{" + m + "x} \\div \\frac{" + d + "}{" + k * m + "x}") + " (pour les valeurs de " + M("x") + " permises).", e, "nodiv",
"Diviser, c'est multiplier par l'inverse : " + M("\\frac{x^2 - " + A + "}{" + m + "x} \\cdot \\frac{" + k * m + "x}{" + d + "} = \\frac{(x - " + a + ")(x + " + a + ") \\cdot " + k * m + "x}{" + m + "x \\cdot (" + d + ")} = " + k + "(" + r + ")") + ".",
{ ctx: "division", guide: [GX("Multiplie par l'inverse de la deuxième fraction : écris le produit obtenu", "(x^2-" + A + ")/(" + m + "*x)*(" + k * m + "*x)/(" + xs(-s * a) + ")", M("\\frac{x^2 - " + A + "}{" + m + "x} \\cdot \\frac{" + k * m + "x}{" + d + "}") + "."),
GX("Factorise " + M("x^2 - " + A), "(x-" + a + ")*(x+" + a + ")", M("(x - " + a + ")(x + " + a + ")") + "."), GX("Après simplification", e, M(k + "(" + r + ")") + ".")],
traps: [TX("(x^2-" + A + ")*(" + xs(-s * a) + ")/(" + k * m * m + "*x^2)", "On ne multiplie pas directement : diviser, c'est multiplier par l'INVERSE de la deuxième fraction."), TX("(" + xs(s * a) + ")/" + k, "C'est la deuxième fraction qu'on retourne, pas la première.")] }); });


const VI = {
1: [
() => { const a = nz(-8, 8);
return QSet("Quelle est la valeur interdite de " + M("\\frac{3x}{" + xm(a) + "}") + " ?", [a], M(xm(a) + " = 0 \\iff x = " + a) + ".", { ctx: "simple", guide: [GSet("Valeur interdite ?", [a], M(a) + ".")], traps: [TSet([-a], "Résous " + xm(a) + " = 0 : attention au signe."), TSet([0], "On regarde le DÉNOMINATEUR.")] }); },
() => { const k = R.int(1, 9);
return QSet("Quelles sont les valeurs interdites de " + M("\\frac{x + 1}{x^2 - " + k * k + "}") + " ?", [-k, k], M("x^2 = " + k * k + " \\iff x = \\pm " + k) + ".", { ctx: "carre", guide: [GSet("Valeurs interdites ?", [-k, k], M("\\pm " + k) + ".")], traps: [TSet([k], "x² = " + k * k + " a deux solutions."), TSet([-1], "On regarde le dénominateur, pas le numérateur.")] }); },
() => { const a = pk([2, 3, 4, 5]), z = nz(-5, 5);
return QSet("Quelle est la valeur interdite de " + M("\\frac{1}{" + a + "x " + (a * z > 0 ? "- " + a * z : "+ " + -a * z) + "}") + " ?", [z], M(a + "x = " + a * z + " \\iff x = " + z) + ".", { ctx: "lineaire", guide: [GSet("Valeur interdite ?", [z], M(z) + ".")], traps: [TSet([a * z], "Divise par " + a + "."), TSet([-z], "Attention au signe.")] }); },
],
2: [
() => { const p = nz(-6, 5), q = p + R.int(1, 7);
return QSet("Quelles sont les valeurs interdites de " + M("\\frac{5}{" + poly([1, -(p + q), p * q]) + "}") + " ?", [p, q], M(poly([1, -(p + q), p * q]) + " = (" + xm(p) + ")(" + xm(q) + ")") + " : " + M(p) + " et " + M(q) + ".", { ctx: "trinome", guide: [GSet("Valeurs interdites ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Les zéros de (x − p)(x − q) sont p et q.")] }); },
() => { const a = nz(-5, 5), b = nz(-5, 5); if (a === b) return null;
return QSet("Quelles sont les valeurs interdites de " + M("\\frac{1}{" + xm(a) + "} + \\frac{2}{" + xm(b) + "}") + " ?", [a, b], "Chaque dénominateur doit être non nul : " + M(a) + " et " + M(b) + ".", { ctx: "somme", guide: [GSet("Valeurs interdites ?", [a, b], M(a) + " et " + M(b) + ".")], traps: [TSet([a], "Il y a deux dénominateurs.")] }); },
() => { const a = nz(-6, 6);
return QSet("Quelles sont les valeurs interdites de " + M("\\frac{x}{x^2 " + (a < 0 ? "+ " + -a : "- " + a) + "x}") + " ?", [0, a], M("x(" + xm(a) + ") = 0") + " : " + M(0) + " et " + M(a) + ".", { ctx: "evidence", guide: [GSet("Valeurs interdites ?", [0, a], M(0) + " et " + M(a) + ".")], traps: [TSet([a], "N'oublie pas x = 0 (même si la fraction se simplifie, 0 reste interdit).")] }); },
],
3: [
() => { const p = R.int(1, 4);
return QSet("Quelles sont les valeurs interdites de " + M("\\frac{1}{x^3 - " + p * p + "x}") + " ?", [0, -p, p], M("x(x^2 - " + p * p + ") = x(x - " + p + ")(x + " + p + ")") + " : " + M("0") + ", " + M(-p) + " et " + M(p) + ".", { ctx: "cube", guide: [GSet("Valeurs interdites ?", [0, -p, p], M("0, \\pm " + p) + ".")], traps: [TSet([-p, p], "N'oublie pas x = 0."), TSet([0], "x² − " + p * p + " s'annule aussi.")] }); },
() => { const b = R.int(-3, 3), c = R.int(Math.ceil((b * b) / 4) + 1, 9);
return QN("Combien de valeurs interdites a " + M("\\frac{2}{" + poly([1, b, c]) + "}") + " ?", 0, M("\\Delta = " + (b * b - 4 * c)) + " < 0 : le dénominateur ne s'annule jamais.", { ctx: "delta", guide: [GS(M("\\Delta") + " ?", b * b - 4 * c, M(b * b - 4 * c) + "."), GS("Nombre de valeurs interdites ?", 0, "0.")], traps: [TR(2, "Δ < 0 : pas de zéro."), TR(1, "Calcule Δ.")] }); },
() => { const a = nz(-4, 4), b = nz(-4, 4); if (a === b || a === -b) return null;
return QSet("Quelles sont les valeurs interdites de " + M("\\frac{\\frac{1}{" + xm(a) + "}}{" + xm(b) + "}") + " ?", [a, b], "Deux dénominateurs : " + M(xm(a)) + " et " + M(xm(b)) + " ; " + M(a) + " et " + M(b) + ".", { ctx: "etagee", guide: [GSet("Valeurs interdites ?", [a, b], M(a) + " et " + M(b) + ".")], traps: [TSet([b], "Le dénominateur intérieur compte aussi.")] }); },
],
};


const EP = {
1: [
() => { const m = R.int(3, 8), b = R.int(1, 9);
return QN("Pour quelle valeur de " + M("m") + " l'équation " + M("(m - " + m + ")x = " + b) + " n'a-t-elle aucune solution ?", m, "Si " + M("m = " + m) + " : " + M("0 \\cdot x = " + b) + ", impossible.", { ctx: "aucune", guide: [GS("Le coefficient de x doit valoir… ?", 0, "0."), GS(M("m") + " ?", m, M(m) + ".")], traps: [TR(-m, "m − " + m + " = 0 donne m = " + m + "."), TR(b, "On regarde le coefficient de x.")] }); },
() => { const m = R.int(2, 6), x = R.int(2, 6);
return QN("Pour quelle valeur de " + M("m") + " le nombre " + M(x) + " est-il solution de " + M("mx + 3 = " + (m * x + 3)) + " ?", m, "On remplace " + M("x = " + x) + " : " + M(x + "m + 3 = " + (m * x + 3)) + ", donc " + M("m = " + m) + ".", { ctx: "solution", guide: [GS(M(x + "m") + " = ?", m * x, M(m * x) + "."), GS(M("m") + " ?", m, M(m) + ".")], traps: [TR(m * x, "Divise par " + x + "."), TR(x, "On cherche m, pas x.")] }); },
() => { const m = nz(-5, 5), k = R.int(2, 6);
return QN("Résous " + M("(m + 1)x = " + k + "(m + 1)") + " pour " + M("m = " + m) + (m === -1 ? " " : "") + ". Que vaut " + M("x") + " ?", k, M("m + 1 = " + (m + 1)) + " ≠ 0 : on divise, " + M("x = " + k) + ".", { ctx: "simple", guide: [GS(M("m + 1") + " ?", m + 1, M(m + 1) + "."), GS(M("x") + " ?", k, M(k) + ".")], traps: [TR(k * (m + 1), "Divise les deux membres par m + 1.")] }); },
],
2: [
() => { const k = R.int(2, 7);
return QN("Pour quelle valeur positive de " + M("m") + " l'équation " + M("x^2 + mx + " + k * k + " = 0") + " a-t-elle une seule solution ?", 2 * k, M("\\Delta = m^2 - " + 4 * k * k + " = 0 \\iff m = \\pm " + 2 * k) + ".", { ctx: "delta-nul", guide: [GS(M("m^2") + " ?", 4 * k * k, M(4 * k * k) + "."), GS(M("m") + " (positif) ?", 2 * k, M(2 * k) + ".")], traps: [TR(k, "Δ = m² − 4 · " + k * k + "."), TR(4 * k * k, "N'oublie pas la racine.")] }); },
() => { const a = R.int(2, 5), b = R.int(1, 8);
return QN("Pour quelle valeur de " + M("m") + " l'équation " + M(a + "x + m = " + a + "x + " + b) + " a-t-elle une infinité de solutions ?", b, "Les x s'annulent : " + M("m = " + b) + " donne une égalité toujours vraie.", { ctx: "infinite", guide: [GS(M("m") + " ?", b, M(b) + ".")], traps: [TR(0, "Il faut m = " + b + " pour que l'égalité soit vraie pour tout x."), TR(b / a, "Les x s'annulent : m = " + b + ".")] }); },
() => { const m = R.int(2, 6), x0 = R.int(1, 5), c = m * x0 * x0 - x0;
return QN("Le nombre " + M(x0) + " est solution de " + M("mx^2 - x = " + c) + ". Calcule " + M("m") + ".", m, M("m \\cdot " + x0 * x0 + " - " + x0 + " = " + c) + ", donc " + M("m = " + m) + ".", { ctx: "deg2", guide: [GS(M(x0 * x0 + "m") + " ?", m * x0 * x0, M(m * x0 * x0) + "."), GS(M("m") + " ?", m, M(m) + ".")], traps: [TR((c + x0) / x0, "x² = " + x0 * x0 + ".")] }); },
],
3: [
() => { const k = R.int(1, 6);
return QN("Pour quelle valeur de " + M("m") + " l'équation " + M("(m^2 - " + k * k + ")x = m - " + k) + " a-t-elle une infinité de solutions ?", k, "Il faut " + M("m^2 - " + k * k + " = 0") + " et " + M("m - " + k + " = 0") + " : " + M("m = " + k) + ". (Pour " + M("m = -" + k) + " : " + M("0 = " + -2 * k) + ", aucune solution.)", { ctx: "infinite2", guide: [GS("Valeur positive de m annulant " + M("m^2 - " + k * k) + " ?", k, M(k) + "."), GS(M("m") + " ?", k, M(k) + " (m = −" + k + " donne une impossibilité).")], traps: [TR(-k, "Pour m = −" + k + " : 0 = " + -2 * k + ", aucune solution.")] }); },
() => { const k = R.int(2, 6), d = pk([1, 4, 9]);
return QN("Pour quelle valeur de " + M("m") + " les solutions de " + M("x^2 - " + 2 * k + "x + m = 0") + " sont-elles distantes de " + M(2 * Math.sqrt(d)) + " ?", k * k - d, "Solutions " + M(k + " \\pm \\sqrt{" + k * k + " - m}") + " ; écart " + M("2\\sqrt{" + k * k + " - m} = " + 2 * Math.sqrt(d)) + ", donc " + M(k * k + " - m = " + d) + ", " + M("m = " + (k * k - d)) + ".", { ctx: "ecart", guide: [GS(M(k * k + " - m") + " ?", d, M(d) + "."), GS(M("m") + " ?", k * k - d, M(k * k - d) + ".")], traps: [TR(k * k + d, k * k + " − m = " + d + "."), TR(k * k, "Δ = 0 donnerait une seule solution.")] }); },
() => { const k = R.int(2, 8);
return QN("Pour quelles valeurs de " + M("m") + " l'équation " + M("x^2 + " + k * k + " = m") + " a-t-elle deux solutions ? Donne la plus petite valeur entière de " + M("m") + " qui convient.", k * k + 1, M("x^2 = m - " + k * k) + " : deux solutions si " + M("m > " + k * k) + " ; plus petit entier " + M(k * k + 1) + ".", { ctx: "seuil", guide: [GS("Seuil (une seule solution) ?", k * k, M(k * k) + "."), GS("Plus petit entier ?", k * k + 1, M(k * k + 1) + ".")], traps: [TR(k * k, "m = " + k * k + " donne une seule solution (x = 0)."), TR(k, "x² = m − " + k * k + ".")] }); },
],
};

const PROBS = {
vabs: [() => P("Sur la droite des nombres, A = −3 et B = 5.", [["a) Distance AB", 8], ["b) Abscisse du milieu", 1], ["c) Nombre d'entiers x avec |x − 1| ≤ 4", 9]], ["|5 − (−3)|.", "De −3 à 5."], "a) 8 ; b) 1 ; c) de −3 à 5 : 9.")],
ratden: [() => P("A = 6/√3 et B = 1/(2 − √3).", [["a) A² ", 12], ["b) Dénominateur de B après conjugué", 1], ["c) B − √3", 2]], ["A = 2√3.", "(2 − √3)(2 + √3) = 1."], "a) 12 ; b) 1 ; c) B = 2 + √3, donc 2.")],
fracrat: [() => P("F(x) = (x² − 9)/(x² + 3x).", [["a) Nombre de valeurs interdites", 2], ["b) F(1) (fraction)", -2], ["c) F(3)", 0]], ["x(x + 3).", "F(x) = (x − 3)/x pour x ≠ −3."], "a) 0 et −3 ; b) −2 ; c) 0.")],
valint: [() => P("f(x) = 1/(x² − 4x).", [["a) Plus petite valeur interdite", 0], ["b) Plus grande", 4], ["c) f(2) (fraction)", -1 / 4]], ["x(x − 4).", "4 − 8 = −4."], "a) 0 ; b) 4 ; c) " + M("-\\frac{1}{4}") + ".")],
eqparam: [() => P("Équation x² − 6x + m = 0.", [["a) m pour une seule solution", 9], ["b) Solution alors", 3], ["c) Plus grand entier m avec deux solutions", 8]], ["Δ = 36 − 4m.", "Δ > 0 ⇔ m < 9."], "a) 9 ; b) 3 ; c) 8.")],
};

const ALL = { vabs: VA, ratden: RD, fracrat: FR, valint: VI, eqparam: EP };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
vabs: "|a| est la distance de a à zéro ; |a − b| est la distance entre a et b. |X| = d donne deux cas : X = d ou X = −d.",
ratden: "Multiplie haut et bas par √m ; avec a ± √m, multiplie par le conjugué : (a + √m)(a − √m) = a² − m.",
fracrat: "Factorise numérateur et dénominateur (mise en évidence, identités, trinôme), puis simplifie les facteurs communs (jamais terme à terme).",
valint: "Valeurs interdites : celles qui annulent un dénominateur. Factorise le dénominateur ; n'oublie aucun facteur.",
eqparam: "Coefficient de x nul : aucune ou une infinité de solutions. Au 2e degré : Δ = 0 (une), Δ > 0 (deux), Δ < 0 (aucune).",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
vabs: ["Calculer, distance", "Équations, compter des entiers", "Équations à deux cas, aucune solution"],
ratden: ["Dénominateur √m", "Conjugué, sommes", "Sommes de conjugués, simplifications"],
fracrat: ["Simplifier (trinôme, différence de carrés)", "Facteur commun, opposé", "Une seule fraction, produits, quotients"],
valint: ["Une ou deux valeurs", "Trinôme, sommes, mise en évidence", "Degré 3, Δ < 0, fraction étagée"],
eqparam: ["Aucune solution, paramètre par une solution", "Δ = 0, infinité, degré 2", "Infinité, écart des solutions, seuil"],
});





[["fracconv", 1.5, "CN"], ["sci", 1.6, "CN"], ["prio", 3, "CN"], ["scicalc", 7.5, "CN"], ["racprop", 8.5, "CN"], ["monomes", 10.5, "CA"]].forEach(([id, rk, ch]) => {
const n = NOTIONS.find((x) => x.id === id);
if (!n || n.MP !== undefined) return;
n.MP = [12, "S1"];
if (typeof ORDRE !== "undefined" && ORDRE.MP && ORDRE.MP[id] === undefined) ORDRE.MP[id] = rk;
if (typeof ORDRE_THEME !== "undefined" && ORDRE_THEME.MP && !ORDRE_THEME.MP[id]) ORDRE_THEME.MP[id] = ch;
});
})();




(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const nz2 = (a, b) => { let v; do v = R.int(a, b); while (Math.abs(v) < 2); return v; };
const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(t.v) && seen.add(t.v)); };
const Qv = (q, value, sol, o = {}) => { const x = { q, spec: { kind: "value", value }, sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx }; if (o.fig) x.fig = o.fig; return x; };
const TR = TRAP;
const P = (q, parts, hints, sol) => ({ q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const pt = (n, x, y) => M(n + "(" + x + " \\,;\\, " + y + ")");
const pr = (v) => (v < 0 ? "(" + v + ")" : String(v));
const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? (b < 0 ? " - " + -b : " + " + b) : "");
const table = (xs, ys) => M("\\begin{array}{c|" + xs.map(() => "c").join("|") + "} x & " + xs.join(" & ") + " \\\\ \\hline f(x) & " + ys.join(" & ") + " \\end{array}");


const REP = {
1: [
() => { const x = nz2(-5, 5), y = nz2(-4, 4), ask = R.int(0, 1);
return Qv("Lis sur le graphique " + (ask ? "l'ordonnée" : "l'abscisse") + " du point " + M("A") + ".", ask ? y : x, M("A") + " a pour coordonnées " + pt("A", x, y) + " : " + (ask ? "ordonnée (lue sur l'axe vertical) " + y : "abscisse (lue sur l'axe horizontal) " + x) + ".",
{ ctx: ask ? "ordonnee" : "abscisse", fig: FIG.plot([], [[x, y, "A"]], { numbers: true }), guide: [GS((ask ? "L'ordonnée se lit sur l'axe vertical" : "L'abscisse se lit sur l'axe horizontal") + " : descends ou va horizontalement jusqu'à l'axe. Valeur ?", ask ? y : x, M(ask ? y : x) + ".")],
traps: [TR(ask ? x : y, ask ? "Ça, c'est l'abscisse (axe horizontal). L'ordonnée se lit sur l'axe vertical." : "Ça, c'est l'ordonnée. L'abscisse se lit sur l'axe horizontal (on la donne en premier)."), TR(ask ? -y : -x, "Attention au signe : le point est " + (ask ? (y < 0 ? "sous" : "au-dessus de") + " l'axe horizontal." : (x < 0 ? "à gauche" : "à droite") + " de l'axe vertical."))] }); },
() => { const x = nz2(-7, 7), y = nz2(-7, 7), axe = R.int(0, 1);
return Qv("À quelle distance le point " + pt("P", x, y) + " est-il de l'axe " + (axe ? "des ordonnées (vertical)" : "des abscisses (horizontal)") + " ?", Math.abs(axe ? x : y), "La distance à l'axe " + (axe ? "vertical est la valeur absolue de l'abscisse" : "horizontal est la valeur absolue de l'ordonnée") + " : " + Math.abs(axe ? x : y) + ".",
{ ctx: axe ? "dist-y" : "dist-x", guide: [GS("Quelle coordonnée mesure l'écart à l'axe " + (axe ? "vertical : l'abscisse" : "horizontal : l'ordonnée") + ". Sa valeur ?", axe ? x : y, M(axe ? x : y) + "."), GS("Une distance est positive : ?", Math.abs(axe ? x : y), M(Math.abs(axe ? x : y)) + ".")],
traps: [TR(Math.abs(axe ? y : x), "On s'éloigne de l'axe " + (axe ? "vertical en se déplaçant horizontalement : c'est l'abscisse qui compte." : "horizontal en se déplaçant verticalement : c'est l'ordonnée qui compte.")), TR(axe ? x : y, "Une distance est toujours positive.")] }); },
() => { const x = nz2(-6, 6), y = nz2(-6, 6), s = pk(["o", "x", "y"]), img = s === "o" ? [-x, -y] : s === "x" ? [x, -y] : [-x, y], ask = R.int(0, 1);
return Qv("Quel est " + (ask ? "l'ordonnée" : "l'abscisse") + " du symétrique de " + pt("A", x, y) + (s === "o" ? " par rapport à l'origine" : s === "x" ? " par rapport à l'axe des abscisses" : " par rapport à l'axe des ordonnées") + " ?", img[ask],
"Symétrique " + (s === "o" ? "par rapport à l'origine : les deux coordonnées changent de signe" : s === "x" ? "par rapport à l'axe horizontal : seule l'ordonnée change de signe" : "par rapport à l'axe vertical : seule l'abscisse change de signe") + " : " + pt("A'", img[0], img[1]) + ".",
{ ctx: "sym-" + s, guide: [GS("Abscisse du symétrique ?", img[0], M(img[0]) + "."), GS("Ordonnée du symétrique ?", img[1], M(img[1]) + ". On demande " + (ask ? "l'ordonnée" : "l'abscisse") + " : " + M(img[ask]) + "."), GS("Réponse ?", img[ask], M(img[ask]) + ".")],
traps: [TR(ask ? y : x, "Pour cette symétrie, " + (ask ? "l'ordonnée" : "l'abscisse") + " change " + (img[ask] === (ask ? y : x) ? "pas" : "de signe") + "."), TR(-img[ask], "Revois quelle coordonnée change de signe.")] }); },
],
2: [
() => { const x1 = R.int(-5, -1), y1 = R.int(-4, -1), w = R.int(3, 6), h = R.int(2, 5), s = R.int(1, 3), D = [x1 + s, y1 + h];
return Qv("Trois sommets d'un parallélogramme " + M("ABCD") + " sont " + pt("A", x1, y1) + ", " + pt("B", x1 + w, y1) + " et " + pt("C", x1 + w + s, y1 + h) + ". Quelle est l'abscisse du sommet " + M("D") + " ?", D[0],
"Pour aller de " + M("B") + " à " + M("C") + ", on avance de " + M(s) + " et on monte de " + M(h) + " ; de même de " + M("A") + " à " + M("D") + " : " + pt("D", D[0], D[1]) + ".",
{ ctx: "parallelogramme", fig: FIG.plot([], [[x1, y1, "A"], [x1 + w, y1, "B"], [x1 + w + s, y1 + h, "C"]], { numbers: true }), guide: [GS("De " + M("B") + " à " + M("C") + ", de combien avance-t-on horizontalement ?", s, M(s) + "."), GS("On fait le même déplacement depuis " + M("A") + " : abscisse de " + M("D") + " ?", D[0], M(x1 + " + " + s + " = " + D[0]) + ".")],
traps: [TR(x1, "C'est l'abscisse de A ; dans un parallélogramme, D est décalé comme C l'est par rapport à B."), TR(x1 + w + s - w - s - s, "Le déplacement de B à C se reporte de A à D (même sens).")] }); },
() => { let a, b, c, d; do { a = R.int(-6, 6); b = R.int(-6, 6); c = R.int(-6, 6); d = R.int(-6, 6); } while ((a + c) % 2 || (b + d) % 2 || (a === c && b === d) || Math.abs((a + c) / 2) < 2 || Math.abs((b + d) / 2) < 2); const ask = R.int(0, 1), m = [(a + c) / 2, (b + d) / 2];
return Qv("Quelle est " + (ask ? "l'ordonnée" : "l'abscisse") + " du milieu " + M("M") + " du segment " + M("[AB]") + ", avec " + pt("A", a, b) + " et " + pt("B", c, d) + " ?", m[ask], "On fait la moyenne des coordonnées : " + pt("M", m[0], m[1]) + ".",
{ ctx: "milieu", guide: [GS("Somme des " + (ask ? "ordonnées" : "abscisses") + " ?", ask ? b + d : a + c, M(ask ? b + d : a + c) + "."), GS("Divisée par 2 ?", m[ask], M(m[ask]) + ".")], traps: [TR(ask ? b + d : a + c, "Il faut diviser la somme par 2."), TR(ask ? (d - b) / 2 : (c - a) / 2, "Le milieu, c'est la moyenne (somme ÷ 2), pas la demi-différence.")] }); },
() => { const y = nz(-5, 5), x1 = R.int(-6, -1), x2 = x1 + R.int(2, 9);
return Qv("Quelle est la longueur du segment d'extrémités " + pt("A", x1, y) + " et " + pt("B", x2, y) + " (unité : 1 carreau) ?", x2 - x1, "Même ordonnée : segment horizontal, longueur " + M(x2 + " - " + pr(x1) + " = " + (x2 - x1)) + ".",
{ ctx: "longueur", guide: [GS("Les deux points ont la même ordonnée : on soustrait les abscisses. " + M(x2 + " - " + pr(x1)) + " = ?", x2 - x1, M(x2 - x1) + ".")].concat([GS("Longueur ?", x2 - x1, M(x2 - x1) + ".")]), traps: [TR(x2 + x1, "On soustrait les abscisses (attention au signe de " + x1 + ")."), TR(Math.abs(x2) - Math.abs(x1), "Soustraire " + pr(x1) + ", c'est ajouter " + -x1 + ".")] }); },
],
3: [
() => { const x1 = R.int(-5, 0), y1 = R.int(-5, 0), w = R.int(3, 8), h = R.int(2, 6);
return Qv("Calcule l'aire du rectangle de sommets " + pt("A", x1, y1) + ", " + pt("B", x1 + w, y1) + ", " + pt("C", x1 + w, y1 + h) + ", " + pt("D", x1, y1 + h) + " (en carreaux).", w * h, "Largeur " + M((x1 + w) + " - " + pr(x1) + " = " + w) + ", hauteur " + M((y1 + h) + " - " + pr(y1) + " = " + h) + ", aire " + M(w * h) + ".",
{ ctx: "aire", guide: [GS("Largeur " + M("AB") + " ?", w, M(w) + "."), GS("Hauteur " + M("BC") + " ?", h, M(h) + "."), GS("Aire ?", w * h, M(w * h) + ".")], traps: [TR(2 * (w + h), "Ça, c'est le périmètre."), TR((x1 + w) * (y1 + h), "Calcule les longueurs des côtés (différences des coordonnées), pas le produit des coordonnées de C.")] }); },
() => { const a = nz(-3, 3), b = R.int(-4, 4), x = nz(-4, 4), y = a * x + b;
return Qv("Le point " + pt("P", x, "y") + " est sur la droite d'équation " + M("y = " + lin(a, b)) + ". Que vaut " + M("y") + " ?", y, M("y = " + pr(a) + " \\cdot " + pr(x) + (b < 0 ? " - " + -b : " + " + b) + " = " + y) + ".",
{ ctx: "sur-droite", guide: [GS(M(pr(a) + " \\cdot " + pr(x)) + " = ?", a * x, M(a * x) + "."), GS(M("y") + " = ?", y, M(y) + ".")], traps: [TR(a + x + b, "On multiplie a par x."), TR(a * x - b, "Attention au signe de " + b + ".")] }); },
() => { const x1 = R.int(-4, 1), y1 = R.int(-3, 2), x2 = x1 + R.int(2, 6), y3 = y1 + R.int(2, 6), xc = R.int(x1, x2);
return Qv("Calcule l'aire du triangle de sommets " + pt("A", x1, y1) + ", " + pt("B", x2, y1) + " et " + pt("C", xc, y3) + " (en carreaux).", ((x2 - x1) * (y3 - y1)) / 2, "Base " + M("AB = " + (x2 - x1)) + " (horizontale), hauteur " + M((y3 - y1)) + " (écart vertical de C) : aire " + M("\\frac{" + (x2 - x1) + " \\cdot " + (y3 - y1) + "}{2} = " + String(((x2 - x1) * (y3 - y1)) / 2).replace(".", "{,}")) + ".",
{ ctx: "triangle", guide: [GS("Base " + M("AB") + " ?", x2 - x1, M(x2 - x1) + "."), GS("Hauteur (écart vertical entre C et [AB]) ?", y3 - y1, M(y3 - y1) + "."), GS("Aire ?", ((x2 - x1) * (y3 - y1)) / 2, M(String(((x2 - x1) * (y3 - y1)) / 2).replace(".", "{,}")) + ".")], traps: [TR((x2 - x1) * (y3 - y1), "Aire d'un triangle : base × hauteur ÷ 2.")] }); },
],
};


const TAB = {
1: [
() => { const a = nz(-4, 5), b = nz(-8, 8), x = nz(-5, 5), v = a * x + b;
return Qv("Soit " + M("f(x) = " + lin(a, b)) + ". Calcule " + M("f(" + x + ")") + " pour compléter le tableau de valeurs.", v, M("f(" + x + ") = " + pr(a) + " \\cdot " + pr(x) + (b < 0 ? " - " + -b : " + " + b) + " = " + v) + ".",
{ ctx: "affine", guide: [GS(M(pr(a) + " \\cdot " + pr(x)) + " = ?", a * x, M(a * x) + "."), GS(M("f(" + x + ")") + " = ?", v, M(v) + ".")], traps: [TR(a + x + b, "On remplace x par " + x + " et on multiplie."), TR(-a * x + b, "Attention aux signes du produit.")] }); },
() => { const c = R.int(1, 9), x = -R.int(2, 6), v = x * x - c;
return Qv("Soit " + M("f(x) = x^2 - " + c) + ". Calcule " + M("f(" + x + ")") + ".", v, M("f(" + x + ") = (" + x + ")^2 - " + c + " = " + x * x + " - " + c + " = " + v) + ".",
{ ctx: "carre", guide: [GS(M("(" + x + ")^2") + " = ? (un carré est positif)", x * x, M(x * x) + "."), GS(M("f(" + x + ")") + " = ?", v, M(v) + ".")], traps: [TR(-x * x - c, "(" + x + ")² est positif : " + x * x + "."), TR(2 * x - c, "x² n'est pas 2x.")] }); },
() => { const a = nz(-3, 4), b = R.int(-5, 5), xs = [-2, -1, 0, 1, 2], k = R.int(0, 4), ys = xs.map((x, i) => (i === k ? "?" : a * x + b));
return Qv("Ce tableau est celui d'une fonction affine. Complète la case « ? ». " + table(xs, ys), a * xs[k] + b, "Les valeurs augmentent de " + M(a) + " à chaque pas : la case vaut " + M(a * xs[k] + b) + ".",
{ ctx: "tableau", guide: [GS("De combien augmente " + M("f(x)") + " quand " + M("x") + " augmente de 1 ? (lis deux cases voisines connues)", a, M(a) + "."), GS("Valeur de la case « ? » ?", a * xs[k] + b, M(a * xs[k] + b) + ".")], traps: [TR(a * xs[k] + b + a, "Compte bien les pas entre la case connue et la case cherchée."), TR(a * xs[k] + b - a, "Compte bien les pas entre la case connue et la case cherchée.")] }); },
],
2: [
() => { const a = nz2(-4, 5), b = nz(-8, 8), x = nz2(-6, 7), v = a * x + b;
return Qv("Soit " + M("f(x) = " + lin(a, b)) + ". Quel nombre a pour image " + M(v) + " ? (on cherche sa préimage)" , x, M(lin(a, b) + " = " + v) + ", " + M(a + "x = " + (v - b)) + ", " + M("x = " + x) + ".",
{ ctx: "antecedent", guide: [GS("Résous " + M(lin(a, b) + " = " + v) + " : " + M(a + "x") + " = ?", v - b, M(a + "x = " + (v - b)) + "."), GS(M("x") + " = ?", x, M("x = " + x) + ".")], traps: [TR(a * v + b, "On cherche le x dont l'image vaut " + v + " (antécédent), pas l'image de " + v + "."), TR((v + b) / a, "Pour isoler ax, on soustrait " + b + ".")] }); },
() => { const a = pk([2, 3, -2]), b = pk([-3, -1, 1, 4]), x = nz(-3, 3), v = a * x * x + b * x;
return Qv("Soit " + M("f(x) = " + a + "x^2" + (b < 0 ? " - " + (b === -1 ? "" : -b) : " + " + (b === 1 ? "" : b)) + "x") + ". Calcule " + M("f(" + x + ")") + ".", v, M("f(" + x + ") = " + a + " \\cdot " + pr(x) + "^2 " + (b < 0 ? "-" : "+") + " " + Math.abs(b) + " \\cdot " + pr(x) + " = " + a * x * x + (b * x < 0 ? " - " + -b * x : " + " + b * x) + " = " + v) + ".",
{ ctx: "second-degre", guide: [GS(M(a + " \\cdot " + pr(x) + "^2") + " = ?", a * x * x, M(a * x * x) + "."), GS(M(b + " \\cdot " + pr(x)) + " = ?", b * x, M(b * x) + "."), GS(M("f(" + x + ")") + " = ?", v, M(v) + ".")], traps: [TR((a * x) ** 2 + b * x, "Le carré porte sur x seulement : a · x², pas (a · x)²."), TR(-a * x * x + b * x, "x² est positif.")] }); },
() => { const pc = pk([5, 6, 8]), p = pk([2, 3, 2.5]), xs = [0, 5, 10, 20], k = R.int(1, 3), ys = xs.map((x, i) => (i === k ? "?" : String(+(pc + p * x).toFixed(2)).replace(".", "{,}")));
return Qv("Une location coûte " + pc + " CHF plus " + String(p).replace(".", ",") + " CHF par heure. Complète le tableau (heures → prix en CHF). " + M("\\begin{array}{c|c|c|c|c} \\text{h} & " + xs.join(" & ") + " \\\\ \\hline \\text{CHF} & " + ys.join(" & ") + " \\end{array}"), pc + p * xs[k],
M(pc + " + " + String(p).replace(".", "{,}") + " \\cdot " + xs[k] + " = " + String(pc + p * xs[k]).replace(".", "{,}")) + " CHF.",
{ ctx: "location", guide: [GS("Partie variable pour " + xs[k] + " h ?", p * xs[k], M(String(p * xs[k]).replace(".", "{,}")) + " CHF."), GS("Prix total ?", pc + p * xs[k], M(String(pc + p * xs[k]).replace(".", "{,}")) + " CHF.")], traps: [TR(p * xs[k], "N'oublie pas les " + pc + " CHF de base."), TR((pc + p) * xs[k], "La partie fixe ne se paie qu'une fois.")] }); },
],
3: [
() => { const a = R.pick([-4, -3, -2, 2, 3, 4]), b = R.int(-6, 6), xs = [-2, 1, 3, 6], ys = xs.map((x) => a * x + b);
return Qv("Ce tableau est celui d'une fonction affine " + M("f(x) = ax + b") + ". " + table(xs, ys) + " Que vaut la pente " + M("a") + " ?", a, "Entre " + M("x = 1") + " et " + M("x = 3") + " : " + M("a = \\frac{" + ys[2] + " - " + pr(ys[1]) + "}{3 - 1} = " + a) + ".",
{ ctx: "pente", guide: [GS("Écart des images entre " + M("x = 1") + " et " + M("x = 3") + " ?", ys[2] - ys[1], M(ys[2] - ys[1]) + "."), GS("Divisé par l'écart des " + M("x") + " (2) : " + M("a") + " = ?", a, M(a) + ".")], traps: [TR(ys[2] - ys[1], "Divise par l'écart des x (ici 2) : les colonnes ne sont pas espacées de 1."), TR(ys[1], "C'est une image, pas la pente.")] }); },
() => { const a = nz(-4, 4), b = nz(-6, 6), xs = [-2, 1, 3], ys = xs.map((x) => a * x + b);
return Qv("Ce tableau est celui d'une fonction affine " + M("f(x) = ax + b") + ". " + table(xs, ys) + " Que vaut " + M("b = f(0)") + " ?", b, "Pente " + M("\\frac{" + ys[2] + " - " + pr(ys[1]) + "}{2} = " + a) + " ; " + M("b = f(1) - a = " + ys[1] + " - " + pr(a) + " = " + b) + ".",
{ ctx: "ordonnee", guide: [GS("Pente " + M("a") + " ?", a, M(a) + "."), GS(M("f(0) = f(1) - a") + " = ?", b, M(b) + ".")], traps: [TR(ys[1] + a, "De x = 1 à x = 0, on recule d'un pas : on retire a."), TR(ys[0], "C'est f(−2), pas f(0).")] }); },
() => { const r = R.int(1, 4), s = R.int(1, 4), x = -R.int(1, 5), v = (x - r) * (x + s);
return Qv("Soit " + M("f(x) = (x - " + r + ")(x + " + s + ")") + ". Calcule " + M("f(" + x + ")") + ".", v, M("f(" + x + ") = (" + x + " - " + r + ")(" + x + " + " + s + ") = " + pr(x - r) + " \\cdot " + pr(x + s) + " = " + v) + ".",
{ ctx: "produit", guide: [GS("Premier facteur " + M(x + " - " + r) + " ?", x - r, M(x - r) + "."), GS("Deuxième facteur " + M(x + " + " + s) + " ?", x + s, M(x + s) + "."), GS("Produit ?", v, M(v) + ".")], traps: [TR(-v, "Attention au signe du produit (règle des signes)."), TR((x - r) + (x + s), "C'est un produit, pas une somme.")] }); },
],
};

const PROBS = {

repere: [
() => { const w = R.int(3, 7), h = R.int(2, 5), s = nz(-2, 3), A = [R.int(-3, 2), R.int(-2, 2)], B = [A[0] + w, A[1]], C = [B[0] + s, B[1] + h], D = [A[0] + s, A[1] + h];
const [cx, txt, extra] = pk([["geometrie", "Dans un repère, un parallélogramme ABCD a pour sommets ", null], ["parcelle", "Sur un plan quadrillé (1 carreau = 10 m), une parcelle a la forme d'un parallélogramme ABCD de sommets ", ["d) Aire réelle de la parcelle (m²)", w * h * 100, "1 carreau = 10 m · 10 m = 100 m²"]],
["jeu", "Dans un jeu vidéo, une plateforme a la forme d'un parallélogramme ABCD ; sur la grille de l'écran (1 carreau = 8 pixels), ses sommets sont ", ["d) Aire de la plateforme (en pixels²)", w * h * 64, "1 carreau = 8 · 8 = 64 pixels²"]]]);
const parts = [["a) Abscisse de D", D[0]], ["b) Ordonnée de D", D[1]], ["c) Aire (en carreaux)", w * h]].concat(extra ? [[extra[0], extra[1]]] : []);
return Object.assign(P(txt + pt("A", A[0], A[1]) + ", " + pt("B", B[0], B[1]) + " et " + pt("C", C[0], C[1]) + ".", parts,
["Le déplacement de B à C se reporte de A à D : D = A + (C − B).", "Aire d'un parallélogramme = base × hauteur ; ici la base [AB] est horizontale."],
"De B à C : " + M((s < 0 ? s : "+" + s) + "") + " en x et " + M("+" + h) + " en y, donc " + pt("D", D[0], D[1]) + " : a) " + M(D[0]) + " ; b) " + M(D[1]) + " ; c) base " + M(w) + ", hauteur " + M(h) + " : " + M(w + " \\cdot " + h + " = " + w * h) + " carreaux" + (extra ? " ; d) " + extra[2] + ", donc " + M(w * h + " \\cdot " + extra[1] / (w * h) + " = " + extra[1]) : "") + "."), { ctx: cx }); },
() => { let A, Mi; do { A = [R.int(-5, 5), R.int(-5, 5)]; Mi = [R.int(-3, 4), R.int(-3, 4)]; } while (A[0] === Mi[0] || A[1] === Mi[1]);
const B = [2 * Mi[0] - A[0], 2 * Mi[1] - A[1]], [cx, txt] = pk([["milieu", "Dans un repère, le point " + pt("M", Mi[0], Mi[1]) + " est le milieu du segment [AB], avec " + pt("A", A[0], A[1]) + "."],
["rendez-vous", "Sur un plan quadrillé (1 carreau = 100 m), Léa habite en " + pt("A", A[0], A[1]) + ". Elle donne rendez-vous à Noé exactement à mi-chemin de leurs maisons, au point " + pt("M", Mi[0], Mi[1]) + ". Noé habite en B."],
["passerelle", "Sur le plan d'un parc (repère en dizaines de mètres), une passerelle droite part de " + pt("A", A[0], A[1]) + " ; son pilier central est en son milieu " + pt("M", Mi[0], Mi[1]) + ". L'autre extrémité est B."]]);
return Object.assign(P(txt, [["a) Abscisse de B", B[0]], ["b) Ordonnée de B", B[1]]],
["Le milieu est la moyenne des coordonnées : (" + A[0] + " + x_B) ÷ 2 = " + Mi[0] + ".", "Ou : de A à M, on se déplace de " + (Mi[0] - A[0]) + " en x et " + (Mi[1] - A[1]) + " en y ; on refait le même déplacement de M à B."],
M("x_B = 2 \\cdot " + pr(Mi[0]) + " - " + pr(A[0]) + " = " + B[0]) + " et " + M("y_B = 2 \\cdot " + pr(Mi[1]) + " - " + pr(A[1]) + " = " + B[1]) + " : " + pt("B", B[0], B[1]) + "."), { ctx: cx }); },
],
tabval: [
() => P("Une bougie de 20 cm diminue de 1,5 cm par heure. On note h(t) sa hauteur après t heures.", [["a) h(2)", 17], ["b) h(6)", 11], ["c) Après combien d'heures mesure-t-elle 8 cm ?", 8]], ["h(t) = 20 − 1,5 t.", "c) Résous 20 − 1,5 t = 8."], "a) 17 ; b) 11 ; c) 8 h."),
() => P("Soit f(x) = x² − 4x.", [["a) f(−1)", 5], ["b) f(2)", -4], ["c) f(5)", 5], ["d) Un autre nombre que 5 qui a pour image 5", -1]], ["Remplace x et calcule.", "d) Regarde a)."], "a) 5 ; b) −4 ; c) 5 ; d) −1."),
],
};


TAB[2].push(() => { const a = R.pick([2, 3, -2, -3, 4]), x1 = R.int(-3, 1), dx = R.int(1, 3), y1 = R.int(-4, 4), x2 = x1 + dx, y2 = y1 + a * dx, w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
return Qv("Une droite passe par " + M("A(" + x1 + " ; " + y1 + ")") + " et " + M("B(" + x2 + " ; " + y2 + ")") + ". " + w + " calcule sa pente : « " + M("\\frac{" + x2 + " - " + par(x1) + "}{" + y2 + " - " + par(y1) + "} = " + frac(dx, a * dx)) + " ». Trouve l'erreur, puis donne la bonne pente.", a,
"Erreur : la pente, c'est la variation <b>verticale</b> divisée par la variation <b>horizontale</b> : " + M("\\frac{" + y2 + " - " + par(y1) + "}{" + x2 + " - " + par(x1) + "} = \\frac{" + a * dx + "}{" + dx + "} = " + a) + ".",
{ ctx: "erreur", guide: [GS("Variation verticale " + M("y_B - y_A") + " ?", a * dx, M(a * dx) + "."), GS("Variation horizontale " + M("x_B - x_A") + " ?", dx, M(dx) + "."), GS("Pente = vertical : horizontal ?", a, M(a) + ".")],
traps: [TRAP(1 / a, "C'est le calcul de " + w + " : le quotient est à l'envers.")] }); });



const PAIRQ = " Réponds « x ; y ».";
const Qp = (q, vals, sol, o = {}) => { const same = (V) => V.length === vals.length && V.every((v, i) => Math.abs(v - vals[i]) < 1e-9), seen = new Set();
const traps = (o.traps || []).filter((t) => t && t.spec && t.spec.values.every(isFinite) && !same(t.spec.values) && !seen.has(t.spec.values.join(";")) && seen.add(t.spec.values.join(";")));
const x = { q, spec: { kind: "pair", values: vals }, sol, guide: o.guide, traps, ctx: o.ctx, canon: vals.join(" ; ") }; if (o.fig) x.fig = o.fig; return x; };
const GPr = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
const TPr = (vals, m) => ({ spec: { kind: "pair", values: vals }, m });
const dT = (v) => String(v).replace(".", "{,}");
const NOMS = ["A", "B", "C", "D", "E", "M", "P", "R"];

const lattice = (n, lo, hi, noAxis = true) => { const L = []; let g = 0; while (L.length < n && g++ < 500) { const x = R.int(lo, hi), y = R.int(lo, hi); if (noAxis && (!x || !y)) continue; if (L.some((p) => (p[0] === x && p[1] === y) || (p[0] === y && p[1] === x))) continue; L.push([x, y]); } return L; };
const repFig = (pts, o = {}) => FIG.plot([], pts, Object.assign({ numbers: true, xr: [-5, 5], yr: [-5, 5] }, o));
REP[1].push(
() => { const P3 = lattice(3, -5, 5), k = R.int(0, 2), nm = pk([["A", "B", "C"], ["D", "E", "F"], ["P", "Q", "R"]]), [x, y] = P3[k]; if (Math.abs(x) === Math.abs(y) || Math.abs(x) < 2 && Math.abs(y) < 2) return null;
return Qp("Lis sur le graphique les coordonnées du point " + M(nm[k]) + "." + PAIRQ, [x, y], M(nm[k]) + " est " + (x < 0 ? "à gauche" : "à droite") + " de l'axe vertical (abscisse " + M(x) + ") et " + (y < 0 ? "sous" : "au-dessus de") + " l'axe horizontal (ordonnée " + M(y) + ") : " + pt(nm[k], x, y) + ".",
{ ctx: "lire-coord", fig: repFig(P3.map((p, i) => [p[0], p[1], nm[i]])), guide: [GS("Abscisse de " + M(nm[k]) + " : descends (ou monte) jusqu'à l'axe horizontal. Valeur ?", x, M(x) + "."), GS("Ordonnée : va horizontalement jusqu'à l'axe vertical. Valeur ?", y, M(y) + "."), GPr("Coordonnées « x ; y » ?", [x, y], pt(nm[k], x, y) + ".")],
traps: [TPr([y, x], "Un point s'écrit (abscisse ; ordonnée) : l'axe horizontal d'abord."), TPr([x, -y], "Le point est " + (y < 0 ? "sous" : "au-dessus de") + " l'axe horizontal : vérifie le signe de l'ordonnée."), TPr([-x, y], "Le point est " + (x < 0 ? "à gauche" : "à droite") + " de l'axe vertical : vérifie le signe de l'abscisse.")] }); },
() => { const k = nz2(-5, 5), y = nz2(-5, 5); if (Math.abs(y) === Math.abs(k)) return null; let yd; do yd = nz2(-5, 5); while (Math.abs(yd) === Math.abs(k) || yd === y);
const extra = lattice(1, -5, 5).filter((p) => p[0] !== k && p[1] !== k && p[0] !== yd), pts = [[k, y], [yd, k]].concat(extra).sort(() => R.rand() - 0.5).map((p, i) => [p[0], p[1], NOMS[i]]);
const T = pts.find((p) => p[0] === k && p[1] === y);
return Qv("Sur le graphique, un seul point a pour abscisse " + M(k) + ". Quelle est son ordonnée ?", y, "Le point d'abscisse " + M(k) + " est " + pt(T[2], k, y) + " : son ordonnée est " + M(y) + ".",
{ ctx: "abscisse-donnee", fig: repFig(pts), guide: [GS("L'abscisse se lit sur l'axe horizontal : repère " + M(k) + " sur cet axe et monte (ou descends) jusqu'au point. Puis lis la hauteur du point sur l'axe vertical : ?", y, M(y) + " (point " + M(T[2]) + ").")],
traps: [TR(yd, "Tu as pris le point dont l'ORDONNÉE vaut " + k + ". On cherche celui dont l'abscisse (axe horizontal) vaut " + k + "."), TR(-y, "Attention au signe : le point est " + (y < 0 ? "sous" : "au-dessus de") + " l'axe horizontal."), TR(k, "On donne l'abscisse " + k + " ; on demande l'ordonnée du point.")] }); },
);
REP[2].push(
() => { const hor = R.rand() < 0.5, c = nz2(-4, 4), a = -R.int(1, 5), b = R.int(1, 5), A = hor ? [a, c] : [c, a], B = hor ? [b, c] : [c, b];
return Qv("Lis les coordonnées de " + M("A") + " et de " + M("B") + " sur le graphique, puis calcule la longueur " + M("AB") + " (unité : 1 carreau).", b - a, pt("A", A[0], A[1]) + " et " + pt("B", B[0], B[1]) + " : même " + (hor ? "ordonnée" : "abscisse") + ", segment " + (hor ? "horizontal" : "vertical") + ". " + M("AB = " + b + " - " + pr(a) + " = " + (b - a)) + ".",
{ ctx: "longueur-lue", fig: repFig([[A[0], A[1], "A"], [B[0], B[1], "B"]], { segs: [[A[0], A[1], B[0], B[1], "f-accent"]] }), guide: [GS((hor ? "Abscisse" : "Ordonnée") + " de " + M("A") + " ?", a, M(a) + "."), GS((hor ? "Abscisse" : "Ordonnée") + " de " + M("B") + " ?", b, M(b) + "."), GS("Longueur " + M(b + " - " + pr(a)) + " = ?", b - a, M(b - a) + " carreaux (compte-les pour vérifier).")],
traps: [TR(b + a, "Soustrais les " + (hor ? "abscisses" : "ordonnées") + " : " + b + " − (" + a + ") = " + b + " + " + -a + "."), TR(Math.abs(c), "Ça, c'est la distance à l'axe ; on cherche la longueur du segment.")] }); },
() => { let a, b, c, d; do { a = R.int(-5, 5); b = R.int(-5, 5); c = R.int(-5, 5); d = R.int(-5, 5); } while (!a || !b || !c || !d || (a + c) % 2 || (b + d) % 2 || Math.abs(a - c) < 2 || Math.abs(b - d) < 2 || Math.abs((a + c) / 2) < 2 && Math.abs((b + d) / 2) < 2); const ask = R.int(0, 1), m = [(a + c) / 2, (b + d) / 2]; if (Math.abs(m[ask]) < 2) return null;
return Qv("Lis les coordonnées de " + M("A") + " et " + M("B") + " sur le graphique. Quelle est " + (ask ? "l'ordonnée" : "l'abscisse") + " du milieu " + M("M") + " de " + M("[AB]") + " ?", m[ask], pt("A", a, b) + ", " + pt("B", c, d) + " : moyenne des " + (ask ? "ordonnées" : "abscisses") + ", " + M("\\frac{" + (ask ? b : a) + " + " + pr(ask ? d : c) + "}{2} = " + m[ask]) + ".",
{ ctx: "milieu-lu", fig: repFig([[a, b, "A"], [c, d, "B"]], { segs: [[a, b, c, d]] }), guide: [GS((ask ? "Ordonnée" : "Abscisse") + " de " + M("A") + " ?", ask ? b : a, M(ask ? b : a) + "."), GS((ask ? "Ordonnée" : "Abscisse") + " de " + M("B") + " ?", ask ? d : c, M(ask ? d : c) + "."), GS("Moyenne des deux ?", m[ask], M(m[ask]) + ".")],
traps: [TR(m[1 - ask], "Ça, c'est " + (ask ? "l'abscisse" : "l'ordonnée") + " du milieu."), TR(ask ? b + d : a + c, "Divise la somme par 2."), TR(ask ? (d - b) / 2 : (c - a) / 2, "Le milieu, c'est la moyenne (somme ÷ 2), pas la demi-différence.")] }); },
() => { const ask = R.int(0, 1), hx = R.int(-4, 3) + 0.5, iy = nz2(-4, 4), P = ask ? [iy, hx] : [hx, iy], v = P[ask];
return Qv("Le point " + M("P") + " est à mi-chemin entre deux lignes du quadrillage. Lis son " + (ask ? "ordonnée" : "abscisse") + " (nombre décimal).", v, M("P") + " est entre les graduations " + M(dT(Math.floor(v))) + " et " + M(dT(Math.ceil(v))) + " de l'axe " + (ask ? "vertical" : "horizontal") + ", au milieu : " + M(dT(v)) + ".",
{ ctx: "demi-unite", fig: repFig([[P[0], P[1], "P"]]), guide: [GS("Entre quelles graduations de l'axe " + (ask ? "vertical" : "horizontal") + " est " + M("P") + " ? La plus petite ?", Math.floor(v), M(Math.floor(v)) + " (et " + M(Math.ceil(v)) + ")."), GS("Le milieu des deux ?", v, M(dT(v)) + ".")],
traps: [TR(Math.floor(v), "Le point est au milieu entre deux lignes : ajoute 0,5."), TR(Math.ceil(v), "Le point est au milieu entre deux lignes, pas sur la ligne."), TR(P[1 - ask], "Ça, c'est " + (ask ? "l'abscisse" : "l'ordonnée") + " (l'autre axe).")] }); },
);
REP[3].push(
() => { const x1 = R.int(-5, -1), x2 = x1 + R.int(3, 7), y1 = R.int(-4, -1), xc = R.int(-4, 4), yc = y1 + R.int(3, 7), A = ((x2 - x1) * (yc - y1)) / 2;
return Qv("Lis les coordonnées des sommets du triangle " + M("ABC") + " sur le graphique, puis calcule son aire (en carreaux).", A, pt("A", x1, y1) + ", " + pt("B", x2, y1) + ", " + pt("C", xc, yc) + ". Base " + M("AB = " + (x2 - x1)) + " (horizontale), hauteur " + M(yc + " - " + pr(y1) + " = " + (yc - y1)) + " : aire " + M("\\frac{" + (x2 - x1) + " \\cdot " + (yc - y1) + "}{2} = " + dT(A)) + ".",
{ ctx: "aire-lue", fig: repFig([[x1, y1, "A"], [x2, y1, "B"], [xc, yc, "C"]], { polys: [[[x1, y1], [x2, y1], [xc, yc]]] }), guide: [GS("Base " + M("AB") + " (écart des abscisses de A et B) ?", x2 - x1, M(x2 + " - " + pr(x1) + " = " + (x2 - x1)) + "."), GS("Hauteur : écart vertical entre " + M("C") + " et la droite " + M("(AB)") + " ?", yc - y1, M(yc + " - " + pr(y1) + " = " + (yc - y1)) + "."), GS("Aire ?", A, M(dT(A)) + " carreaux.")],
traps: [TR((x2 - x1) * (yc - y1), "Aire d'un triangle : base × hauteur ÷ 2."), TR(((x2 - x1) * yc) / 2, "La hauteur se mesure depuis la base AB (ordonnée " + y1 + "), pas depuis l'axe horizontal.")] }); },
() => { const P2 = lattice(2, -4, 4), [A, B] = P2, S = [2 * B[0] - A[0], 2 * B[1] - A[1]]; if (Math.abs(S[0]) > 9 || Math.abs(S[1]) > 9 || (A[0] === B[0] || A[1] === B[1])) return null;
return Qp("Le point " + M("A'") + " est le symétrique de " + M("A") + " par rapport au point " + M("B") + " (" + M("B") + " est le milieu de " + M("[AA']") + "). Lis les coordonnées de " + M("A") + " et " + M("B") + ", puis donne celles de " + M("A'") + "." + PAIRQ, S,
"De " + M("A") + " à " + M("B") + " : " + M((B[0] - A[0] < 0 ? "" : "+") + (B[0] - A[0])) + " horizontalement, " + M((B[1] - A[1] < 0 ? "" : "+") + (B[1] - A[1])) + " verticalement ; on refait le même déplacement depuis " + M("B") + " : " + pt("A'", S[0], S[1]) + ".",
{ ctx: "sym-centre", fig: repFig([[A[0], A[1], "A"], [B[0], B[1], "B"]]), guide: [GS("Déplacement horizontal de " + M("A") + " à " + M("B") + " (négatif vers la gauche) ?", B[0] - A[0], M(B[0] + " - " + pr(A[0]) + " = " + (B[0] - A[0])) + "."), GS("Déplacement vertical ?", B[1] - A[1], M(B[1] + " - " + pr(A[1]) + " = " + (B[1] - A[1])) + "."), GPr("On refait ce déplacement depuis " + M("B") + " : coordonnées de " + M("A'") + " ?", S, pt("A'", S[0], S[1]) + ".")],
traps: [TPr([-A[0], -A[1]], "Ça, c'est le symétrique par rapport à l'origine ; ici le centre est B."), TPr([B[0] - A[0], B[1] - A[1]], "Ça, c'est le déplacement de A à B ; ajoute-le aux coordonnées de B."), TPr([S[1], S[0]], "x d'abord, puis y.")] }); },
);

const tabFig = (fns, pts = [], o = {}) => FIG.plot(fns, pts, Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6] }, o));
TAB[1].push(
() => { const a = pk([2, -2, 3, -3, 1, -1]), b = R.int(-3, 3), xs = [-3, -2, -1, 1, 2, 3].filter((x) => Math.abs(a * x + b) <= 6 && Math.abs(a * x + b) >= 2 && Math.abs(a * x + b) !== Math.abs(x)); if (!xs.length) return null; const k = pk(xs), v = a * k + b;
return Qv("La droite représente la fonction " + M("f") + ". Lis sur le graphique la valeur qui manque dans le tableau : " + table([k], ["?"]), v, "On part de " + M("x = " + k) + " sur l'axe horizontal, on va verticalement jusqu'à la droite, puis horizontalement jusqu'à l'axe vertical : " + M("f(" + k + ") = " + v) + ".",
{ ctx: "lire-image", fig: tabFig([{ f: (x) => a * x + b }]), guide: [GS("Repère " + M("x = " + k) + " sur l'axe horizontal, va jusqu'à la droite. À quelle hauteur est le point de la droite ?", v, M(v) + ".")],
traps: [TR(k, "f(" + k + ") est une hauteur (axe vertical), pas l'abscisse " + k + "."), TR(-v, "Le point de la droite est " + (v < 0 ? "sous" : "au-dessus de") + " l'axe horizontal."), TR(b, "Ça, c'est f(0), là où la droite coupe l'axe vertical.")] }); },
() => { const a = pk([2, -2, 3, -3]), b = R.int(-3, 3), xs = [-3, -2, 2, 3].filter((x) => Math.abs(a * x + b) <= 6 && Math.abs(a * x + b) >= 2 && Math.abs(a * x + b) !== Math.abs(x)); if (!xs.length) return null; const k = pk(xs), v = a * k + b;
return Qv("La droite représente la fonction " + M("f") + ". Pour quelle valeur de " + M("x") + " a-t-on " + M("f(x) = " + v) + " ? Lis-la sur le graphique.", k, "On part de " + M(v) + " sur l'axe vertical, on va horizontalement jusqu'à la droite, puis verticalement jusqu'à l'axe horizontal : " + M("x = " + k) + ".",
{ ctx: "lire-antecedent", fig: tabFig([{ f: (x) => a * x + b }]), guide: [GS("Repère " + M(v) + " sur l'axe VERTICAL, va horizontalement jusqu'à la droite. Abscisse du point atteint ?", k, M(k) + ".")],
traps: [TR(a * v + b, "Ça, c'est f(" + v + ") (image). On cherche le x dont l'image vaut " + v + " : pars de l'axe vertical."), TR(-k, "Le point est " + (k < 0 ? "à gauche" : "à droite") + " de l'axe vertical."), TR(v, "On cherche une abscisse, pas la valeur " + v + " donnée.")] }); },
);
TAB[2].push(
() => { const s = pk([1, -1]), h = R.int(-2, 2), c = s > 0 ? R.int(-6, -2) : R.int(2, 6), f = (x) => s * (x - h) ** 2 + c, xs = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].filter((x) => x !== h && Math.abs(f(x)) <= 6 && Math.abs(f(x)) >= 2); if (xs.length < 3) return null;
const side = R.rand() < 0.5 ? xs.filter((x) => x > h) : xs.filter((x) => x < h); if (side.length < 3) return null;
const pick3 = side.sort(() => R.rand() - 0.5).slice(0, 3).sort((u, w) => u - w), k = R.int(0, 2), v = f(pick3[k]); if (pick3.some((x) => Math.abs(x) === Math.abs(v))) return null;
return Qv("La courbe représente la fonction " + M("f") + ". Complète le tableau en lisant le graphique : " + table(pick3, pick3.map((x, i) => (i === k ? "?" : f(x)))), v, "Au-dessus (ou au-dessous) de " + M("x = " + pick3[k]) + ", le point de la courbe est à la hauteur " + M(v) + " : " + M("f(" + pick3[k] + ") = " + v) + ".",
{ ctx: "tableau-lu", fig: tabFig([{ f }], [], { yr: [-6, 6] }), guide: [GS("Vérifie une case connue : " + M("f(" + pick3[(k + 1) % 3] + ")") + " lu sur la courbe ?", f(pick3[(k + 1) % 3]), M(f(pick3[(k + 1) % 3])) + " : c'est bien la valeur du tableau."), GS("Même méthode pour " + M("x = " + pick3[k]) + " : hauteur du point de la courbe ?", v, M(v) + ".")],
traps: [TR(pick3[k], "f(" + pick3[k] + ") se lit sur l'axe vertical."), TR(-v, "Le point est " + (v < 0 ? "sous" : "au-dessus de") + " l'axe horizontal.")] }); },
() => { const s = pk([1, -1, 0.5, -0.5]), h = R.int(-3, 2), d = pk([1, 2, 3]), c = s > 0 ? R.int(-6, -2) : R.int(2, 6), f = (x) => s * (x - h) ** 2 + c, x2 = h + d, x1 = h - d, k = f(x2), big = R.rand() < 0.5, ans = big ? x2 : x1;
if (!Number.isInteger(k) || Math.abs(k) < 2 || Math.abs(k) > 6 || Math.abs(ans) < 2 || x1 < -6 || x2 > 6 || Math.abs(ans) === Math.abs(k)) return null;
return Qv("La courbe représente la fonction " + M("f") + ". L'équation " + M("f(x) = " + k) + " a deux solutions. Lis-les sur le graphique et donne la plus " + (big ? "grande" : "petite") + ".", ans, "La droite horizontale " + M("y = " + k) + " coupe la courbe en " + M("x = " + x1) + " et " + M("x = " + x2) + " : la plus " + (big ? "grande" : "petite") + " est " + M(ans) + ".",
{ ctx: "deux-antecedents", fig: tabFig([{ f }], [], { hlines: [k] }), guide: [GS("Repère " + M(k) + " sur l'axe vertical (droite en pointillé). Abscisse du point d'intersection de gauche ?", x1, M(x1) + "."), GS("Et de droite ?", x2, M(x2) + "."), GS("La plus " + (big ? "grande" : "petite") + " ?", ans, M(ans) + ".")],
traps: [TR(big ? x1 : x2, "On demande la plus " + (big ? "grande" : "petite") + " des deux solutions."), TR(f(k), "Ça, c'est f(" + k + "). On cherche les x dont l'image vaut " + k + "."), TR(h, "Ça, c'est l'abscisse du sommet.")] }); },
);
TAB[3].push(
() => { const a = pk([2, -2, 3, -3, 0.5, -0.5]), b = nz2(-3, 3), X = pk([8, 10, 12, -8, -10]), v = a * X + b; if (Math.abs(v) < 2) return null;
return Qv("La droite représente une fonction affine " + M("f") + ". Lis deux valeurs sur le graphique, puis calcule " + M("f(" + X + ")") + " (hors du graphique).", v, "On lit " + M("f(0) = " + b) + " et " + M("f(2) = " + (2 * a + b)) + " : pente " + M("a = \\frac{" + (2 * a + b) + " - " + pr(b) + "}{2} = " + dT(a)) + ". Donc " + M("f(x) = " + dT(a) + "x" + (b < 0 ? " - " + -b : " + " + b)) + " et " + M("f(" + X + ") = " + dT(v)) + ".",
{ ctx: "prolonger", fig: tabFig([{ f: (x) => a * x + b }], [[0, b, ""], [2, 2 * a + b, ""]]), guide: [GS("Lis " + M("f(0)") + " (où la droite coupe l'axe vertical) :", b, M(b) + "."), GS("Lis " + M("f(2)") + " :", 2 * a + b, M(2 * a + b) + "."), GS("Pente (variation de f quand x augmente de 1) ?", a, M(dT(a)) + "."), GS(M("f(" + X + ") = a \\cdot " + pr(X) + " + b") + " = ?", v, M(dT(v)) + ".")],
traps: [TR(a * X, "N'oublie pas l'ordonnée à l'origine " + b + "."), TR(b * X + a, "La pente multiplie x ; f(0) est le terme constant."), TR(-v, "Vérifie le signe de la pente : la droite " + (a > 0 ? "monte" : "descend") + ".")] }); },
() => { const a = pk([2, -2, 3, -3]), b = nz2(-3, 3), x = pk([5, 6, 7, -5, -6, -7]), V = a * x + b;
return Qv("La droite représente une fonction affine " + M("f") + ". Lis sa pente et son ordonnée à l'origine, puis trouve le nombre " + M("x") + " tel que " + M("f(x) = " + V) + " (hors du graphique).", x, "On lit " + M("b = " + b) + " et " + M("a = " + a) + " : " + M(lin(a, b) + " = " + V) + ", " + M(a + "x = " + (V - b)) + ", " + M("x = " + x) + ".",
{ ctx: "antecedent-hors", fig: tabFig([{ f: (t) => a * t + b }], [[0, b, ""], [1, a + b, ""]]), guide: [GS("Ordonnée à l'origine " + M("b") + " (lue sur l'axe vertical) ?", b, M(b) + "."), GS("Pente : de combien la droite monte-t-elle (négatif si elle descend) quand on avance de 1 ?", a, M(a) + "."), GS("Résous " + M(lin(a, b) + " = " + V) + " : " + M("x") + " = ?", x, M("x = " + x) + ".")],
traps: [TR(a * V + b, "Ça, c'est f(" + V + ") ; on cherche le x dont l'image vaut " + V + "."), TR((V + b) / a, "Pour isoler ax, on soustrait b = " + b + "."), TR(-x, "Vérifie le signe de la pente.")] }); },
);
const ALL = { repere: REP, tabval: TAB };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
repere: "Un point s'écrit (abscisse ; ordonnée) : l'abscisse se lit sur l'axe horizontal, l'ordonnée sur l'axe vertical. Milieu : moyenne des coordonnées.",
tabval: "Pour compléter un tableau, remplace x par la valeur de la colonne et calcule. Pour un antécédent, cherche la colonne où f(x) vaut le nombre donné.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
repere: ["Lire des coordonnées, distance aux axes, symétries", "Sommet d'un rectangle, milieu, longueur", "Aires, point sur une droite"],
tabval: ["Calculer une image, compléter un tableau", "Antécédent, 2e degré, situation", "Pente et ordonnée à l'origine depuis un tableau"],
});
})();




(function () {
if (typeof VARX === "undefined") return;
for (const id of ["repere", "tabval", "affine", "fctlec"]) for (const lv of [1, 2, 3]) {
const f = () => (typeof FCT11 === "function" ? FCT11(id, lv) : null); f.co = [11]; f.only = true;
VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]);
}
})();


(function () {
if (typeof VARX === "undefined") return;
for (const lv of [1, 2, 3]) {
const f = () => (typeof TRF11 === "function" ? TRF11(lv) : null); f.co = [11]; f.only = true;
VARX.simil = VARX.simil || {}; VARX.simil[lv] = (VARX.simil[lv] || []).concat([f]);
}
})();




(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const r6 = (v) => +(+v).toFixed(6);

const N = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
const C = (v) => { if (Number.isInteger(r6(v))) return N(v); let [i, f] = r6(v).toFixed(2).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + "{,}" + f; };
const par = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
const p15 = (v) => +(+v).toPrecision(15);
const Qv = (q, value, sol, o = {}) => { const x = { q, spec: { kind: "value", value: p15(value) }, sol, guide: o.guide, traps: keep(p15(value), o.traps), ctx: o.ctx }; if (o.fig) x.fig = o.fig; return x; };
const G = (ask, value, sol) => GS(ask, p15(value), sol);
const TR = (v, m) => TRAP(r6(v), m);
const P = (q, parts, hints, sol) => ({ q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const who = () => pk(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam", "Léa", "Tom"]);


const dec = (lo, hi, k) => { let n; do n = R.int(Math.round(lo * 10 ** k), Math.round(hi * 10 ** k)); while (k > 0 && n % 10 === 0); return r6(n / 10 ** k); };
const nd = (v) => { const s = String(r6(v)); return s.includes(".") ? s.split(".")[1].length : 0; };
const roundTo = (v, s) => Math.round(v / s) * s;
const UNIT = { 1000: "au millier", 100: "à la centaine", 10: "à la dizaine", 1: "à l'unité", 0.1: "au dixième", 0.01: "au centième" };


const OG = {
1: [
() => { const s = pk([10, 100, 1000]), v = R.int(s * 3, s * 98) + R.int(1, s - 1) * (s > 1 ? 1 : 0); if (v % s === 0) return null; const r = roundTo(v, s), lo = Math.floor(v / s) * s;
return Qv("Arrondis " + M(N(v)) + " " + UNIT[s] + ".", r, M(N(lo)) + " et " + M(N(lo + s)) + " encadrent " + M(N(v)) + " ; le plus proche est " + M(N(r)) + ".",
{ ctx: "arrondir", guide: [G(UNIT[s][0].toUpperCase() + UNIT[s].slice(1) + ", " + M(N(v)) + " est entre " + M(N(lo)) + " et quel nombre ?", lo + s, M(N(lo + s)) + "."), G("Lequel des deux est le plus proche de " + M(N(v)) + " ?", r, "On regarde le chiffre juste après : " + (r === lo ? "moins de 5, on arrondit vers le bas." : "5 ou plus, on arrondit vers le haut.") + " " + M(N(r)) + ".")],
traps: [TR(r === lo ? lo + s : lo, "Regarde le chiffre juste à droite de la position demandée : 5 ou plus → vers le haut."), TR(Math.floor(v / s), "On garde la valeur du nombre : " + N(r) + ", pas seulement les premiers chiffres.")] }); },
() => { const s = pk([100, 1000]), a = R.int(s * 2, s * 40) + R.int(1, s - 1), b = R.int(s * 2, s * 40) + R.int(1, s - 1), add = R.rand() < 0.5; if (!add && a < b) return null; if (a % s === 0 || b % s === 0) return null;
const A = roundTo(a, s), B = roundTo(b, s), v = add ? A + B : A - B;
return Qv("Estime " + M(N(a) + (add ? " + " : " - ") + N(b)) + " en arrondissant chaque nombre " + UNIT[s] + ".", v, M(N(a) + " \\approx " + N(A)) + ", " + M(N(b) + " \\approx " + N(B)) + " : " + M(N(A) + (add ? " + " : " - ") + N(B) + " = " + N(v)) + ".",
{ ctx: add ? "somme" : "difference", guide: [G(M(N(a)) + " arrondi " + UNIT[s] + " ?", A, M(N(A)) + "."), G(M(N(b)) + " arrondi " + UNIT[s] + " ?", B, M(N(B)) + "."), G("Estimation ?", v, M(N(v)) + ".")],
traps: [TR(add ? a + b : a - b, "C'est le calcul exact ; on demande une estimation avec les nombres arrondis."), TR(add ? Math.floor(a / s) * s + Math.floor(b / s) * s : Math.floor(a / s) * s - Math.floor(b / s) * s, "Arrondir n'est pas tronquer : regarde le chiffre suivant.")] }); },
() => { const c = pk([["Un vélo coûte", "et un casque", "le prix total"], ["Un séjour à l'hôtel coûte", "et le billet de train", "le prix du voyage"] , ["Une console coûte", "et un jeu", "le prix total"]]), a = R.int(120, 980), b = R.int(21, 99), A = roundTo(a, 10), B = roundTo(b, 10), v = A + B; if (a % 10 === 0 || b % 10 === 0) return null;
return Qv(c[0] + " " + M(a) + " CHF " + c[1] + " " + M(b) + " CHF. Estime " + c[2] + " en arrondissant chaque prix à la dizaine.", v, M(a + " \\approx " + A) + ", " + M(b + " \\approx " + B) + " : environ " + M(v) + " CHF.",
{ ctx: "achats", guide: [G(M(a) + " arrondi à la dizaine ?", A, M(A) + "."), G(M(b) + " arrondi à la dizaine ?", B, M(B) + "."), G("Estimation ?", v, M(v) + " CHF.")],
traps: [TR(a + b, "On demande une estimation avec les prix arrondis."), TR(Math.floor(a / 10) * 10 + Math.floor(b / 10) * 10, "Arrondir n'est pas tronquer : " + b + " s'arrondit à " + B + ".")] }); },
],
2: [
() => { const a = R.int(11, 99), b = R.int(11, 99); if (a % 10 === 0 || b % 10 === 0) return null; const A = roundTo(a, 10), B = roundTo(b, 10), v = A * B;
return Qv("Estime " + M(a + " \\cdot " + b) + " en arrondissant chaque nombre à la dizaine.", v, M(A + " \\cdot " + B + " = " + N(v)) + " (le résultat exact, " + M(N(a * b)) + ", en est proche).",
{ ctx: "produit", guide: [G(M(a) + " arrondi ?", A, M(A) + "."), G(M(b) + " arrondi ?", B, M(B) + "."), G(M(A + " \\cdot " + B) + " = ?", v, M(N(v)) + ".")],
traps: [TR(a * b, "On demande l'estimation, pas le calcul exact."), TR(A + B, "On multiplie, on n'additionne pas.")] }); },
() => { const p = dec(1.6, 2.4, 2), L = R.int(31, 68); if (L % 10 === 0) return null; const P2 = roundTo(p, 1) || 2, L2 = roundTo(L, 10), v = P2 * L2;
return Qv("L'essence coûte " + M(N(p)) + " CHF le litre. Estime le prix de " + M(L) + " litres en arrondissant le prix à l'unité et le volume à la dizaine.", v, M(N(p) + " \\approx " + P2) + ", " + M(L + " \\approx " + L2) + " : environ " + M(P2 + " \\cdot " + L2 + " = " + v) + " CHF.",
{ ctx: "essence", guide: [G("Prix arrondi à l'unité ?", P2, M(P2) + " CHF."), G("Volume arrondi à la dizaine ?", L2, M(L2) + " L."), G("Estimation ?", v, M(v) + " CHF.")],
traps: [TR(r6(p * L), "C'est le prix exact ; on demande une estimation."), TR(P2 * L, "Arrondis aussi le volume.")] }); },
() => { const a = R.int(21, 89), b = R.int(21, 89); if (a % 10 === 0 || b % 10 === 0) return null; const A = roundTo(a, 10), B = roundTo(b, 10), est = A * B, ok = R.rand() < 0.5, claimed = ok ? a * b : a * b * 10;
return Qv(who() + " calcule " + M(a + " \\cdot " + b) + " et trouve " + M(N(claimed)) + ". Pour vérifier, donne l'ordre de grandeur " + M(A + " \\cdot " + B) + ".", est, M(A + " \\cdot " + B + " = " + N(est)) + " : " + (ok ? "le résultat " + M(N(claimed)) + " est plausible." : "le résultat " + M(N(claimed)) + " est environ dix fois trop grand : il y a une erreur."),
{ ctx: "verifier", guide: [G("Arrondis " + M(a) + " et " + M(b) + " à la dizaine, puis multiplie. Résultat ?", est, M(N(est)) + ".")],
traps: [TR(claimed, "On demande l'ordre de grandeur " + A + " · " + B + ", pas le résultat annoncé."), TR(A + B, "On multiplie.")] }); },
],
3: [
() => { const a = R.int(2100, 9800), b = R.int(11, 49), A = roundTo(a, 1000), B = roundTo(b, 10); if (a % 1000 < 50 || b % 10 === 0 || A % B !== 0) return null; const v = A / B;
return Qv("Estime " + M(N(a) + " \\div " + b) + " en arrondissant le premier nombre au millier et le second à la dizaine.", v, M(N(A) + " \\div " + B + " = " + N(v)) + ".",
{ ctx: "quotient", guide: [G("Premier nombre arrondi ?", A, M(N(A)) + "."), G("Second arrondi ?", B, M(B) + "."), G(M(N(A) + " \\div " + B) + " = ?", v, M(N(v)) + ".")],
traps: [TR(r6(a / b), "On demande l'estimation avec les nombres arrondis."), TR(A * B, "On divise.")] }); },
() => { const n = pk([4, 5, 8]), tot = R.int(1900, 4100), T = roundTo(tot, 100); if (tot % 100 === 0 || T % n !== 0) return null; const v = T / n;
return Qv("Une association récolte " + M(N(tot)) + " CHF, à partager entre " + M(n) + " projets. Estime la part de chacun en arrondissant la somme à la centaine.", v, M(N(T) + " \\div " + n + " = " + N(v)) + " CHF environ.",
{ ctx: "partage", guide: [G("Somme arrondie à la centaine ?", T, M(N(T)) + "."), G("Part de chacun ?", v, M(N(T) + " \\div " + n + " = " + N(v)) + ".")],
traps: [TR(r6(tot / n), "C'est la part exacte ; on demande une estimation."), TR(T * n, "On partage : on divise.")] }); },
() => { const a = pk([0.48, 0.52, 0.49, 0.26, 0.24, 0.98, 1.02, 0.11, 0.09]), b = R.int(180, 980), A = roundTo(a, a < 0.2 ? 0.1 : a < 0.4 ? 0.25 : a < 0.75 ? 0.5 : 1), B = roundTo(b, 100); if (b % 100 === 0) return null; const v = r6(A * B);
return Qv("Ordre de grandeur de " + M(N(a) + " \\cdot " + b) + " : arrondis " + M(N(a)) + " à " + M(N(A)) + " et " + M(b) + " à la centaine. Résultat ?", v, M(N(A) + " \\cdot " + N(B) + " = " + N(v)) + (A === 0.5 ? " (multiplier par 0,5, c'est prendre la moitié)" : A === 0.25 ? " (le quart)" : A === 0.1 ? " (le dixième)" : "") + ".",
{ ctx: "fois-decimal", guide: [G(M(b) + " arrondi à la centaine ?", B, M(N(B)) + "."), G(M(N(A) + " \\cdot " + N(B)) + " = ?", v, M(N(v)) + ".")],
traps: [TR(r6(a * b), "On demande l'ordre de grandeur."), TR(r6(B / A), "On multiplie par " + N(A) + " (le résultat est plus petit que " + N(B) + ").")] }); },
],
};


const DA = {
1: [
() => { const a = dec(1, 30, pk([1, 2])), b = dec(1, 30, pk([1, 2, 3])), v = r6(a + b); if (nd(a) === nd(b)) return null; const ia = Math.floor(a), ib = Math.floor(b), fa = r6(a - ia), fb = r6(b - ib);
return Qv("Calcule : " + M(N(a) + " + " + N(b)), v, "On aligne les virgules (on complète par des zéros) : " + M(N(a) + " + " + N(b) + " = " + N(v)) + ".",
{ ctx: "calcul", guide: [G("Parties entières : " + M(ia + " + " + ib) + " = ?", ia + ib, M(ia + ib) + "."), G("Parties décimales : " + M(N(fa) + " + " + N(fb)) + " = ?", r6(fa + fb), M(N(r6(fa + fb))) + (fa + fb >= 1 ? " (ça fait plus d'une unité, on la reporte)" : "") + "."), G("Total ?", v, M(N(v)) + ".")],
traps: [TR(nd(a) > nd(b) ? r6(a + b / 10 ** (nd(a) - nd(b))) : r6(b + a / 10 ** (nd(b) - nd(a))), "Il faut aligner les virgules, pas les derniers chiffres."), TR(r6(ia + ib + fa + fb - 1), "N'oublie pas la retenue.")] }); },
() => { const a = dec(2, 40, 2), b = dec(1, 20, 1), v = r6(a + b);
return Qv("Complète : " + M(N(a) + " + \\,?\\, = " + N(v)), b, "On cherche la différence : " + M(N(v) + " - " + N(a) + " = " + N(b)) + ".",
{ ctx: "complete", guide: [G("Le nombre manquant est " + M(N(v) + " - " + N(a)) + " = ?", b, M(N(b)) + ".")], traps: [TR(r6(v + a), "On cherche ce qu'il faut ajouter : on soustrait."), TR(r6(b / 10), "Aligne les virgules.")] }); },
() => { const it = pk([["un sandwich", 4, 9], ["un livre de poche", 8, 19], ["une place de cinéma", 12, 19], ["un ticket de bus", 2, 4], ["une glace", 3, 7]]), p = r6(R.int(it[1] * 20 + 1, it[2] * 20 - 1) / 20), billet = p < 10 ? 10 : p < 20 ? 20 : 50, v = r6(billet - p), c = it[0]; if (Number.isInteger(p)) return null;
return Qv("Tu achètes " + c + " à " + M(C(p)) + " CHF et tu paies avec un billet de " + M(billet) + " CHF. Combien te rend-on (en CHF) ?", v, M(billet + " - " + C(p) + " = " + C(v)) + " CHF.",
{ ctx: "monnaie", guide: [G("Pour arriver à l'unité supérieure " + M(Math.ceil(p)) + " CHF, il manque ?", r6(Math.ceil(p) - p), M(C(r6(Math.ceil(p) - p))) + " CHF."), G("Puis de " + M(Math.ceil(p)) + " à " + M(billet) + " CHF ?", billet - Math.ceil(p), M(billet - Math.ceil(p)) + " CHF."), G("Monnaie rendue ?", v, M(C(v)) + " CHF.")],
traps: [TR(r6(v + 1), "Vérifie : prix + monnaie doit faire " + billet + " CHF (attention à l'unité empruntée)."), TR(r6(billet - Math.floor(p)), "N'oublie pas les centimes.")] }); },
],
2: [
() => { const a = dec(5, 40, 1), b = dec(1, 4.9, 2), v = r6(a - b); if (v <= 0) return null;
return Qv("Calcule : " + M(N(a) + " - " + N(b)), v, "On écrit " + M(N(a)) + " avec deux décimales : " + M(a.toFixed(2).replace(".", "{,}") + " - " + N(b) + " = " + N(v)) + ".",
{ ctx: "calcul", guide: [G("Avec deux décimales, " + M(N(a)) + " s'écrit " + M(N(a) + "0") + ". En centièmes, " + M(N(a)) + " = ? centièmes", Math.round(a * 100), M(Math.round(a * 100)) + " centièmes."), G("Et " + M(N(b)) + " = ? centièmes", Math.round(b * 100), M(Math.round(b * 100)) + "."), G("Différence ?", v, M(Math.round(a * 100) + " - " + Math.round(b * 100) + " = " + Math.round(v * 100)) + " centièmes, soit " + M(N(v)) + ".")],
traps: [TR(r6(a - b / 10), "Aligne les virgules : " + N(b) + " a deux décimales."), TR(r6(v + 1), "Vérifie en additionnant : résultat + " + N(b) + " doit redonner " + N(a) + " (retenue).")] }); },
() => { const L = dec(3, 12, 1), c = dec(0.5, 2.9, 2), v = r6(L - c), ctx = pk([["On coupe " + M(N(c)) + " m d'un ruban de " + M(N(L)) + " m. Quelle longueur reste-t-il (en m) ?", "ruban"], ["Une bouteille contient " + M(N(L)) + " L ; on en verse " + M(N(c)) + " L. Combien reste-t-il (en L) ?", "bouteille"], ["Un colis pèse " + M(N(L)) + " kg ; on en retire un objet de " + M(N(c)) + " kg. Nouvelle masse (en kg) ?", "colis"]]);
return Qv(ctx[0], v, M(N(L) + " - " + N(c) + " = " + N(v)) + ".",
{ ctx: ctx[1], guide: [G("Opération : " + M(N(L) + " - " + N(c)) + " (aligne les virgules). Résultat ?", v, M(N(v)) + ".")], traps: [TR(r6(L + c), "Il en reste moins : on soustrait."), TR(r6(L - c / 10), "Aligne les virgules.")] }); },
() => { const c = pk([["course", "court le 100 m en", "s", 11, 17, 2], ["saut", "saute en longueur", "m", 2.5, 5.5, 2], ["lancer", "lance le poids à", "m", 5, 12, 1]]), a = dec(c[3], c[4], c[5]), b = r6(a + dec(0.1, 1.5, c[5])), w1 = who(); let w2; do w2 = who(); while (w2 === w1);
return Qv(w1 + " " + c[1] + " " + M(N(b)) + " " + c[2] + " et " + w2 + " " + M(N(a)) + " " + c[2] + ". Quel est l'écart (en " + c[2] + ") ?", r6(b - a), M(N(b) + " - " + N(a) + " = " + N(r6(b - a))) + " " + c[2] + ".",
{ ctx: "ecart-" + c[0], guide: [G("On soustrait le plus petit du plus grand : " + M(N(b) + " - " + N(a)) + " = ?", r6(b - a), M(N(r6(b - a))) + " " + c[2] + ".")], traps: [TR(r6(a - b), "Un écart est positif : le plus grand moins le plus petit."), TR(r6(a + b), "L'écart est une différence.")] }); },
],
3: [
() => { const a = dec(20, 60, 1), b = dec(2, 9, 2), c = dec(1, 9, 1), paren = R.rand() < 0.5, v = r6(a - b - c);
return Qv("Calcule : " + M(N(a) + (paren ? " - (" + N(b) + " + " + N(c) + ")" : " - " + N(b) + " - " + N(c))), v, (paren ? "On calcule la parenthèse : " + M(N(b) + " + " + N(c) + " = " + N(r6(b + c))) + ", puis " : "Soustraire " + N(b) + " puis " + N(c) + ", c'est soustraire leur somme " + M(N(r6(b + c))) + " : ") + M(N(a) + " - " + N(r6(b + c)) + " = " + N(v)) + ".",
{ ctx: paren ? "parenthese" : "enchainement", guide: [G(paren ? "La parenthèse " + M(N(b) + " + " + N(c)) + " = ?" : "On soustrait d'abord " + M(N(b)) + " : " + M(N(a) + " - " + N(b)) + " = ?", paren ? r6(b + c) : r6(a - b), M(N(paren ? r6(b + c) : r6(a - b))) + "."), G("Résultat ?", v, M(N(v)) + ".")],
traps: [TR(r6(a - b + c), paren ? "Le signe − devant la parenthèse s'applique aux deux nombres." : "On soustrait les deux nombres."), TR(r6(a - b - c / 10), "Aligne les virgules.")] }); },
() => { const t0 = dec(-4, 6, 1), u = dec(2, 9, 1), d = dec(3, 12, 1), v = r6(t0 + u - d);
return Qv("Le matin, il fait " + M(N(t0) + "\\,°\\text{C}") + ". La température monte de " + M(N(u)) + " °C, puis baisse de " + M(N(d)) + " °C. Quelle température fait-il (en °C) ?", v, M(par(t0) + " + " + N(u) + " - " + N(d) + " = " + N(v)) + " °C.",
{ ctx: "temperature", guide: [G("Après la hausse ?", r6(t0 + u), M(N(r6(t0 + u))) + " °C."), G("Après la baisse ?", v, M(N(v)) + " °C.")], traps: [TR(r6(t0 + u + d), "La température baisse ensuite : on soustrait " + N(d) + "."), TR(r6(t0 - u + d), "Elle monte d'abord, puis baisse.")] }); },
() => { const B = pk([20, 30, 50]), xs = [dec(2, 9, 2), dec(2, 9, 2), dec(1, 6, 2)].map((x) => r6(Math.round(x * 20) / 20)), s = r6(xs.reduce((a, b) => a + b, 0)), v = r6(B - s); if (v <= 0) return null;
return Qv("Avec " + M(B) + " CHF, " + who() + " achète un cahier à " + M(C(xs[0])) + " CHF, un classeur à " + M(C(xs[1])) + " CHF et un stylo à " + M(C(xs[2])) + " CHF. Combien lui reste-t-il (en CHF) ?", v, "Dépense : " + M(C(xs[0]) + " + " + C(xs[1]) + " + " + C(xs[2]) + " = " + C(s)) + " CHF ; reste " + M(B + " - " + C(s) + " = " + C(v)) + " CHF.",
{ ctx: "budget", guide: [G("Dépense totale (CHF) ?", s, M(C(s)) + " CHF."), G("Reste (CHF) ?", v, M(B + " - " + C(s) + " = " + C(v)) + " CHF.")], traps: [TR(s, "C'est la dépense ; on demande ce qui reste."), TR(r6(B - xs[0] - xs[1] + xs[2]), "On soustrait les trois prix.")] }); },
],
};


const DM = {
1: [
() => { const a = dec(1, 9, pk([1, 2])), k = R.int(3, 9), v = r6(a * k), n = Math.round(a * 10 ** nd(a));
return Qv("Calcule sans calculatrice : " + M(N(a) + " \\cdot " + k), v, "Sans la virgule : " + M(n + " \\cdot " + k + " = " + n * k) + " ; " + M(N(a)) + " a " + nd(a) + " décimale" + (nd(a) > 1 ? "s" : "") + ", donc " + M(N(v)) + ".",
{ ctx: "calcul", guide: [G("Sans la virgule : " + M(n + " \\cdot " + k) + " = ?", n * k, M(n * k) + "."), G("On remet " + nd(a) + " décimale" + (nd(a) > 1 ? "s" : "") + " : résultat ?", v, M(N(v)) + ".")],
traps: [TR(n * k, "Il faut replacer la virgule : " + N(a) + " a " + nd(a) + " décimale(s)."), TR(r6(v / 10), "Le résultat a autant de décimales que " + N(a) + " (pas plus).")] }); },
() => { const p = r6(R.int(5, 95) / 20), n = R.int(3, 12), c = pk([["Un stylo coûte", "stylos"], ["Un ticket de bus coûte", "tickets"], ["Un croissant coûte", "croissants"]]), v = r6(p * n);
return Qv(c[0] + " " + M(C(p)) + " CHF. Combien coûtent " + M(n) + " " + c[1] + " (en CHF) ?", v, M(n + " \\cdot " + C(p) + " = " + C(v)) + " CHF.",
{ ctx: "achat", guide: [G("Prix de " + M(n) + " " + c[1] + " : " + M(n + " \\cdot " + C(p)) + " = ?", v, M(C(v)) + " CHF.")], traps: [TR(r6(p + n), "On multiplie le prix par le nombre d'objets."), TR(r6(Math.round(p * 100) * n), "Replace la virgule (les centimes).")] }); },
() => { const a = dec(0.5, 99, pk([1, 2])), f = pk([10, 100, 1000, 0.1, 0.01]), v = r6(a * f);
return Qv("Calcule : " + M(N(a) + " \\cdot " + N(f)), v, f >= 1 ? "Multiplier par " + N(f) + " : la virgule se déplace de " + Math.log10(f) + " rang" + (f > 10 ? "s" : "") + " vers la droite, " + M(N(v)) + "." : "Multiplier par " + N(f) + ", c'est diviser par " + N(1 / f) + " : la virgule se déplace vers la gauche, " + M(N(v)) + ".",
{ ctx: "puissance10", guide: [G("La virgule se déplace de combien de rangs ?", Math.abs(Math.round(Math.log10(f))), Math.abs(Math.round(Math.log10(f))) + " rang(s), vers la " + (f >= 1 ? "droite (le nombre grandit)." : "gauche (le nombre devient plus petit).")), G("Résultat ?", v, M(N(v)) + ".")],
traps: [TR(r6(a / f), f >= 1 ? "Multiplier par " + N(f) + " agrandit le nombre." : "Multiplier par " + N(f) + " rend le nombre plus petit."), TR(r6(a * f * 10), "Compte les rangs : autant que de zéros dans " + N(f) + ".")] }); },
],
2: [
() => { const a = dec(0.2, 9.9, 1), b = dec(0.2, 9.9, 1), v = r6(a * b), na = Math.round(a * 10), nb = Math.round(b * 10); if (na % 10 === 0 || nb % 10 === 0) return null;
return Qv("Calcule sans calculatrice : " + M(N(a) + " \\cdot " + N(b)), v, M(na + " \\cdot " + nb + " = " + na * nb) + " ; 1 + 1 = 2 décimales : " + M(N(v)) + ".",
{ ctx: "calcul", guide: [G("Sans les virgules : " + M(na + " \\cdot " + nb) + " = ?", na * nb, M(na * nb) + "."), G("Nombre total de décimales des deux facteurs ?", 2, "1 + 1 = 2."), G("Résultat ?", v, M(N(v)) + ".")],
traps: [TR(r6(na * nb / 10), "Une décimale par facteur : il en faut 2 au résultat."), TR(r6(Math.floor(a) * Math.floor(b) + (a % 1) * (b % 1)), "On ne multiplie pas séparément les parties entières et décimales.")] }); },
() => { const l = dec(1.5, 9.5, 1), L = dec(2, 14, 1), v = r6(l * L), c = pk([["Calcule l'aire d'un rectangle de " + M(N(L)) + " m sur " + M(N(l)) + " m (en m²).", "aire", "m²"], ["Le sol d'une salle rectangulaire mesure " + M(N(L)) + " m sur " + M(N(l)) + " m. Quelle est son aire (en m²) ?", "tapis", "m²"]]);
return Qv(c[0], v, M(N(L) + " \\cdot " + N(l) + " = " + N(v)) + " " + c[2] + ".",
{ ctx: c[1], guide: [G("Aire = longueur · largeur. Sans les virgules : " + M(Math.round(L * 10) + " \\cdot " + Math.round(l * 10)) + " = ?", Math.round(L * 10) * Math.round(l * 10), M(Math.round(L * 10) * Math.round(l * 10)) + "."), G("Avec 2 décimales : aire ?", v, M(N(v)) + " " + c[2] + ".")],
traps: [TR(r6(2 * (l + L)), "Ça, c'est le périmètre."), TR(r6(v * 10), "Deux décimales au total.")] }); },
() => { const p = r6(R.int(25, 199) / 10), m = dec(0.5, 4.5, 1), v = r6(p * m), c = pk([["Un tissu coûte " + M(C(p)) + " CHF le mètre. Combien coûtent " + M(N(m)) + " m de ce tissu (en CHF) ?", "tissu"], ["Le fromage coûte " + M(C(p)) + " CHF le kilo. Combien coûtent " + M(N(m)) + " kg (en CHF) ?", "fromage"]]);
return Qv(c[0], v, M(N(m) + " \\cdot " + C(p) + " = " + C(v)) + " CHF.",
{ ctx: c[1], guide: [G(M(N(m) + " \\cdot " + N(p)) + " = ? (place bien la virgule)", v, M(N(v)) + " CHF.")], traps: [TR(r6(p / m), "On multiplie le prix unitaire par la quantité."), TR(r6(v * 10), "Compte les décimales des deux facteurs.")] }); },
],
3: [
() => { const c = dec(0.2, 3.5, 1), v = r6(c * c), n = Math.round(c * 10);
return Qv("Calcule l'aire d'un carré de côté " + M(N(c)) + " m (en m²).", v, M(N(c) + "^2 = " + N(c) + " \\cdot " + N(c) + " = " + N(v)) + " m².",
{ ctx: "carre", guide: [G(M(n + " \\cdot " + n) + " = ?", n * n, M(n * n) + "."), G("Avec 2 décimales : aire ?", v, M(N(v)) + " m².")], traps: [TR(r6(2 * c), "Le carré, c'est " + N(c) + " · " + N(c) + ", pas 2 · " + N(c) + "."), TR(r6(4 * c), "Ça, c'est le périmètre.")] }); },
() => { const pk2 = r6(R.int(80, 380) / 10), g = R.int(1, 9) * 100, v = r6(pk2 * g / 1000), c = pk(["Le jambon", "Le fromage d'alpage", "Le chocolat en vrac"]);
return Qv(c + " coûte " + M(C(pk2)) + " CHF le kilo. Combien paie-t-on pour " + M(g) + " g (en CHF) ?", v, M(g + "\\text{ g} = " + N(g / 1000) + "\\text{ kg}") + " ; " + M(N(g / 1000) + " \\cdot " + C(pk2) + " = " + C(v)) + " CHF.",
{ ctx: "grammes", guide: [G(M(g) + " g en kg ?", g / 1000, M(N(g / 1000)) + " kg."), G("Prix ?", v, M(N(g / 1000) + " \\cdot " + C(pk2) + " = " + C(v)) + " CHF.")],
traps: [TR(r6(pk2 * g), "Convertis d'abord les grammes en kilos."), TR(r6(pk2 * g / 100), "1 kg = 1000 g.")] }); },
() => { const a = dec(0.11, 0.99, 2), b = dec(0.2, 0.9, 1), v = r6(a * b), na = Math.round(a * 100), nb = Math.round(b * 10); if (na % 10 === 0) return null;
return Qv("Calcule sans calculatrice : " + M(N(a) + " \\cdot " + N(b)), v, M(na + " \\cdot " + nb + " = " + na * nb) + " ; 2 + 1 = 3 décimales : " + M(N(v)) + ". (Multiplier par un nombre plus petit que 1 donne un résultat plus petit.)",
{ ctx: "petit", guide: [G("Sans les virgules : " + M(na + " \\cdot " + nb) + " = ?", na * nb, M(na * nb) + "."), G("Nombre de décimales au résultat ?", 3, "2 + 1 = 3."), G("Résultat ?", v, M(N(v)) + ".")],
traps: [TR(r6(na * nb / 100), "Il faut 3 décimales : 2 + 1."), TR(r6(a + b), "On multiplie.")] }); },
],
};


const DD = {
1: [
() => { const k = R.int(2, 9), q = dec(0.3, 9.9, 1), a = r6(q * k), n = Math.round(a * 10);
return Qv("Calcule sans calculatrice : " + M(N(a) + " \\div " + k), q, M(n + " \\div " + k + " = " + n / k) + " dixièmes, soit " + M(N(q)) + ".",
{ ctx: "calcul", guide: [G("En dixièmes, " + M(N(a)) + " = " + M(n) + " dixièmes. " + M(n + " \\div " + k) + " = ?", n / k, M(n / k) + " dixièmes."), G("Résultat ?", q, M(N(q)) + ".")],
traps: [TR(n / k, "Ce sont des dixièmes : replace la virgule."), TR(r6(a * k), "On divise.")] }); },
() => { const n = R.int(3, 8), each = r6(R.int(15, 160) / 4), tot = r6(each * n); if (Number.isInteger(each)) return null;  const c = pk([["amis partagent équitablement une dépense de", "dépense"], ["élèves se partagent le prix d'un cadeau de", "cadeau"], ["colocataires partagent une facture de", "facture"]]);
return Qv(M(n) + " " + c[0] + " " + M(C(tot)) + " CHF. Combien chacun paie-t-il (en CHF) ?", each, M(C(tot) + " \\div " + n + " = " + C(each)) + " CHF.",
{ ctx: c[1], guide: [G("Opération : " + M(C(tot) + " \\div " + n) + ". Résultat ?", each, M(C(each)) + " CHF (vérifie : " + n + " · " + C(each).replace("{,}", ",") + " = " + C(tot).replace("{,}", ",") + ").")], traps: [TR(r6(tot * n), "On partage : on divise."), TR(r6(tot - n), "On divise par le nombre de personnes.")] }); },
() => { const a = dec(0.5, 99, pk([1, 2])), f = pk([10, 100, 1000]), v = r6(a / f);
return Qv("Calcule : " + M(N(a) + " \\div " + N(f)), v, "Diviser par " + N(f) + " : la virgule se déplace de " + Math.log10(f) + " rang(s) vers la gauche, " + M(N(v)) + ".",
{ ctx: "puissance10", guide: [G("De combien de rangs la virgule se déplace-t-elle vers la gauche ?", Math.log10(f), Math.log10(f) + " rang(s), autant que de zéros dans " + N(f) + "."), G("Résultat ?", v, M(N(v)) + ".")], traps: [TR(r6(a * f), "Diviser rend le nombre plus petit."), TR(r6(v / 10), "Compte les zéros de " + N(f) + ".")] }); },
],
2: [
() => { const b = pk([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 0.7]), q = R.int(3, 19), a = r6(b * q);
return Qv("Calcule sans calculatrice : " + M(N(a) + " \\div " + N(b)), q, "On multiplie les deux nombres par 10 (le quotient ne change pas) : " + M(N(r6(a * 10)) + " \\div " + Math.round(b * 10) + " = " + q) + ".",
{ ctx: "calcul", guide: [G("On multiplie les deux nombres par 10. " + M(N(a)) + " devient ?", r6(a * 10), M(N(r6(a * 10))) + "."), G(M(N(r6(a * 10)) + " \\div " + Math.round(b * 10)) + " = ?", q, M(q) + ".")], traps: [TR(r6(q / 10), "Diviser par " + N(b) + " (plus petit que 1) donne un résultat PLUS GRAND que " + N(a) + "."), TR(r6(a * b), "On divise.")] }); },
() => { const m = pk([0.25, 0.4, 0.5, 0.75, 0.2]), n = R.int(4, 16), L = r6(m * n), c = pk([["Une barre de " + M(N(L)) + " m est coupée en morceaux de " + M(N(m)) + " m. Combien de morceaux obtient-on ?", "barre"], ["Combien de verres de " + M(N(m)) + " L peut-on remplir avec " + M(N(L)) + " L de jus ?", "verres"], ["Combien de sachets de " + M(N(m)) + " kg peut-on remplir avec " + M(N(L)) + " kg de riz ?", "sachets"]]);
return Qv(c[0], n, M(N(L) + " \\div " + N(m) + " = " + n) + ".",
{ ctx: c[1], guide: [G("On cherche combien de fois " + M(N(m)) + " entre dans " + M(N(L)) + ". Multiplie les deux par 100 : " + M(Math.round(L * 100) + " \\div " + Math.round(m * 100)) + " = ?", n, M(n) + ".")], traps: [TR(r6(L * m), "On divise la quantité totale par la taille d'une portion."), TR(r6(n / 10), "Le résultat est plus grand que " + N(L) + " quand on divise par un nombre plus petit que 1.")] }); },
() => { const a = dec(1, 9, 1), q = R.int(3, 9), b = r6(a * q); if ((String(a) + "." + String(b)).split(".").includes(String(q))) return null;
return Qv("Complète : " + M(N(a) + " \\cdot \\,?\\, = " + N(b)), q, "Le nombre manquant est " + M(N(b) + " \\div " + N(a) + " = " + q) + ".",
{ ctx: "complete", guide: [G("Le nombre manquant est " + M(N(b) + " \\div " + N(a)) + ". Multiplie les deux par 10 : " + M(Math.round(b * 10) + " \\div " + Math.round(a * 10)) + " = ?", q, M(q) + ".")], traps: [TR(r6(b - a), "Ici c'est une multiplication : on divise pour trouver le facteur."), TR(r6(b * a), "On divise.")] }); },
],
3: [
() => { const b = pk([0.04, 0.05, 0.03, 0.06, 0.08, 0.02]), q = R.int(3, 19), a = r6(b * q);
return Qv("Calcule sans calculatrice : " + M(N(a) + " \\div " + N(b)), q, "On multiplie les deux par 100 : " + M(Math.round(a * 100) + " \\div " + Math.round(b * 100) + " = " + q) + ".",
{ ctx: "calcul", guide: [G("Par combien faut-il multiplier " + M(N(b)) + " pour obtenir un entier ?", 100, "Par 100 (deux décimales)."), G(M(Math.round(a * 100) + " \\div " + Math.round(b * 100)) + " = ?", q, M(q) + ".")], traps: [TR(r6(q / 100), "Diviser par un petit nombre donne un grand résultat."), TR(r6(q / 10), "Multiplie les deux nombres par 100, pas par 10.")] }); },
() => { const m = pk([1.5, 2.5, 0.5, 1.2, 0.8]), pk2 = r6(R.int(40, 240) / 10), tot = r6(m * pk2); if (Math.round(tot * 100) % 5 !== 0) return null; const c = pk(["kg de fromage", "kg de cerises", "kg de viande hachée"]);
return Qv(M(N(m)) + " " + c + " coûtent " + M(C(tot)) + " CHF. Quel est le prix d'un kilo (en CHF) ?", pk2, M(C(tot) + " \\div " + N(m) + " = " + C(pk2)) + " CHF.",
{ ctx: "prixkilo", guide: [G("Prix d'un kilo = " + M(C(tot) + " \\div " + N(m)) + ". Multiplie les deux par 10 : " + M(N(r6(tot * 10)) + " \\div " + N(m * 10)) + " = ?", pk2, M(C(pk2)) + " CHF.")], traps: [TR(r6(tot * m), "On divise le prix par la masse."), TR(r6(m / tot), "Prix ÷ masse, pas masse ÷ prix.")] }); },
() => { const a = dec(1, 50, pk([1, 2])), d = pk([0.1, 0.01, 0.5, 0.25]), v = r6(a / d);
return Qv("Calcule : " + M(N(a) + " \\div " + N(d)), v, "Diviser par " + N(d) + ", c'est multiplier par " + N(1 / d) + " : " + M(N(a) + " \\cdot " + N(1 / d) + " = " + N(v)) + ".",
{ ctx: "inverse", guide: [G("Diviser par " + M(N(d)) + " revient à multiplier par quel nombre ?", 1 / d, M(N(1 / d)) + " (car " + N(d) + " · " + N(1 / d) + " = 1)."), G("Résultat ?", v, M(N(v)) + ".")], traps: [TR(r6(a * d), "Diviser par un nombre plus petit que 1 agrandit le nombre."), TR(r6(a / d / 10), "Diviser par " + N(d) + " = multiplier par " + N(1 / d) + ".")] }); },
],
};


const RA = {
1: [
() => { const a = nz(-15, 15), b = nz(-15, 15); if (a > 0 && b > 0) return null; const v = a + b, A = Math.abs(a), B = Math.abs(b), same = a * b > 0, fmt = pk([0, 1, 2]), sa = fmt === 1 ? par(a) : String(a), sb = fmt ? par(b) : par(b);
return Qv("Calcule : " + M(sa + " + " + sb), v, M(sa + " + " + sb + " = " + v) + (same ? " : même signe, on additionne les distances à zéro." : " : signes contraires, on soustrait les distances et on garde le signe du plus éloigné de zéro."),
{ ctx: same ? "meme-signe" : "signes-contraires", guide: same ? [G("Même signe : " + M(A + " + " + B) + " = ?", A + B, M(A + B) + "."), G("Avec le signe commun ?", v, M(v) + ".")] : [G("Signes contraires : " + M(Math.max(A, B) + " - " + Math.min(A, B)) + " = ?", Math.abs(A - B), M(Math.abs(A - B)) + "."), G("Signe du plus éloigné de zéro (" + M(A > B ? a : b) + ") : résultat ?", v, M(v) + ".")],
traps: [TR(-v, "Signe : celui du nombre le plus éloigné de zéro."), TR(same ? (a > 0 ? 1 : -1) * Math.abs(A - B) : (Math.abs(a) > Math.abs(b) ? Math.sign(a) : Math.sign(b)) * (A + B), same ? "Même signe : on additionne les distances." : "Signes contraires : on soustrait les distances.")] }); },
() => { const s = nz(-8, 8), m = nz(-12, 12), v = s + m;
return Qv("Sur une droite graduée, on part de " + M(s) + " et on se déplace de " + M(Math.abs(m)) + (Math.abs(m) > 1 ? " unités" : " unité") + " vers la " + (m > 0 ? "droite" : "gauche") + ". Où arrive-t-on ?", v, M(par(s) + (m > 0 ? " + " : " - ") + Math.abs(m) + " = " + v) + ".",
{ ctx: "droite", fig: FIG.numberLine(s, [], { span: [v] }), guide: [G("Aller vers la " + (m > 0 ? "droite, c'est ajouter" : "gauche, c'est soustraire") + " : " + M(par(s) + (m > 0 ? " + " : " - ") + Math.abs(m)) + " = ?", v, M(v) + ".")], traps: [TR(s - m, m > 0 ? "Vers la droite, on monte : on ajoute." : "Vers la gauche, on descend : on soustrait."), TR(-v, "Vérifie le signe sur la droite graduée.")] }); },
() => { const a = -R.int(2, 15), b = R.int(2, 15), c = pk([["Un compte affiche un solde de " + M(a * 10) + " CHF. On dépose " + M(b * 10) + " CHF. Nouveau solde (en CHF) ?", "compte", 10], ["Un ascenseur part du niveau " + M(a) + " et monte de " + M(b) + " étages. À quel niveau arrive-t-il ?", "ascenseur", 1]]), k = c[2], v = (a + b) * k;
return Qv(c[0], v, M(par(a * k) + " + " + b * k + " = " + v) + ".",
{ ctx: c[1], guide: [G("Calcul " + M(par(a * k) + " + " + b * k) + " = ?", v, M(v) + ".")], traps: [TR((Math.abs(a) + b) * k, "On part d'un nombre négatif : " + par(a * k) + " + " + b * k + "."), TR(-v, "Vérifie le signe.")] }); },
],
2: [
() => { const a = nz(-15, 15), b = nz(-15, 15), v = a - b;
return Qv("Calcule : " + M(par(a) + " - " + par(b)), v, "Soustraire, c'est ajouter l'opposé : " + M(par(a) + " + " + par(-b) + " = " + v) + ".",
{ ctx: b < 0 ? "moins-negatif" : "moins-positif", guide: [G("On ajoute l'opposé de " + M(b) + " : quel nombre ajoute-t-on ?", -b, M(-b) + "."), G(M(par(a) + " + " + par(-b)) + " = ?", v, M(v) + ".")], traps: [TR(a + b, "Soustraire " + par(b) + ", c'est ajouter " + par(-b) + "."), TR(-v, "Vérifie le signe.")] }); },
() => { const a = R.int(-12, 8), b = R.int(2, 15), c = pk([["Il fait " + M(a) + " °C. La température baisse encore de " + M(b) + " °C. Quelle température fait-il ?", "temperature"], ["Un plongeur est à " + M(-Math.abs(a) - 2) + " m (sous la surface). Il descend encore de " + M(b) + " m. À quelle altitude est-il (en m) ?", "plongeur"]]), s = c[1] === "plongeur" ? -Math.abs(a) - 2 : a, v = s - b;
return Qv(c[0], v, M(par(s) + " - " + b + " = " + v) + ".", { ctx: c[1], guide: [G("Baisser, c'est soustraire : " + M(par(s) + " - " + b) + " = ?", v, M(v) + ".")], traps: [TR(s + b, "La valeur baisse : on soustrait."), TR(-(Math.abs(s) - b), "Partant d'un négatif, on s'éloigne encore de zéro.")] }); },
() => { const a = -R.int(3, 20), b = R.int(2, 18), v = b - a, c = pk([["Quel est l'écart de température entre " + M(a) + " °C la nuit et " + M(b) + " °C le jour ?", "ecart-temperature"], ["La ville A est à " + M(a) + " m (sous le niveau de la mer), la ville B à " + M(b * 10) + " m. Quel est l'écart d'altitude (en m) ?", "ecart-altitude"]]), k = c[1] === "ecart-altitude" ? 10 : 1, bb = b * k, vv = bb - a;
return Qv(c[0], vv, M(bb + " - " + par(a) + " = " + bb + " + " + -a + " = " + vv) + ".",
{ ctx: c[1], guide: [G("Écart = plus grand − plus petit : " + M(bb + " - " + par(a)) + " = ?", vv, M(bb + " + " + -a + " = " + vv) + ".")], traps: [TR(bb + a, "Soustraire un négatif, c'est ajouter : " + bb + " − (" + a + ") = " + bb + " + " + -a + "."), TR(-vv, "Un écart est positif.")] }); },
],
3: [
() => { let xs; do xs = Array.from({ length: 5 }, () => nz(-12, 12)); while (xs.filter((x) => x < 0).length < 2 || xs.filter((x) => x > 0).length < 2);
const v = xs.reduce((s, x) => s + x, 0), pos = xs.filter((x) => x > 0).reduce((s, x) => s + x, 0), neg = xs.filter((x) => x < 0).reduce((s, x) => s + x, 0);
const e = xs.map((x, i) => (i === 0 ? String(x) : x < 0 ? " - " + -x : " + " + x)).join("");
return Qv("Calcule : " + M(e), v, "On regroupe les positifs (" + M(pos) + ") et les négatifs (" + M(neg) + ") : " + M(pos + " + " + par(neg) + " = " + v) + ".",
{ ctx: "regrouper", guide: [G("Somme des termes positifs ?", pos, M(pos) + "."), G("Somme des termes négatifs ?", neg, M(neg) + "."), G("Total ?", v, M(v) + ".")], traps: [TR(pos - neg, "Les termes négatifs se soustraient : total = " + pos + " + (" + neg + ")."), TR(-v, "Vérifie le signe.")] }); },
() => { const a = R.int(5, 15), b = R.int(3, 12), c = R.int(2, 9), d = R.int(2, 15), v = d - c; if (v === 0 || [a, b, c, d].includes(Math.abs(v)) || new Set([a, b, c, d]).size < 4) return null;
const e = "-" + a + " + " + b + " - " + c + " + " + a + " - " + b + " + " + d;
return Qv("Calcule astucieusement : " + M(e), v, "Les opposés s'annulent : " + M("-" + a + " + " + a + " = 0") + " et " + M(b + " - " + b + " = 0") + ". Il reste " + M("-" + c + " + " + d + " = " + v) + ".",
{ ctx: "opposes", guide: [G(M("-" + a + " + " + a) + " = ?", 0, "0 : ce sont des opposés."), G(M(b + " - " + b) + " = ?", 0, "0."), G("Il reste " + M("-" + c + " + " + d) + " = ?", v, M(v) + ".")], traps: [TR(c + d, "−" + c + " + " + d + " : on soustrait " + c + "."), TR(-2 * a + 2 * b + v, "−" + a + " et +" + a + " s'annulent.")] }); },
() => { const s0 = R.int(-300, 200), mv = [R.int(50, 250), -R.int(60, 300), R.int(20, 150), -R.int(10, 120)], v = s0 + mv.reduce((s, x) => s + x, 0);
return Qv("Un compte a un solde de " + M(s0) + " CHF. On dépose " + M(mv[0]) + " CHF, on retire " + M(-mv[1]) + " CHF, on dépose " + M(mv[2]) + " CHF, puis on retire " + M(-mv[3]) + " CHF. Nouveau solde (en CHF) ?", v, M(par(s0) + " + " + mv[0] + " - " + -mv[1] + " + " + mv[2] + " - " + -mv[3] + " = " + v) + " CHF.",
{ ctx: "solde", guide: [G("Total des dépôts ?", mv[0] + mv[2], M(mv[0] + mv[2]) + " CHF."), G("Total des retraits ?", -(mv[1] + mv[3]), M(-(mv[1] + mv[3])) + " CHF."), G("Nouveau solde ?", v, M(par(s0) + " + " + (mv[0] + mv[2]) + " - " + -(mv[1] + mv[3]) + " = " + v) + " CHF.")],
traps: [TR(s0 + mv[0] - mv[1] + mv[2] - mv[3], "Les retraits se soustraient, les dépôts s'ajoutent."), TR(-s0 + mv.reduce((s, x) => s + x, 0), "On part du solde " + s0 + " (avec son signe).")] }); },
],
};

const PROBS = {
ordgr: [() => P("Une classe de 23 élèves part en course d'école. Le car coûte 1'180 CHF et l'entrée au musée 18 CHF par élève.", [["a) Estimation du prix des entrées (20 élèves à 20 CHF)", 400], ["b) Estimation du coût total (car arrondi à la centaine)", 1600], ["c) Coût exact (CHF)", 1594]], ["Arrondis 23 à 20 et 18 à 20.", "1'180 ≈ 1'200."], "a) " + M("20 \\cdot 20 = 400") + " ; b) " + M("1\\text{'}200 + 400 = 1\\text{'}600") + " ; c) " + M("1\\text{'}180 + 23 \\cdot 18 = 1\\text{'}594") + " : l'estimation était bonne.")],
decadd: [() => P("Mia a 50 CHF. Elle achète un livre à 18,90 CHF et un stylo à 4,35 CHF.", [["a) Dépense totale (CHF)", 23.25], ["b) Argent restant (CHF)", 26.75], ["c) Il lui manque combien pour un jeu à 32,50 CHF ?", 5.75]], ["18,90 + 4,35.", "50 − 23,25."], "a) " + M("23{,}25") + " ; b) " + M("50 - 23{,}25 = 26{,}75") + " ; c) " + M("32{,}50 - 26{,}75 = 5{,}75") + " CHF.")],
decmul: [() => P("On carrelle une pièce rectangulaire de 4,5 m sur 3,2 m. Le carrelage coûte 38,50 CHF le m².", [["a) Aire de la pièce (m²)", 14.4], ["b) Prix du carrelage (CHF)", 554.4], ["c) Prix avec 10 % de chutes (on achète 1,1 fois l'aire) (CHF)", 609.84]], ["4,5 · 3,2.", "14,4 · 38,50."], "a) " + M("14{,}4") + " m² ; b) " + M("14{,}4 \\cdot 38{,}50 = 554{,}40") + " CHF ; c) " + M("554{,}40 \\cdot 1{,}1 = 609{,}84") + " CHF.")],
decdiv: [() => P("Une famille de 4 personnes paie 67,60 CHF pour un repas. La boisson coûte 2,80 CHF par personne.", [["a) Part de chacun (CHF)", 16.9], ["b) Part de chacun sans les boissons (CHF)", 14.1], ["c) Combien de boissons à 2,80 CHF avec 14 CHF ?", 5]], ["67,60 ÷ 4.", "14 ÷ 2,8 = 140 ÷ 28."], "a) " + M("16{,}90") + " ; b) " + M("16{,}90 - 2{,}80 = 14{,}10") + " ; c) " + M("14 \\div 2{,}8 = 5") + ".")],
reladd: [() => P("Un randonneur part d'un lac à l'altitude 372 m. Il monte de 1'140 m, redescend de 385 m, puis remonte de 210 m.", [["a) Altitude après la première montée (m)", 1512], ["b) Altitude finale (m)", 1337], ["c) Dénivelé total à la montée (m)", 1350]], ["372 + 1'140.", "Montées : 1'140 + 210."], "a) " + M("1\\text{'}512") + " ; b) " + M("1\\text{'}512 - 385 + 210 = 1\\text{'}337") + " ; c) " + M("1\\text{'}140 + 210 = 1\\text{'}350") + " m.")],
};


const camarade = () => pk(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
DM[2].push(() => { const u = R.int(0, 3), a = R.int(1, 9), b = R.int(2, 9), x = r6(u + a / 10), y = r6(b / 10), n = (10 * u + a) * b, v = r6(n / 100), faux = r6(n / 10), w = camarade();
if (n % 10 === 0) return null;
return Qv(w + " écrit : « " + M(N(x) + " \\cdot " + N(y) + " = " + N(faux)) + " ». Trouve l'erreur, puis donne le bon produit.", v,
"Erreur : " + w + " n'a gardé qu'une décimale, comme pour une addition. Pour un produit, on compte les décimales des <b>deux</b> facteurs : 1 + 1 = 2. " + M((10 * u + a) + " \\cdot " + b + " = " + n) + ", donc " + M(N(x) + " \\cdot " + N(y) + " = " + N(v)) + ". Contrôle : multiplier par " + M(N(y)) + " (moins que 1) rend le nombre plus petit.",
{ ctx: "erreur", guide: [G("Sans les virgules : " + M((10 * u + a) + " \\cdot " + b) + " = ?", n, M(n) + "."), G("Nombre total de décimales des deux facteurs ?", 2, "1 + 1 = 2."), G("Le bon produit ?", v, M(N(v)) + ".")],
traps: [TR(faux, "C'est le résultat de " + w + " : " + M(N(x) + " \\cdot " + N(y)) + " a deux décimales, une par facteur.")] }); });
RA[2].push(() => { const a = nz(-12, 12), b = R.int(2, 12), c = R.int(2, 12), v = a + b - c, faux = a - b - c, w = camarade();
if (Math.abs(v) < 2 || [a, b, c, faux, a - b, a + b].some((t) => Math.abs(t) === Math.abs(v))) return null;
return Qv(w + " écrit : « " + M(N(a) + " - (-" + b + ") + (-" + c + ") = " + N(a) + " - " + b + " - " + c + " = " + N(faux)) + " ». Trouve l'erreur, puis calcule correctement.", v,
"Erreur : soustraire " + M("(-" + b + ")") + ", c'est ajouter son opposé " + M(b) + ". " + M(N(a) + " - (-" + b + ") + (-" + c + ") = " + N(a) + " + " + b + " - " + c + " = " + N(v)) + ".",
{ ctx: "erreur", guide: [G("Soustraire " + M("(-" + b + ")") + ", c'est ajouter " + M(b) + " : " + M(N(a) + " + " + b) + " = ?", a + b, M(N(a + b)) + "."), G("Puis ajouter " + M("(-" + c + ")") + " : " + M(par(a + b) + " - " + c) + " = ?", v, M(N(v)) + ".")],
traps: [TR(faux, "C'est le résultat de " + w + " : moins par moins, " + M("-(-" + b + ") = +" + b) + ".")] }); });

const ALL = { ordgr: OG, decadd: DA, decmul: DM, decdiv: DD, reladd: RA };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
ordgr: "Arrondis chaque nombre comme demandé (chiffre suivant ≥ 5 → vers le haut), puis calcule avec les nombres arrondis. Sert à vérifier un résultat.",
decadd: "Aligne les virgules (complète par des zéros), puis calcule comme avec des entiers. Vérifie une soustraction par une addition.",
decmul: "Multiplie sans les virgules, puis place autant de décimales que dans les deux facteurs réunis. × 10, 100… : la virgule va à droite.",

decdiv: "Divise comme avec des entiers ; la virgule du quotient se place dès que tu abaisses le chiffre des dixièmes. Si le diviseur est décimal, multiplie d'abord les deux nombres par 10, 100… pour qu'il devienne entier.",
reladd: "Même signe : on additionne les distances. Signes contraires : on soustrait, signe du plus éloigné de zéro. Soustraire, c'est ajouter l'opposé.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
ordgr: ["Arrondir, estimer une somme ou une différence", "Estimer un produit, vérifier un résultat", "Estimer un quotient, multiplier par un décimal"],
decadd: ["Additionner, compléter, rendre la monnaie", "Soustraire, longueurs, écarts", "Enchaînements, températures, budget"],
decmul: ["Décimal × entier, achats, × 10 ou × 0,1", "Décimal × décimal, aires, prix au mètre", "Carrés, prix au kilo en grammes, petits facteurs"],
decdiv: ["Décimal ÷ entier, partage, ÷ 10", "Diviser par un décimal, portions, compléter", "Diviser par 0,04, prix au kilo, ÷ 0,1"],
reladd: ["Additionner, droite graduée, solde", "Soustraire, températures, écarts", "Regrouper, opposés, relevé de compte"],
});
})();







(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const r6 = (v) => +(+v).toFixed(6);
const den = (v) => { for (let d = 1; d <= 120; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; };
const fS = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(r6(v)); return Math.round(v * d) + "/" + d; };
const fT = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(r6(v)).replace(".", "{,}"); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const N = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
const pT = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));
const sg = (v) => (v < 0 ? " - " + fT(-v) : " + " + fT(v));

const linT = (m, h) => (m === 0 ? fT(h) : (m === 1 ? "" : m === -1 ? "-" : fT(m)) + "x" + (h ? sg(h) : ""));
const linE = (m, h) => (m === 0 ? fS(h) : (m === 1 ? "" : m === -1 ? "-" : fS(m) + "*") + "x" + (h ? (h < 0 ? "-" : "+") + fS(Math.abs(h)) : ""));
const linD = (m, h) => (m === 1 ? "" : m === -1 ? "-" : N(m)) + "x" + (h ? (h < 0 ? " - " + N(-h) : " + " + N(h)) : "");
const C = (v) => (Number.isInteger(r6(v)) ? N(v) : r6(v).toFixed(2).replace(".", "{,}"));
const pt = (x, y) => M("(" + fT(x) + " \\,;\\, " + fT(y) + ")");

const pairS = (vals) => vals.map(fS).join(" ; ");
const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { const c = pairS(tr.spec.values); try { if (seen.has(c) || !tr.spec.values.every(isFinite) || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status === "correct") return false; } catch (e) { return false; } seen.add(c); return true; }
return isFinite(tr.v) && spec.kind === "value" && Math.abs(tr.v - spec.value) > 1e-6 * Math.max(1, Math.abs(spec.value)); }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; if (o.shownOk) x.shownOk = true; return x; };


const QN = (q, value, sol, o) => mk(q, Object.assign({ kind: "value", value: value }, o.round ? { round: o.round } : {}), sol, o);
const QP = (q, vals, sol, o) => mk(q, { kind: "pair", values: vals.slice() }, sol, Object.assign({ canon: pairS(vals) }, o));
const QX = (q, expr, sol, o) => mk(q, { kind: "expr", expr }, sol, Object.assign({ canon: expr }, o, { traps: (o.traps || []).filter((tr) => { try { return !Expr.equivalent(Expr.parse(tr.e), Expr.parse(expr)); } catch (e) { return false; } }) }));
const G = (ask, value, sol) => GS(ask, value, sol);
const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals.slice() }, sol });
const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
const TR = (v, m) => TRAP(v, m);
const TP = (vals, m) => ({ spec: { kind: "pair", values: vals.slice() }, m });
const TX = (e, m) => ({ e, m });
const P = (q, parts, hints, sol) => ({ q, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value }, round ? { round } : {}) })), hints, sol });
const PAIR = " Réponds « x ; y ».";
const Y = " Écris « y = … ».";
const who = () => pk(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam", "Léa", "Tom"]);
const PL = (fns, pts, o = {}) => FIG.plot(fns, pts || [], Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6] }, o));
const slopes = [2, -2, 3, -3, 1, -1, 0.5, -0.5];


const DR = {
1: [
() => { const x1 = R.int(-4, 1), x2 = x1 + R.int(1, 4), m = pk([2, -2, 3, -1, 0.5, -0.5, 1.5, -3]), y1 = R.int(-4, 4), y2 = r6(y1 + m * (x2 - x1)); if (!Number.isInteger(y2)) return null;
return QN("Calcule la pente de la droite qui passe par " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + x2 + " \\,;\\, " + y2 + ")") + "." + (den(m) > 1 ? " (fraction acceptée)" : ""), m,
M("m = \\frac{y_B - y_A}{x_B - x_A} = \\frac{" + y2 + " - " + pT(y1) + "}{" + x2 + " - " + pT(x1) + "} = \\frac{" + (y2 - y1) + "}{" + (x2 - x1) + "}" + (fT(m) === "\\frac{" + (y2 - y1) + "}{" + (x2 - x1) + "}" ? "" : " = " + fT(m))) + ".",
{ ctx: "pente", fig: PL([], [[x1, y1, "A"], [x2, y2, "B"]], { yr: [-8, 8], squash: 0.7 }), guide: [G("Variation verticale " + M("y_B - y_A") + " ?", y2 - y1, M(y2 + " - " + pT(y1) + " = " + (y2 - y1)) + "."), G("Variation horizontale " + M("x_B - x_A") + " ?", x2 - x1, M(x2 - x1) + "."), G("Pente ?", m, M("\\frac{" + (y2 - y1) + "}{" + (x2 - x1) + "} = " + fT(m)) + ".")],
traps: [TR((x2 - x1) / (y2 - y1), "La pente, c'est le vertical sur l'horizontal (Δy ÷ Δx)."), TR(-m, "Attention à l'ordre : y_B − y_A et x_B − x_A, dans le même ordre.")] }); },
() => { const m = pk([1, -1, 2, -2, 0.5, -0.5]), h = R.int(-3, 3), xs = [-2, 0, 2, 4].filter((x) => Number.isInteger(m * x + h) && Math.abs(m * x + h) <= 5);
return QX("Lis sur le graphique l'équation de la droite (ordonnée à l'origine et pente)." + Y, linE(m, h), "La droite coupe l'axe vertical en " + M(h) + " : " + M("h = " + h) + ". En avançant de 1 vers la droite, elle " + (m > 0 ? "monte" : "descend") + " de " + M(fT(Math.abs(m))) + " : " + M("m = " + fT(m)) + ". " + M("y = " + linT(m, h)) + ".",
{ ctx: "lecture", fig: PL([{ f: (x) => m * x + h }], xs.map((x) => [x, m * x + h])), guide: [G("Ordonnée à l'origine (où la droite coupe l'axe vertical) ?", h, M(h) + "."), G("Pente (de combien monte-t-elle quand x augmente de 1 ?)", m, M(fT(m)) + "."), GX("Équation ?", linE(m, h), M("y = " + linT(m, h)) + ".")],
traps: [TX(linE(h || 1, m), "La pente multiplie x ; l'ordonnée à l'origine est le terme seul."), TX(linE(-m, h), "La droite " + (m > 0 ? "monte" : "descend") + " : la pente est " + (m > 0 ? "positive." : "négative."))] }); },
() => { const m = nz(-3, 3), h = nz(-5, 5), x1 = R.int(-3, 0), x2 = x1 + R.int(1, 3), y1 = m * x1 + h, y2 = m * x2 + h;
return QX("Donne l'équation de la droite passant par " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + x2 + " \\,;\\, " + y2 + ")") + "." + Y, linE(m, h), "Pente " + M("m = \\frac{" + (y2 - y1) + "}{" + (x2 - x1) + "} = " + m) + " ; avec A : " + M(y1 + " = " + m + " \\cdot " + pT(x1) + " + h") + ", donc " + M("h = " + h) + ". " + M("y = " + linT(m, h)) + ".",
{ ctx: "deux-points", fig: PL([], [[x1, y1, "A"], [x2, y2, "B"]], { yr: [-9, 9], squash: 0.7 }), guide: [G("Pente " + M("m") + " ?", m, M("\\frac{" + (y2 - y1) + "}{" + (x2 - x1) + "} = " + m) + "."), G("Avec le point A : " + M(y1 + " = " + m + " \\cdot " + pT(x1) + " + h") + ". " + M("h") + " = ?", h, M("h = " + y1 + sg(-m * x1) + " = " + h) + "."), GX("Équation ?", linE(m, h), M("y = " + linT(m, h)) + ".")],
traps: [TX(linE(m, y1), "h n'est pas l'ordonnée de A : h est la valeur de y quand x = 0."), TX(linE(1 / m, h), "Pente = Δy ÷ Δx.")] }); },
],
2: [
() => { const a = nz(-4, 4), b = nz(-5, 5), px = nz(-3, 3), py = R.int(-5, 5), h = py - a * px; if (h === b) return null;
return QX("Donne l'équation de la droite parallèle à " + M("y = " + linT(a, b)) + " qui passe par " + M("P(" + px + " \\,;\\, " + py + ")") + "." + Y, linE(a, h), "Parallèle : même pente " + M(a) + ". " + M(py + " = " + a + " \\cdot " + pT(px) + " + h") + " donne " + M("h = " + h) + ". " + M("y = " + linT(a, h)) + ".",
{ ctx: "parallele", guide: [G("Deux droites parallèles ont la même pente. Pente ?", a, M(a) + "."), G("Avec P : " + M(py + " = " + a + " \\cdot " + pT(px) + " + h") + ". " + M("h") + " = ?", h, M(h) + "."), GX("Équation ?", linE(a, h), M("y = " + linT(a, h)) + ".")],
traps: [TX(linE(a, b), "C'est la droite de départ ; il faut qu'elle passe par P."), TX(linE(-1 / a, h), "Parallèle = même pente (−1/a, c'est pour perpendiculaire).")] }); },
() => { const a = pk([2, -2, 3, -3, 0.5, -0.5, 1, -1]), b = nz(-4, 4), mp = -1 / a, px = pk([-4, -2, 2, 4, 6].filter((x) => Number.isInteger(mp * x))), py = R.int(-4, 4), h = r6(py - mp * px); if (px === undefined || !Number.isInteger(h)) return null;
return QX("Donne l'équation de la droite perpendiculaire à " + M("y = " + linT(a, b)) + " qui passe par " + M("P(" + px + " \\,;\\, " + py + ")") + "." + Y + (den(mp) > 1 ? " (fractions acceptées)" : ""), linE(mp, h), "Perpendiculaire : pente " + M("-\\frac{1}{" + fT(a) + "} = " + fT(mp)) + ". " + M(py + " = " + fT(mp) + " \\cdot " + pT(px) + " + h") + " donne " + M("h = " + h) + ". " + M("y = " + linT(mp, h)) + ".",
{ ctx: "perpendiculaire", guide: [G("Perpendiculaire : pente " + M("-\\frac{1}{a}") + ". Pente ?", mp, M(fT(mp)) + " (le produit des pentes vaut −1)."), G("Avec P, " + M("h") + " = ?", h, M(h) + "."), GX("Équation ?", linE(mp, h), M("y = " + linT(mp, h)) + ".")],
traps: [TX(linE(1 / a, r6(py - px / a)), "Il faut aussi changer le signe : −1/a."), TX(linE(-a, py + a * px), "Ce n'est pas −a, mais −1/a (l'inverse, et le signe opposé).")] }); },
() => { const a = pk([2, -2, 3, -3, 4, -4, 0.5, -0.5, 1.5]), k = -1 / a;
return QN("Pour quelle valeur de " + M("k") + " la droite " + M("y = kx + 1") + " est-elle perpendiculaire à " + M("y = " + linT(a, pk([-3, 2, 5]))) + " ? (fraction acceptée)", k, "Deux droites sont perpendiculaires quand le produit de leurs pentes vaut −1 : " + M(fT(a) + " \\cdot k = -1") + ", " + M("k = " + fT(k)) + ".",
{ ctx: "parametre", guide: [G("Produit des pentes de deux perpendiculaires ?", -1, "−1."), G(M(fT(a) + " \\cdot k = -1") + " : " + M("k") + " = ?", k, M(fT(k)) + ".")], traps: [TR(a, "Même pente : ce serait parallèle."), TR(1 / a, "Le produit des pentes doit valoir −1 : attention au signe."), TR(-a, "Ce n'est pas l'opposé, c'est −1/a.")] }); },
],
3: [
() => { const x0 = nz(-4, 4), y0 = nz(-4, 4), a1 = nz(-3, 3), b1 = nz(-3, 3), a2 = nz(-3, 3), b2 = nz(-3, 3); if (a1 * b2 - a2 * b1 === 0) return null; const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
const eq = (a, b, c) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b < 0 ? " - " + (b === -1 ? "" : -b) : " + " + (b === 1 ? "" : b)) + "y = " + c;
return QP("Donne le point d'intersection des droites " + M(eq(a1, b1, c1)) + " et " + M(eq(a2, b2, c2)) + "." + PAIR, [x0, y0], "On résout le système (combinaison ou substitution) : " + M("x = " + x0) + ", " + M("y = " + y0) + ". Point " + pt(x0, y0) + ".",
{ ctx: "systeme", guide: [G("Élimine " + M("y") + " (ou " + M("x") + ") en combinant les deux équations. " + M("x") + " = ?", x0, M("x = " + x0) + "."), G("Remplace dans une équation : " + M("y") + " = ?", y0, M("y = " + y0) + "."), GP("Point ?", [x0, y0], pt(x0, y0) + ".")],
traps: [TP([y0, x0], "Le point s'écrit (x ; y), dans cet ordre."), TP([x0, -y0], "Vérifie dans les deux équations.")] }); },
() => { const m = nz(-3, 3), h = nz(-5, 5), x1 = R.int(-3, 0), x2 = x1 + R.int(2, 4), y1 = m * x1 + h, y2 = m * x2 + h, xp = pk([5, 6, -5, 8].filter((x) => x !== x1 && x !== x2)), v = m * xp + h;
return QN("Le point " + M("P(" + xp + " \\,;\\, y)") + " est sur la droite qui passe par " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + x2 + " \\,;\\, " + y2 + ")") + ". Que vaut " + M("y") + " ?", v, "Pente " + M(m) + ", " + M("h = " + h) + " : " + M("y = " + linT(m, h)) + ". En " + M("x = " + xp) + " : " + M("y = " + v) + ".",
{ ctx: "point-sur-droite", guide: [G("Pente de (AB) ?", m, M(m) + "."), G("Ordonnée à l'origine " + M("h") + " ?", h, M(h) + "."), G(M("y") + " en " + M("x = " + xp) + " ?", v, M(m + " \\cdot " + pT(xp) + sg(h) + " = " + v) + ".")],
traps: [TR(m * xp, "N'oublie pas l'ordonnée à l'origine " + h + "."), TR(xp + h, "On multiplie x par la pente.")] }); },
() => { if (R.rand() < 0.5) { const L0 = R.int(15, 30), r = pk([0.5, 1.5, 2, 2.5]);
return QX("Une bougie de " + M(L0) + " cm raccourcit de " + M(N(r)) + " cm par heure. Écris sa hauteur " + M("y") + " (en cm) en fonction du temps " + M("x") + " (en heures)." + Y, linE(-r, L0), "Hauteur de départ " + M(L0) + " (ordonnée à l'origine), diminution de " + M(N(r)) + " par heure (pente négative) : " + M("y = " + linD(-r, L0)) + ".",
{ ctx: "bougie", guide: [G("Hauteur au départ (" + M("x = 0") + ") ?", L0, M(L0) + " cm."), G("Pente (variation par heure, avec son signe) ?", -r, M(N(-r)) + " : la hauteur diminue."), GX("Équation ?", linE(-r, L0), M("y = " + linD(-r, L0)) + ".")], traps: [TX(linE(r, L0), "La bougie raccourcit : la pente est négative."), TX(linE(L0, -r), "La hauteur de départ est le terme constant.")] }); }
const m = pk([1.5, 2.2, 2.5, 2.8, 3]), b0 = pk([5, 6, 7, 8]);
return QX("Un taxi facture une prise en charge de " + M(b0) + " CHF, puis " + M(N(m)) + " CHF par km. Écris le prix " + M("y") + " (en CHF) en fonction du nombre de km " + M("x") + "." + Y, linE(m, b0), "Partie fixe " + M(b0) + " (ordonnée à l'origine), " + M(N(m)) + " par km (pente) : " + M("y = " + linD(m, b0)) + ".",
{ ctx: "taxi", guide: [G("Prix pour 0 km (ordonnée à l'origine) ?", b0, M(b0) + " CHF."), G("Pente (prix par km) ?", m, M(N(m)) + "."), GX("Équation ?", linE(m, b0), M("y = " + linD(m, b0)) + ".")], traps: [TX(linE(b0, m), "La prise en charge est le terme constant ; le prix par km multiplie x."), TX(linE(r6(m + b0), 0), "Le prix fixe ne se multiplie pas par les km.")] }); },
],
};


const DI = {
1: [
() => { const x0 = nz(-4, 4), y0 = R.int(-5, 5), m1 = nz(-3, 3), m2 = nz(-3, 3); if (m1 === m2) return null; const h1 = y0 - m1 * x0, h2 = y0 - m2 * x0;
return QP("Détermine le point d'intersection des droites " + M("y = " + linT(m1, h1)) + " et " + M("y = " + linT(m2, h2)) + "." + PAIR, [x0, y0], "On égalise : " + M(linT(m1, h1) + " = " + linT(m2, h2)) + ", " + M((m1 - m2) + "x = " + (h2 - h1)) + ", " + M("x = " + x0) + " ; " + M("y = " + y0) + ". Point " + pt(x0, y0) + ".",
{ ctx: "egaliser", guide: [G("On égalise les deux expressions et on regroupe : " + M((m1 - m2) + "x = " + (h2 - h1)) + ". " + M("x") + " = ?", x0, M(x0) + "."), G(M("y") + " (dans une des deux équations) ?", y0, M(m1 + " \\cdot " + pT(x0) + sg(h1) + " = " + y0) + "."), GP("Point ?", [x0, y0], pt(x0, y0) + ".")],
traps: [TP([y0, x0], "Le point s'écrit (x ; y)."), TP([x0, m1 * x0 - h1], "Calcule y avec la bonne ordonnée à l'origine.")] }); },
() => { const m = pk([2, -2, 3, -3, 0.5, -0.5, 4]), h = nz(-6, 6), x0 = r6(-h / m); if (!Number.isInteger(x0 * 2)) return null; const ax = pk(["x", "y"]);
return ax === "x"
? QP("En quel point la droite " + M("y = " + linT(m, h)) + " coupe-t-elle l'axe des abscisses ?" + PAIR + " (fractions acceptées)", [x0, 0], "Sur l'axe des abscisses, " + M("y = 0") + " : " + M(linT(m, h) + " = 0") + ", " + M("x = " + fT(x0)) + ". Point " + pt(x0, 0) + ".", { ctx: "axe-x", guide: [G("Sur l'axe des abscisses, que vaut " + M("y") + " ?", 0, "0."), G("On résout " + M(linT(m, h) + " = 0") + ". " + M("x") + " = ?", x0, M(fT(x0)) + "."), GP("Point ?", [x0, 0], pt(x0, 0) + ".")], traps: [TP([0, h], "Ça, c'est l'intersection avec l'axe des ordonnées (x = 0)."), TP([-x0, 0], "Attention au signe en isolant x.")] })
: QP("En quel point la droite " + M("y = " + linT(m, h)) + " coupe-t-elle l'axe des ordonnées ?" + PAIR, [0, h], "Sur l'axe des ordonnées, " + M("x = 0") + " : " + M("y = " + h) + ". Point " + pt(0, h) + ".", { ctx: "axe-y", guide: [G("Sur l'axe des ordonnées, que vaut " + M("x") + " ?", 0, "0."), G(M("y") + " ?", h, M(h) + " (l'ordonnée à l'origine)."), GP("Point ?", [0, h], pt(0, h) + ".")], traps: [TP([h, 0], "Sur l'axe vertical, x = 0 : le point est (0 ; " + h + ")."), TP([x0, 0], "Ça, c'est l'intersection avec l'axe des abscisses.")] }); },
() => { const m = nz(-3, 3), h = nz(-5, 5), k = R.int(-6, 6), x0 = r6((k - h) / m); if (!Number.isInteger(x0)) return null;
return QP("La droite " + M("y = " + linT(m, h)) + " coupe la droite horizontale " + M("y = " + k) + " en quel point ?" + PAIR, [x0, k], M(linT(m, h) + " = " + k) + " donne " + M("x = " + x0) + ". Point " + pt(x0, k) + ".",
{ ctx: "horizontale", guide: [G("Sur la droite horizontale, " + M("y = " + k) + ". On résout " + M(linT(m, h) + " = " + k) + " : " + M("x") + " = ?", x0, M(x0) + "."), GP("Point ?", [x0, k], pt(x0, k) + ".")], traps: [TP([k, x0], "Le point s'écrit (x ; y)."), TP([x0, m * k + h], "Sur la droite y = " + k + ", l'ordonnée vaut " + k + ".")] }); },
],
2: [
() => { const a = R.int(10, 40), pa = pk([0.5, 1, 1.5, 2]), b = a + R.int(10, 40), pb = r6(pa - pk([0.25, 0.5, 1])), x0 = r6((b - a) / (pa - pb)); if (pb <= 0 || !Number.isInteger(x0) || x0 > (pa > 1.2 ? 60 : 200)) return null; const y0 = r6(a + pa * x0);
const c = pk([["Location de voiture : offre A, " + M(a) + " CHF plus " + M(N(pa)) + " CHF par km ; offre B, " + M(b) + " CHF plus " + M(N(pb)) + " CHF par km.", "km", "location"], ["Salle de sport : formule A, " + M(a) + " CHF d'inscription plus " + M(N(pa)) + " CHF par séance ; formule B, " + M(b) + " CHF plus " + M(N(pb)) + " CHF par séance.", "séances", "sport"]]);
return QN(c[0] + " Pour combien de " + c[1] + " les deux offres coûtent-elles la même chose ?", x0, M("y = " + N(a) + " + " + N(pa) + "x") + " et " + M("y = " + N(b) + " + " + N(pb) + "x") + " : on égalise, " + M(N(r6(pa - pb)) + "x = " + (b - a)) + ", " + M("x = " + x0) + " (prix commun : " + M(N(y0)) + " CHF).",
{ ctx: "offres-" + c[2], guide: [G("On égalise " + M(N(a) + " + " + N(pa) + "x = " + N(b) + " + " + N(pb) + "x") + ". Après regroupement, coefficient de " + M("x") + " ?", r6(pa - pb), M(N(r6(pa - pb))) + "."), G(M("x") + " = ?", x0, M((b - a) + " \\div " + N(r6(pa - pb)) + " = " + x0) + ".")],
traps: [TR(r6((b + a) / (pa - pb)), "On soustrait les parties fixes : " + b + " − " + a + "."), TR(y0, "C'est le prix commun ; on demande le nombre de " + c[1] + ".")] }); },
() => { const x0 = nz(-3, 3), y0 = nz(-4, 4), m1 = nz(-2, 2), m2 = nz(-3, 3); if (m1 === m2) return null; const h1 = y0 - m1 * x0, h2 = y0 - m2 * x0, ax = x0 - 2, bx = x0 + 1;
return QP("La droite " + M("d") + " passe par " + M("A(" + ax + " \\,;\\, " + (m1 * ax + h1) + ")") + " et " + M("B(" + bx + " \\,;\\, " + (m1 * bx + h1) + ")") + ". Où coupe-t-elle la droite " + M("y = " + linT(m2, h2)) + " ?" + PAIR, [x0, y0], "Équation de " + M("d") + " : " + M("y = " + linT(m1, h1)) + ". On égalise : " + M("x = " + x0) + ", " + M("y = " + y0) + ".",
{ ctx: "deux-points-inter", guide: [GX("Équation de " + M("d") + " (« y = … ») ?", linE(m1, h1), M("y = " + linT(m1, h1)) + "."), G("On égalise : " + M("x") + " = ?", x0, M(x0) + "."), GP("Point ?", [x0, y0], pt(x0, y0) + ".")], traps: [TP([y0, x0], "Le point s'écrit (x ; y).")] }); },
() => { const ax = R.int(-5, 1) * 2, ay = R.int(-4, 2) * 2, bx = ax + pk([2, 4, 6]), by = ay + pk([2, 4, -2, -4]), mx = (ax + bx) / 2, my = (ay + by) / 2, m = (by - ay) / (bx - ax), mp = r6(-1 / m), h = r6(my - mp * mx); if (!isFinite(mp)) return null;
return QX("Soit " + M("A(" + ax + " \\,;\\, " + ay + ")") + " et " + M("B(" + bx + " \\,;\\, " + by + ")") + ". Donne l'équation de la médiatrice de " + M("[AB]") + " (la perpendiculaire à " + M("(AB)") + " qui passe par son milieu)." + Y + " (fractions acceptées)", linE(mp, h), "Milieu " + pt(mx, my) + " ; pente de (AB) " + M(fT(m)) + ", donc pente de la médiatrice " + M(fT(mp)) + " ; " + M("y = " + linT(mp, h)) + ".",
{ ctx: "mediatrice", guide: [GP("Milieu de [AB] ?", [mx, my], pt(mx, my) + " (moyenne des coordonnées)."), G("Pente de (AB) ?", m, M(fT(m)) + "."), G("Pente de la médiatrice (perpendiculaire) ?", mp, M(fT(mp)) + "."), GX("Équation ?", linE(mp, h), M("y = " + linT(mp, h)) + ".")],
traps: [TX(linE(m, r6(my - m * mx)), "La médiatrice est perpendiculaire à (AB) : pente −1/m."), TX(linE(mp, r6(ay - mp * ax)), "Elle passe par le milieu de [AB], pas par A.")] }); },
],
3: [
() => { const m1 = pk([1, 2, 0.5]), h1 = R.int(1, 4), m2 = -pk([1, 2, 0.5]), h2 = R.int(5, 10), x0 = r6((h2 - h1) / (m1 - m2)), y0 = r6(m1 * x0 + h1), xa = r6(-h1 / m1), xb = r6(-h2 / m2), A = r6(Math.abs(xb - xa) * y0 / 2); if (!Number.isInteger(x0 * 2) || y0 <= 0) return null;
return QN("Les droites " + M("y = " + linT(m1, h1)) + " et " + M("y = " + linT(m2, h2)) + " forment avec l'axe des abscisses un triangle. Calcule son aire.", A, "Sommets sur l'axe : " + pt(xa, 0) + " et " + pt(xb, 0) + " (base " + M(N(Math.abs(xb - xa))) + ") ; sommet du haut " + pt(x0, y0) + " (hauteur " + M(N(y0)) + "). Aire " + M("\\frac{" + N(Math.abs(xb - xa)) + " \\cdot " + N(y0) + "}{2} = " + N(A)) + ".",
{ ctx: "aire-triangle", fig: PL([{ f: (x) => m1 * x + h1 }, { f: (x) => m2 * x + h2 }], [], { xr: [-8, 12], yr: [-2, 10] }), guide: [G("Où la première droite coupe-t-elle l'axe des abscisses (" + M("x") + ") ?", xa, M(fT(xa)) + "."), G("Et la seconde ?", xb, M(fT(xb)) + "."), G("Ordonnée du point d'intersection des deux droites (la hauteur) ?", y0, M(N(y0)) + "."), G("Aire ?", A, M("\\frac{\\text{base} \\cdot \\text{hauteur}}{2} = " + N(A)) + ".")],
traps: [TR(r6(Math.abs(xb - xa) * y0), "N'oublie pas de diviser par 2."), TR(r6(Math.abs(xb - xa) * x0 / 2), "La hauteur est l'ordonnée (y) du sommet, pas son abscisse.")] }); },
() => {  const c = pk([["Deux cyclistes", "km/h", "km", "se croisent"], ["Deux randonneurs (l'un à vélo, l'autre à pied)", "km/h", "km", "se rencontrent"]]), v1 = pk([12, 15, 18, 20]), v2 = c[0] === "Deux cyclistes" ? pk([12, 14, 16]) : pk([4, 5, 6]), d = pk([30, 42, 48, 60, 63, 66, 72]), t = r6(d / (v1 + v2)); if (!Number.isInteger(t * 4)) return null;
return QN(c[0] + " partent en même temps de deux villages distants de " + M(d) + " " + c[2] + (c[0] === "Deux cyclistes" ? " et roulent" : " et vont") + " l'un vers l'autre, à " + M(v1) + " et " + M(v2) + " " + c[1] + ". Au bout de combien d'heures " + c[3] + "-ils ? (décimal ou fraction)", t, "Positions " + M("y = " + v1 + "x") + " et " + M("y = " + d + " - " + v2 + "x") + " ; on égalise : " + M((v1 + v2) + "x = " + d) + ", " + M("x = " + fT(t)) + " h.",
{ ctx: "rencontre", guide: [GX("Position du premier (en " + c[2] + " depuis son village) après " + M("x") + " heures : « y = … » ?", v1 + "*x", M("y = " + v1 + "x") + "."), GX("Position du second, mesurée depuis le même village ?", d + "-" + v2 + "*x", M("y = " + d + " - " + v2 + "x") + "."), G("On égalise : " + M("x") + " = ?", t, M(d + " \\div " + (v1 + v2) + " = " + fT(t)) + " h.")],
traps: [TR(r6(d / (v1 - v2)), "Ils vont l'un vers l'autre : la distance diminue de " + v1 + " + " + v2 + " km par heure."), TR(r6(d / v1), "Les deux bougent : il faut égaliser leurs positions.")] }); },
() => { const ax = R.int(-4, 0), ay = R.int(-3, 1), bx = ax + R.int(4, 7), by = ay + pk([-1, 1, 2]), cx = ax + R.int(1, 3), cy = ay + R.int(4, 6), m = (by - ay) / (bx - ax), mp = r6(-1 / m), h = r6(cy - mp * cx); if (by === ay || !Number.isInteger(mp * 2) || !Number.isInteger(h * 2)) return null;
return QX("Dans le triangle " + M("ABC") + " avec " + M("A(" + ax + " \\,;\\, " + ay + ")") + ", " + M("B(" + bx + " \\,;\\, " + by + ")") + " et " + M("C(" + cx + " \\,;\\, " + cy + ")") + ", donne l'équation de la hauteur issue de " + M("C") + " (perpendiculaire à " + M("(AB)") + " passant par " + M("C") + ")." + Y + " (fractions acceptées)", linE(mp, h), "Pente de (AB) " + M(fT(m)) + " ; hauteur : pente " + M(fT(mp)) + ", passe par C : " + M("y = " + linT(mp, h)) + ".",
{ ctx: "hauteur", guide: [G("Pente de (AB) ?", m, M(fT(m)) + "."), G("Pente de la hauteur (perpendiculaire) ?", mp, M(fT(mp)) + "."), G("Avec C, " + M("h") + " = ?", h, M(fT(h)) + "."), GX("Équation ?", linE(mp, h), M("y = " + linT(mp, h)) + ".")],
traps: [TX(linE(m, r6(cy - m * cx)), "La hauteur est perpendiculaire à (AB), pas parallèle."), TX(linE(mp, r6(ay - mp * ax)), "La hauteur issue de C passe par C.")] }); },
],
};


const RF = {
1: [
() => { const a = pk([2, 3, 4, 5, -2, -3]), b = nz(-9, 9), x0 = nz(-6, 6), y = a * x0 + b;
return QN("Soit " + M("f(x) = " + linT(a, b)) + ". Calcule " + M("f^{-1}(" + y + ")") + ".", x0, M("f^{-1}(" + y + ")") + " est le nombre " + M("x") + " tel que " + M("f(x) = " + y) + " : " + M(linT(a, b) + " = " + y) + ", " + M(a + "x = " + (y - b)) + ", " + M("x = " + x0) + ".",
{ ctx: "valeur", guide: [G("On résout " + M(linT(a, b) + " = " + y) + ". D'abord " + M(a + "x") + " = ?", y - b, M(y - b) + "."), G(M("x") + " = ?", x0, M(x0) + ".")],
traps: [TR(a * y + b, "Ça, c'est f(" + y + ") ; la réciproque fait le chemin inverse."), TR(r6((y + b) / a), "On retire " + b + " (opération inverse), puis on divise.")] }); },
() => { const px = R.int(-5, 6), py = R.int(-5, 8); if (px === py) return null;
return QP("Le point " + M("(" + px + " \\,;\\, " + py + ")") + " est sur le graphique de " + M("f") + ". Quel point est sur le graphique de " + M("f^{-1}") + " ?" + PAIR, [py, px], "La réciproque échange les rôles de x et y : " + M("f(" + px + ") = " + py) + " donne " + M("f^{-1}(" + py + ") = " + px) + ". Point " + pt(py, px) + " (symétrique par rapport à la droite " + M("y = x") + ").",
{ ctx: "point", guide: [G(M("f(" + px + ") = " + py) + ", donc " + M("f^{-1}(" + py + ")") + " = ?", px, M(px) + "."), GP("Point du graphique de " + M("f^{-1}") + " ?", [py, px], pt(py, px) + ".")], traps: [TP([px, py], "C'est le point de f ; pour la réciproque, on échange x et y."), TP([-px, -py], "On échange les coordonnées, on ne change pas les signes.")] }); },
() => { const b = nz(-9, 9), k = pk([2, 3, 4, 5, 10]), add = R.rand() < 0.5, e = add ? "x" + sg(b) : k + "x", ex = add ? "x" + (b < 0 ? "+" + -b : "-" + b) : "x/" + k;
return QX("Soit " + M("f(x) = " + e) + ". Quelle est l'expression de " + M("f^{-1}(x)") + " ?", ex, (add ? "f ajoute " + b + " ; la réciproque retire " + b : "f multiplie par " + k + " ; la réciproque divise par " + k) + " : " + M("f^{-1}(x) = " + (add ? "x" + sg(-b) : "\\frac{x}{" + k + "}")) + ".",
{ ctx: "simple", guide: [GX("La réciproque fait l'opération inverse. " + M("f^{-1}(x)") + " = ?", ex, M(add ? "x" + sg(-b) : "\\frac{x}{" + k + "}") + ".")], traps: [TX(add ? "x" + (b < 0 ? "-" + -b : "+" + b) : k + "*x", "C'est f elle-même."), TX(add ? "-x" + (b < 0 ? "-" + -b : "+" + b) : "1/(" + k + "*x)", "Réciproque ≠ opposé ni inverse : on défait l'opération.")] }); },
],
2: [
() => { const a = pk([2, 3, 4, 5, -2, -4]), b = nz(-8, 8), ex = linE(1 / a, -b / a);
return QX("Soit " + M("f(x) = " + linT(a, b)) + ". Donne l'expression de " + M("f^{-1}(x)") + ". (fractions acceptées)", ex, M("y = " + linT(a, b)) + " ⇔ " + M("x = \\frac{y" + sg(-b) + "}{" + a + "}") + ". En renommant : " + M("f^{-1}(x) = " + linT(1 / a, -b / a)) + ".",
{ ctx: "expression", guide: [GX("On écrit " + M("y = " + linT(a, b)) + " et on isole " + M("x") + ". Après avoir retiré " + M(b) + " : " + M(a + "x") + " = ?", "y" + (b < 0 ? "+" + -b : "-" + b), M("y" + sg(-b)) + "."), GX("On divise par " + M(a) + " et on renomme " + M("y") + " en " + M("x") + " : " + M("f^{-1}(x)") + " = ?", ex, M(linT(1 / a, -b / a)) + ".")],
traps: [TX(linE(1 / a, b), "On retire " + b + " AVANT de diviser : le terme constant est aussi divisé par " + a + "."), TX(linE(-a, -b), "La réciproque n'est pas l'opposée."), TX("1/(" + linE(a, b) + ")", "La réciproque n'est pas 1/f.")] }); },
() => { const F = pk([50, 59, 68, 77, 86, 95, 104, 14, 23, 32]), C = r6((F - 32) / 1.8), ask = pk(["valeur", "expr"]);
return ask === "valeur"
? QN("Pour convertir des degrés Celsius en degrés Fahrenheit, on utilise " + M("F(c) = 1{,}8c + 32") + ". Quelle température en °C correspond à " + M(F) + " °F ?", C, "On utilise la réciproque : " + M("1{,}8c + 32 = " + F) + ", " + M("1{,}8c = " + (F - 32)) + ", " + M("c = " + N(C)) + " °C.", { ctx: "fahrenheit", guide: [G("On résout " + M("1{,}8c + 32 = " + F) + ". " + M("1{,}8c") + " = ?", F - 32, M(F - 32) + "."), G(M("c") + " = ?", C, M((F - 32) + " \\div 1{,}8 = " + N(C)) + ".")], traps: [TR(r6(1.8 * F + 32), "Ça convertit dans l'autre sens."), TR(r6(F / 1.8 - 32), "On retire 32 d'abord, puis on divise par 1,8.")] })
: QX("Pour convertir des °C en °F, on utilise " + M("F(c) = 1{,}8c + 32") + ". Donne la fonction réciproque " + M("c(F)") + " qui convertit des °F en °C, en écrivant la variable " + M("x") + " à la place de " + M("F") + ".", "(x-32)/1.8", M("c = \\frac{F - 32}{1{,}8}") + ", soit " + M("c(x) = \\frac{x - 32}{1{,}8}") + ".", { ctx: "fahrenheit-expr", guide: [GX("On retire 32 : " + M("1{,}8c") + " = ? (en fonction de " + M("x") + ")", "x-32", M("x - 32") + "."), GX("On divise par 1,8 : " + M("c(x)") + " = ?", "(x-32)/1.8", M("\\frac{x - 32}{1{,}8}") + ".")], traps: [TX("x/1.8-32", "On retire 32 d'abord, puis on divise."), TX("1.8*x+32", "C'est la fonction de départ.")] }); },
() => { const a = pk([2, 4, -2, 0.5]), b = nz(-6, 6), v = r6(-b / a);
return QN("Le graphique de " + M("f^{-1}") + " est le symétrique de celui de " + M("f(x) = " + linT(a, b)) + " par rapport à la droite " + M("y = x") + ". En quelle ordonnée " + M("f^{-1}") + " coupe-t-elle l'axe vertical ? (fraction acceptée)", v, M("f") + " coupe l'axe horizontal en " + M("x = " + fT(v)) + " (" + M(linT(a, b) + " = 0") + "). Par symétrie, " + M("f^{-1}") + " coupe l'axe vertical en " + M(fT(v)) + ". (Ou : " + M("f^{-1}(0)") + " est la solution de " + M("f(x) = 0") + ".)",
{ ctx: "symetrie", fig: PL([{ f: (x) => a * x + b }, { f: (x) => x, dash: true }]), guide: [G("Où " + M("f") + " coupe-t-elle l'axe horizontal (" + M("f(x) = 0") + ") ?", v, M(fT(v)) + "."), G("La symétrie par rapport à " + M("y = x") + " échange les axes. Ordonnée cherchée ?", v, M(fT(v)) + ".")],
traps: [TR(b, "C'est l'ordonnée à l'origine de f, pas de sa réciproque."), TR(-b, "On échange les rôles de x et y : il faut résoudre f(x) = 0.")] }); },
],
3: [
() => { const base = pk([5, 6, 6.5, 7]), pkm = pk([2.2, 2.5, 2.8, 3]), km = R.int(4, 25), tot = r6(base + pkm * km);
return QN("Un taxi coûte " + M("p(x) = " + N(pkm) + "x + " + N(base)) + " CHF pour " + M("x") + " km. Une course a coûté " + M(C(tot)) + " CHF. Combien de km ont été parcourus ?", km, "Réciproque : " + M("x = \\frac{p - " + N(base) + "}{" + N(pkm) + "}") + " ; " + M("\\frac{" + C(tot) + " - " + N(base) + "}{" + N(pkm) + "} = " + km) + " km.",
{ ctx: "taxi", guide: [G("On retire la prise en charge : " + M(C(tot) + " - " + N(base)) + " = ?", r6(tot - base), M(N(r6(tot - base))) + " CHF."), G("On divise par " + M(N(pkm)) + " : nombre de km ?", km, M(km) + " km.")],
traps: [TR(r6(tot / pkm), "Retire d'abord la prise en charge."), TR(r6(pkm * tot + base), "On cherche les km à partir du prix : chemin inverse.")] }); },
() => { const a = pk([2, 3, 4, -2, -3]), b = nz(-6, 6), x1 = R.int(1, 3), x2 = x1 + R.int(1, 3), y1 = a * x1 + b, y2 = a * x2 + b; if ([0, 1, -1].includes(b)) return null;
return QN("La fonction " + M("f") + " est affine. On sait que " + M("f(" + x1 + ") = " + y1) + " et que " + M("f^{-1}(" + y2 + ") = " + x2) + ". Que vaut " + M("f(0)") + " ?", b, M("f^{-1}(" + y2 + ") = " + x2) + " signifie " + M("f(" + x2 + ") = " + y2) + ". Pente " + M("\\frac{" + y2 + " - " + pT(y1) + "}{" + x2 + " - " + x1 + "} = " + a) + " ; " + M("f(0) = " + y1 + " - " + pT(a) + " \\cdot " + x1 + " = " + b) + ".",
{ ctx: "reconstruire", guide: [G(M("f^{-1}(" + y2 + ") = " + x2) + " signifie " + M("f(?) = " + y2) + ". Quel nombre a pour image " + M(y2) + " ?", x2, M(x2) + "."), G("Pente de " + M("f") + " ?", a, M("\\frac{" + (y2 - y1) + "}{" + (x2 - x1) + "} = " + a) + "."), G(M("f(0)") + " = ?", b, M(y1 + " - " + pT(a) + " \\cdot " + x1 + " = " + b) + ".")],
traps: [TR(y1 - a * x2, "On repart d'un point connu : f(0) = f(" + x1 + ") − " + x1 + " · pente."), TR(r6(b + a), "f(0) est l'ordonnée à l'origine.")] }); },
() => { const a = pk([2, 3, -1, -2, 0.5]), b = nz(-6, 6), x0 = r6(b / (1 - a)); if (!Number.isInteger(x0 * 2)) return null;
return QP("Les graphiques de " + M("f(x) = " + linT(a, b)) + " et de " + M("f^{-1}") + " se coupent sur la droite " + M("y = x") + ". Donne leur point d'intersection." + PAIR + " (fractions acceptées)", [x0, x0], "Sur " + M("y = x") + " : " + M(linT(a, b) + " = x") + ", " + M(fT(r6(1 - a)) + "x = " + b) + ", " + M("x = " + fT(x0)) + ". Point " + pt(x0, x0) + ".",
{ ctx: "intersection-y=x", guide: [G("On résout " + M(linT(a, b) + " = x") + ". " + M("x") + " = ?", x0, M(fT(x0)) + "."), GP("Point (sur " + M("y = x") + ") ?", [x0, x0], pt(x0, x0) + ".")], traps: [TP([x0, -x0], "Sur la droite y = x, les deux coordonnées sont égales."), TP([-x0, -x0], "Attention au signe en isolant x.")] }); },
],
};


const D2R = Math.PI / 180, cl = (v) => (Math.abs(v - Math.round(v * 2) / 2) < 1e-12 ? Math.round(v * 2) / 2 : v), sinD = (a) => cl(Math.sin(a * D2R)), cosD = (a) => cl(Math.cos(a * D2R)), tanD = (a) => cl(Math.tan(a * D2R));
const QR = (q, value, sol, o) => mk(q, { kind: "value", value, radical: true }, sol, o);
const QRd = (q, value, sol, round, o) => mk(q, { kind: "value", value, round }, sol, o);
const GR = (ask, value, sol) => ({ ask, spec: { kind: "value", value, radical: true }, sol });
const Gd = (ask, value, sol, round) => ({ ask, spec: { kind: "value", value, round }, sol });
const uniq = (vals) => vals.filter((v, i) => vals.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
const QSet = (q, vals, sol, o) => mk(q, { kind: "set", values: uniq(vals) }, sol, o);
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: uniq(vals) }, sol });
const TSet = (vals, m) => ({ spec: { kind: "set", values: uniq(vals) }, m });

const EXA = { 0: ["0", "0"], 30: ["\\frac{1}{2}", "1/2"], 45: ["\\frac{\\sqrt{2}}{2}", "√2/2"], 60: ["\\frac{\\sqrt{3}}{2}", "√3/2"], 90: ["1", "1"] };
const exT = (v) => { const a = Math.abs(v), s = v < 0 ? "-" : ""; const k = Object.keys(EXA).find((d) => Math.abs(sinD(+d) - a) < 1e-6); return k === undefined ? N(v) : s + EXA[k][0]; };
const exE = (v) => { const a = Math.abs(v), s = v < 0 ? "-" : ""; const k = Object.keys(EXA).find((d) => Math.abs(sinD(+d) - a) < 1e-6); return k === undefined ? fS(v) : s + EXA[k][1]; };
const ref = (a) => { a = ((a % 360) + 360) % 360; return a <= 90 ? a : a <= 180 ? 180 - a : a <= 270 ? a - 180 : 360 - a; };
const quad = (a) => (a < 90 ? 1 : a < 180 ? 2 : a < 270 ? 3 : 4);
const radTeX = (deg) => { const g = gcd(deg, 180), n = deg / g, d = 180 / g; if (n === 0) return "0"; const num = (n === 1 ? "" : n) + "\\pi"; return d === 1 ? num : "\\frac{" + num + "}{" + d + "}"; };
const radE = (deg) => { const g = gcd(deg, 180), n = deg / g, d = 180 / g; return (n === 1 ? "" : n) + "π" + (d === 1 ? "" : "/" + d); };
const NICE = [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330];


const TC = {
1: [
() => { const deg = pk([30, 45, 60, 90, 120, 135, 150, 180, 210, 240, 270, 300, 315, 330, 360]), v = deg * D2R, f = deg / 180;
return mk("Convertis " + M(deg + "°") + " en radians (valeur exacte, avec " + M("\\pi") + ").", { kind: "value", value: v }, M(deg + "° = " + deg + " \\cdot \\frac{\\pi}{180} = " + radTeX(deg)) + " rad.",
{ ctx: "deg-rad", canon: radE(deg), guide: [G(M("180° = \\pi") + " rad. Quelle fraction de 180° vaut " + M(deg + "°") + " ? (fraction)", f, M("\\frac{" + deg + "}{180} = " + fT(f)) + "."), G("En radians (avec π) ?", v, M(radTeX(deg)) + ".")],
traps: [TR(deg * Math.PI / 360, "180° = π (et non 360° = π)."), TR(180 / deg * Math.PI, "On multiplie par π/180 : " + deg + "/180, pas 180/" + deg + "."), TR(deg / 180, "N'oublie pas π.")] }); },
() => { const deg = pk([30, 45, 60, 90, 120, 135, 150, 210, 240, 270, 300, 330]);
return QN("Convertis " + M(radTeX(deg)) + " radians en degrés.", deg, M("\\pi = 180°") + " : " + M(radTeX(deg) + " = " + deg + "°") + ".",
{ ctx: "rad-deg", guide: [G("On remplace " + M("\\pi") + " par " + M("180°") + ". Résultat ?", deg, M(deg + "°") + ".")], traps: [TR(deg / 2, "π vaut 180°, pas 360°."), TR(r6(deg * D2R), "On demande des degrés.")] }); },
() => { const deg = pk([20, 75, 110, 160, 200, 250, 290, 340, 130, 225, 315, 95]), q = quad(deg);
return QN("Dans quel quadrant du cercle trigonométrique se trouve l'angle " + M(deg + "°") + " ? (donne son numéro)", q, "Quadrants : 1 de 0° à 90°, 2 de 90° à 180°, 3 de 180° à 270°, 4 de 270° à 360°. " + M(deg + "°") + " est dans le quadrant " + q + " ; donc " + M("\\sin") + " est " + (q <= 2 ? "positif" : "négatif") + " et " + M("\\cos") + " " + (q === 1 || q === 4 ? "positif" : "négatif") + ".",
{ ctx: "quadrant", guide: [G("Combien de fois 90° tient-il entièrement dans " + M(deg + "°") + " ?", Math.floor(deg / 90), M(Math.floor(deg / 90)) + " fois."), G("Quadrant ?", q, "Le quadrant " + q + ".")], traps: [TR(q === 4 ? 1 : q + 1, "Compte à partir de 0°, dans le sens inverse des aiguilles d'une montre."), TR(Math.ceil(deg / 100), "Les quadrants se comptent de 90° en 90°.")] }); },
],
2: [
() => { const deg = pk(NICE.filter((a) => a <= 180)), fn = pk(["sin", "cos"]), v = fn === "sin" ? sinD(deg) : cosD(deg), r = ref(deg); if (Math.abs(v) < 1e-9) return null;
return QR("Donne la valeur exacte de " + M("\\" + fn + " " + deg + "°") + ".", v, "Angle de référence " + M(r + "°") + " ; dans le quadrant " + quad(deg) + ", " + M("\\" + fn) + " est " + (v > 0 ? "positif" : "négatif") + " : " + M("\\" + fn + " " + deg + "° = " + exT(v)) + ".",
{ ctx: fn + "-exact", canon: exE(v), fig: FIG.unitCircle(deg), guide: [G("Angle de référence (l'angle aigu avec l'axe horizontal) ?", r, M(r + "°") + "."), GR("Valeur pour l'angle de référence, " + M("\\" + fn + " " + r + "°") + " ?", Math.abs(v), M(exT(Math.abs(v))) + "."), GR("Avec le signe du quadrant : " + M("\\" + fn + " " + deg + "°") + " = ?", v, M(exT(v)) + ".")],
traps: [TR(-v, "Vérifie le signe : dans le quadrant " + quad(deg) + ", " + fn + " est " + (v > 0 ? "positif." : "négatif.")), TR(fn === "sin" ? cosD(deg) : sinD(deg), "Ne confonds pas sinus (ordonnée) et cosinus (abscisse).")] }); },
() => { const deg = pk([120, 135, 150, 210, 225, 240, 300, 315, 330]), x = cosD(deg), y = sinD(deg);
return QP("Donne les coordonnées exactes du point du cercle trigonométrique associé à " + M(deg + "°") + "." + PAIR, [x, y], "Le point est " + M("(\\cos " + deg + "° \\,;\\, \\sin " + deg + "°) = (" + exT(x) + " \\,;\\, " + exT(y) + ")") + ".",
{ ctx: "coordonnees", canon: exE(x) + " ; " + exE(y), fig: FIG.unitCircle(deg), guide: [GR("Abscisse = " + M("\\cos " + deg + "°") + " ?", x, M(exT(x)) + "."), GR("Ordonnée = " + M("\\sin " + deg + "°") + " ?", y, M(exT(y)) + "."), GP("Point ?", [x, y], M("(" + exT(x) + " \\,;\\, " + exT(y) + ")") + ".")],
traps: [TP([y, x], "L'abscisse est le cosinus, l'ordonnée le sinus."), TP([Math.abs(x), Math.abs(y)], "Attention aux signes selon le quadrant.")] }); },
() => { const r = pk([30, 45, 60]), fn = pk(["sin", "cos"]), lo = fn === "sin" ? 90 : 270, deg = fn === "sin" ? 180 - r : 360 - r, v = fn === "sin" ? sinD(r) : cosD(r);
return QN("Quel angle " + M("\\alpha") + " compris entre " + M(lo + "°") + " et " + M((lo + 90) + "°") + " vérifie " + M("\\" + fn + " \\alpha = " + exT(v)) + " ?", deg, "Angle de référence " + M(r + "°") + " (car " + M("\\" + fn + " " + r + "° = " + exT(v)) + "). Dans ce quadrant : " + M("\\alpha = " + (fn === "sin" ? "180° - " : "360° - ") + r + "° = " + deg + "°") + ".",
{ ctx: "angle-" + fn, guide: [G("Quel angle aigu a pour " + fn + " " + M(exT(v)) + " ?", r, M(r + "°") + "."), G("Dans le quadrant demandé : " + M("\\alpha") + " = ?", deg, M(deg + "°") + ".")], traps: [TR(r, "On cherche l'angle entre " + lo + "° et " + (lo + 90) + "°, pas l'angle aigu."), TR(lo + r, fn === "sin" ? "sin(180° − α) = sin α : c'est 180° − " + r + "°." : "cos(360° − α) = cos α : c'est 360° − " + r + "°.")] }); },
],
3: [
() => { const deg = pk([30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330]), v = tanD(deg);
return QR("Donne la valeur exacte de " + M("\\tan " + deg + "°") + ".", v, M("\\tan = \\frac{\\sin}{\\cos}") + " ; angle de référence " + M(ref(deg) + "°") + ", " + M("\\tan " + ref(deg) + "° = " + { 30: "\\frac{\\sqrt{3}}{3}", 45: "1", 60: "\\sqrt{3}" }[ref(deg)]) + " ; signe : " + (v > 0 ? "positif" : "négatif") + " dans le quadrant " + quad(deg) + ", donc " + M("\\tan " + deg + "° = " + (v < 0 ? "-" : "") + { 30: "\\frac{\\sqrt{3}}{3}", 45: "1", 60: "\\sqrt{3}" }[ref(deg)]) + ".",
{ ctx: "tan-exact", canon: (v < 0 ? "-" : "") + { 30: "√3/3", 45: "1", 60: "√3" }[ref(deg)], guide: [G("Angle de référence ?", ref(deg), M(ref(deg) + "°") + "."), GR(M("\\tan") + " de l'angle de référence ?", Math.abs(v), M({ 30: "\\frac{\\sqrt{3}}{3}", 45: "1", 60: "\\sqrt{3}" }[ref(deg)]) + "."), GR("Avec le signe : " + M("\\tan " + deg + "°") + " = ?", v, M((v < 0 ? "-" : "") + { 30: "\\frac{\\sqrt{3}}{3}", 45: "1", 60: "\\sqrt{3}" }[ref(deg)]) + ".")],
traps: [TR(-v, "Tangente positive dans les quadrants 1 et 3, négative dans 2 et 4."), TR(r6(1 / v), "tan = sin/cos, pas cos/sin.")] }); },
() => { const deg = pk([150, 120, 135, 210, 240, 300, 330, 225, 315]), x = cosD(deg), y = sinD(deg);
return QP("Donne les coordonnées exactes du point du cercle trigonométrique associé à l'angle " + M(radTeX(deg)) + " (en radians)." + PAIR, [x, y], M(radTeX(deg) + " = " + deg + "°") + " ; point " + M("(" + exT(x) + " \\,;\\, " + exT(y) + ")") + ".",
{ ctx: "coord-rad", canon: exE(x) + " ; " + exE(y), guide: [G("Angle en degrés ?", deg, M(deg + "°") + "."), GR(M("\\cos") + " ?", x, M(exT(x)) + "."), GR(M("\\sin") + " ?", y, M(exT(y)) + "."), GP("Point ?", [x, y], M("(" + exT(x) + " \\,;\\, " + exT(y) + ")") + ".")],
traps: [TP([y, x], "(cos ; sin) : l'abscisse est le cosinus."), TP([-x, y], "Vérifie le signe de l'abscisse dans ce quadrant.")] }); },
() => { const a = pk([30, 45, 60, 100, 135, 200, 250, 310]), k = pk([1, 2, -1]), deg = a + 360 * k;
return QN("Quel angle compris entre " + M("0°") + " et " + M("360°") + " a le même point sur le cercle trigonométrique que " + M(deg + "°") + " ?", a, "On " + (k > 0 ? "retire" : "ajoute") + " " + Math.abs(k) + " tour" + (Math.abs(k) > 1 ? "s" : "") + " de 360° : " + M(deg + (k > 0 ? " - " : " + ") + Math.abs(k) * 360 + " = " + a + "°") + ".",
{ ctx: "tours", guide: [G("Combien de tours complets de 360° faut-il " + (k > 0 ? "retirer" : "ajouter") + " ?", Math.abs(k), Math.abs(k) + "."), G("Angle entre 0° et 360° ?", a, M(a + "°") + ".")], traps: [TR(((deg % 180) + 180) % 180, "Un tour complet fait 360°, pas 180°."), TR(Math.abs(deg) - 360, "Pour un angle négatif, on ajoute 360°.")] }); },
],
};


const sinTxt = (a, f, b, d) => (a === 1 ? "" : a === -1 ? "-" : N(a)) + "\\" + f + "(" + (b === 1 ? "" : N(b)) + "x)" + (d ? sg(d) : "");
const TF = {
1: [
() => { const a = pk([1, 2, 3, 4, 0.5]), d = R.int(-3, 3), f = pk(["sin", "cos"]), ask = pk(["max", "min"]), v = ask === "max" ? d + a : d - a; if ([0, 1, -1].includes(v)) return null;
return QN("Quelle est la valeur " + (ask === "max" ? "maximale" : "minimale") + " de " + M("f(x) = " + sinTxt(a, f, 1, d)) + " ?", v, M("\\" + f + "(x)") + " varie entre −1 et 1, donc " + M("f") + " varie entre " + M(N(d - a)) + " et " + M(N(d + a)) + ".",
{ ctx: "extremum", guide: [G("Valeur " + (ask === "max" ? "maximale" : "minimale") + " de " + M("\\" + f + "(x)") + " ?", ask === "max" ? 1 : -1, ask === "max" ? "1." : "−1."), G("Donc " + M("f") + " vaut au " + (ask === "max" ? "maximum" : "minimum") + " ?", v, M(N(a) + " \\cdot " + (ask === "max" ? "1" : "(-1)") + sg(d) + " = " + N(v)) + ".")],
traps: [TR(ask === "max" ? a : -a, "N'oublie pas le décalage vertical " + d + "."), TR(ask === "max" ? d - a : d + a, ask === "max" ? "Le maximum, c'est d + a." : "Le minimum, c'est d − a.")] }); },
() => { const a = pk([2, 3, 4, 5, 0.5, 1.5]), d = R.int(-4, 4), b = pk([1, 2, 3]), f = pk(["sin", "cos"]);
return QN("Quelle est l'amplitude de " + M("f(x) = " + sinTxt(a, f, b, d)) + " ?", a, "L'amplitude est le coefficient devant " + M("\\" + f) + " (en valeur absolue) : " + M(N(a)) + ". La courbe monte jusqu'à " + M(N(d + a)) + " et descend jusqu'à " + M(N(d - a)) + ".",
{ ctx: "amplitude", guide: [G("Maximum de " + M("f") + " ?", d + a, M(N(d + a)) + "."), G("Minimum de " + M("f") + " ?", d - a, M(N(d - a)) + "."), G("Amplitude = (max − min) ÷ 2 ?", a, M(N(a)) + ".")], traps: [TR(2 * a, "L'amplitude est la moitié de l'écart entre max et min."), TR(d, "d décale la courbe ; il ne change pas l'amplitude."), TR(b, "b agit sur la période, pas sur l'amplitude.")] }); },
() => { const f = pk(["sin", "cos"]), a = pk([2, 3, 4]), ask = pk(["min", "max"]), neg = R.rand() < 0.3, x = f === "sin" ? ((ask === "max") !== neg ? 90 : 270) : ((ask === "max") !== neg ? 360 : 180), xx = x === 360 ? 0 : x;
if (xx === 0) return null;
return QN("Sur l'intervalle " + M("0° \\le x < 360°") + ", en quel " + M("x") + " la fonction " + M("f(x) = " + (neg ? "-" : "") + a + "\\" + f + "(x)") + " atteint-elle son " + (ask === "max" ? "maximum" : "minimum") + " ? (en degrés)", xx, M("\\" + f + "(x)") + " vaut " + (((ask === "max") !== neg) ? "1" : "−1") + " en " + M(xx + "°") + (neg ? " ; avec le signe moins, le " + (ask === "max" ? "maximum de f correspond au minimum" : "minimum de f correspond au maximum") + " de " + M("\\" + f) : "") + ".",
{ ctx: "position-" + ask, guide: [G("Pour le " + (ask === "max" ? "maximum" : "minimum") + " de " + M("f") + ", " + M("\\" + f + "(x)") + " doit valoir 1 ou −1 ?", ((ask === "max") !== neg) ? 1 : -1, neg ? "Avec le signe moins, c'est l'inverse." : "Le coefficient " + a + " est positif."), G("En quel " + M("x") + " (entre 0° et 360°) ?", xx, M(xx + "°") + ".")],
traps: [TR(f === "sin" ? (xx === 90 ? 270 : 90) : (xx === 0 ? 180 : 0), "Maximum de " + f + " : 1 ; minimum : −1. Vérifie aussi le signe devant."), TR(f === "sin" ? (xx === 90 ? 0 : 180) : (xx === 0 ? 90 : 270), f === "sin" ? "Le sinus vaut 1 en 90° et −1 en 270°." : "Le cosinus vaut 1 en 0° et −1 en 180°.")] }); },
],
2: [
() => { const b = pk([2, 3, 4, 6, 0.5]), f = pk(["sin", "cos"]), a = pk([1, 2, 3]), per = r6(360 / b);
return QN("Quelle est la période (en degrés) de " + M("f(x) = " + sinTxt(a, f, b, 0)) + " ?", per, "La période de " + M("\\" + f + "(x)") + " est 360° ; avec " + M(N(b) + "x") + ", la courbe va " + N(b) + " fois plus vite : " + M("\\frac{360°}{" + N(b) + "} = " + N(per) + "°") + ".",
{ ctx: "periode-deg", guide: [G("Période de " + M("\\" + f + "(x)") + " (en degrés) ?", 360, "360°."), G("On divise par le coefficient de " + M("x") + " : période ?", per, M(N(per) + "°") + ".")], traps: [TR(360 * b, "Avec bx, la courbe va plus vite : on divise par b."), TR(r6(360 / a), "C'est le coefficient de x (b) qui change la période, pas celui devant " + f + ".")] }); },
() => { const b = pk([2, 3, 4, 0.5]), f = pk(["sin", "cos"]), per = 2 * Math.PI / b;
return mk("Quelle est la période de " + M("f(x) = \\" + f + "(" + N(b) + "x)") + " (x en radians) ? (valeur exacte, avec " + M("\\pi") + ")", { kind: "value", value: per }, "Période de " + M("\\" + f) + " : " + M("2\\pi") + " ; avec " + M(N(b) + "x") + " : " + M("\\frac{2\\pi}{" + N(b) + "}") + ".",
{ ctx: "periode-rad", canon: b === 0.5 ? "4π" : b === 2 ? "π" : "2π/" + b, guide: [G("Période de " + M("\\" + f + "(x)") + " en radians ? (avec π)", 2 * Math.PI, M("2\\pi") + "."), G("Divisée par " + M(N(b)) + " ?", per, M("\\frac{2\\pi}{" + N(b) + "}") + ".")], traps: [TR(r6(2 * Math.PI * b), "On divise par b, on ne multiplie pas."), TR(r6(Math.PI / b), "La période de sin et cos est 2π (pas π).")] }); },
() => { const a = pk([2, 3, 4]), d = R.int(-3, 3), x = pk([30, 90, 150, 270, 0, 180]), f = pk(["sin", "cos"]), base = f === "sin" ? sinD(x) : cosD(x), v = r6(a * base + d); if (!Number.isInteger(v * 2) || v === 0 || v === 1) return null;
return QN("Soit " + M("f(x) = " + sinTxt(a, f, 1, d)) + " (x en degrés). Calcule " + M("f(" + x + "°)") + ".", v, M("\\" + f + " " + x + "° = " + exT(base)) + " ; " + M("f(" + x + "°) = " + a + " \\cdot " + pT(base) + sg(d) + " = " + N(v)) + ".",
{ ctx: "image", guide: [G(M("\\" + f + " " + x + "°") + " = ?", base, M(exT(base)) + "."), G(M("f(" + x + "°)") + " = ?", v, M(N(v)) + ".")], traps: [TR(r6(a * base), "Ajoute " + d + "."), TR(r6(a * (f === "sin" ? cosD(x) : sinD(x)) + d), "Attention : " + f + ", pas " + (f === "sin" ? "cos" : "sin") + ".")] }); },
],
3: [
() => { const M2 = R.int(3, 9), m = M2 - 2 * R.int(1, 4), a = (M2 - m) / 2, d = (M2 + m) / 2, ask = pk(["a", "d"]);
return QN("Une fonction " + M("f(x) = a\\sin(x) + d") + " (avec " + M("a > 0") + ") a pour maximum " + M(M2) + " et pour minimum " + M(m) + ". Que vaut " + M(ask) + " ?", ask === "a" ? a : d, "Amplitude " + M("a = \\frac{" + M2 + " - " + pT(m) + "}{2} = " + N(a)) + " ; milieu " + M("d = \\frac{" + M2 + " + " + pT(m) + "}{2} = " + N(d)) + ".",
{ ctx: "max-min-" + ask, guide: [G("Écart entre le maximum et le minimum ?", M2 - m, M(M2 - m) + "."), G(ask === "a" ? "L'amplitude en est la moitié : " + M("a") + " = ?" : "Le milieu " + M("d = \\frac{\\max + \\min}{2}") + " = ?", ask === "a" ? a : d, M(N(ask === "a" ? a : d)) + ".")], traps: [TR(ask === "a" ? M2 - m : M2, ask === "a" ? "L'amplitude est la moitié de l'écart." : "d est le milieu entre max et min."), TR(ask === "a" ? d : a, ask === "a" ? "Ça, c'est d (le milieu)." : "Ça, c'est a (l'amplitude).")] }); },
() => { const b = pk([2, 3, 4]), f = "sin", n = 2 * b + 1;
return QN("Combien de fois la courbe de " + M("f(x) = \\sin(" + b + "x)") + " coupe-t-elle l'axe des abscisses pour " + M("0° \\le x \\le 360°") + " ?", n, "Période " + M("\\frac{360°}{" + b + "} = " + 360 / b + "°") + " : il y a " + b + " périodes complètes, chacune coupe l'axe 2 fois, plus le point final en 360° : " + M("2 \\cdot " + b + " + 1 = " + n) + ".",
{ ctx: "zeros", guide: [G("Période (en degrés) ?", 360 / b, M(360 / b + "°") + "."), G("Nombre de périodes entre 0° et 360° ?", b, M(b) + "."), G("Nombre de zéros (2 par période, plus x = 360°) ?", n, M(n) + ".")], traps: [TR(2 * b, "Compte aussi x = 360° (sin(" + b + " · 360°) = 0)."), TR(3, "Avec " + b + "x, la courbe oscille " + b + " fois plus vite.")] }); },
() => { const a = pk([2, 3]), b = pk([2, 3, 6]), f = pk(["sin", "cos"]), d = R.int(-2, 2), x0 = f === "sin" ? 90 / b : 0;
if (f === "cos") { const x1 = 180 / b; return QN("En quel plus petit " + M("x > 0") + " (en degrés) la fonction " + M("f(x) = " + sinTxt(a, "cos", b, d)) + " atteint-elle son minimum ?", x1, M("\\cos") + " est minimal (−1) quand l'angle vaut 180° : " + M(b + "x = 180°") + ", " + M("x = " + N(x1) + "°") + ".", { ctx: "min-cos", guide: [G("Pour quel angle " + M("\\cos") + " vaut-il −1 (le plus petit positif) ?", 180, "180°."), G(M(b + "x = 180°") + " : " + M("x") + " = ?", x1, M(N(x1) + "°") + ".")], traps: [TR(180, "L'angle est " + b + "x : il faut diviser par " + b + "."), TR(360 / b, "Ça, c'est la période (le cos revient à son maximum).")] }); }
return QN("En quel plus petit " + M("x > 0") + " (en degrés) la fonction " + M("f(x) = " + sinTxt(a, "sin", b, d)) + " atteint-elle son maximum ?", x0, M("\\sin") + " est maximal (1) quand l'angle vaut 90° : " + M(b + "x = 90°") + ", " + M("x = " + N(x0) + "°") + ".",
{ ctx: "max-sin", guide: [G("Pour quel angle " + M("\\sin") + " vaut-il 1 (le plus petit positif) ?", 90, "90°."), G(M(b + "x = 90°") + " : " + M("x") + " = ?", x0, M(N(x0) + "°") + ".")], traps: [TR(90, "L'angle est " + b + "x : il faut diviser par " + b + "."), TR(90 * b, "On divise par " + b + ", on ne multiplie pas.")] }); },
],
};


const TRI = (lab) => FIG.anyTriangle(lab);
const SL = {
1: [
() => { const al = R.int(35, 80), be = R.int(30, 75), a = R.int(5, 15); if (al + be >= 160) return null; const b = r6(a * Math.sin(be * D2R) / Math.sin(al * D2R)), br = Math.round(b * 100) / 100;
return QRd("Dans le triangle " + M("ABC") + ", " + M("a = " + a) + " cm, " + M("\\alpha = " + al + "°") + " et " + M("\\beta = " + be + "°") + ". Calcule " + M("b") + " (au centième, en cm).", b, "Théorème du sinus : " + M("\\frac{b}{\\sin \\beta} = \\frac{a}{\\sin \\alpha}") + ", " + M("b = \\frac{" + a + " \\cdot \\sin " + be + "°}{\\sin " + al + "°} \\approx " + N(br)) + " cm.", 0.01,
{ ctx: "sinus-cote", fig: TRI(["a = " + a, "b = ?", "", "α = " + al + "°", "A"]), guide: [Gd("Rapport " + M("\\frac{a}{\\sin \\alpha} = \\frac{" + a + "}{\\sin " + al + "°}") + " ≈ ? (au centième)", r6(a / Math.sin(al * D2R)), M("\\approx " + N(Math.round(a / Math.sin(al * D2R) * 100) / 100)) + ".", 0.01), Gd(M("b = \\frac{a}{\\sin\\alpha} \\cdot \\sin \\beta") + " ≈ ?", b, M("\\approx " + N(br)) + " cm.", 0.01)],
traps: [TR(r6(a * Math.sin(al * D2R) / Math.sin(be * D2R)), "b est en face de β : b = a · sin β ÷ sin α (et non l'inverse)."), TR(r6(a * be / al), "On utilise les sinus des angles, pas les angles eux-mêmes.")] }); },
() => { const al = R.int(40, 80), be = R.int(30, 70), c = R.int(6, 15); if (al + be >= 160) return null; const ga = 180 - al - be, a = r6(c * Math.sin(al * D2R) / Math.sin(ga * D2R));
return QRd("Dans le triangle " + M("ABC") + ", " + M("c = " + c) + " cm, " + M("\\alpha = " + al + "°") + " et " + M("\\beta = " + be + "°") + ". Calcule " + M("a") + " (au centième, en cm).", a, M("\\gamma = 180° - " + al + "° - " + be + "° = " + ga + "°") + " ; " + M("a = \\frac{" + c + " \\cdot \\sin " + al + "°}{\\sin " + ga + "°} \\approx " + N(Math.round(a * 100) / 100)) + " cm.", 0.01,
{ ctx: "troisieme-angle", fig: TRI(["a = ?", "", "c = " + c, "α = " + al + "°, β = " + be + "°", "A"]), guide: [G("Il faut l'angle en face de " + M("c") + " : " + M("\\gamma") + " = ?", ga, M("180° - " + al + "° - " + be + "° = " + ga + "°") + "."), Gd(M("a = \\frac{c \\cdot \\sin\\alpha}{\\sin\\gamma}") + " ≈ ?", a, M("\\approx " + N(Math.round(a * 100) / 100)) + " cm.", 0.01)],
traps: [TR(r6(c * Math.sin(al * D2R) / Math.sin(be * D2R)), "c est en face de γ (pas de β) : calcule d'abord γ."), TR(r6(c * Math.sin(be * D2R) / Math.sin(ga * D2R)), "a est en face de α.")] }); },
() => { const al = R.int(35, 70), a = R.int(8, 15), b = R.int(4, a - 1), sb = b * Math.sin(al * D2R) / a, be = r6(Math.asin(sb) / D2R);
return QRd("Dans le triangle " + M("ABC") + ", " + M("a = " + a) + ", " + M("b = " + b) + " et " + M("\\alpha = " + al + "°") + ". Calcule l'angle " + M("\\beta") + " (au dixième de degré).", be, M("\\sin \\beta = \\frac{b \\cdot \\sin\\alpha}{a} = \\frac{" + b + " \\cdot \\sin " + al + "°}{" + a + "} \\approx " + N(Math.round(sb * 1000) / 1000)) + ", " + M("\\beta \\approx " + N(Math.round(be * 10) / 10) + "°") + " (" + M("\\beta") + " est aigu car " + M("b < a") + ").", 0.1,
{ ctx: "sinus-angle", fig: TRI(["a = " + a, "b = " + b, "", "α = " + al + "°", "A"]), guide: [Gd(M("\\sin\\beta = \\frac{b \\sin\\alpha}{a}") + " ≈ ? (au millième)", r6(sb), M("\\approx " + N(Math.round(sb * 1000) / 1000)) + ".", 0.001), Gd(M("\\beta") + " (touche " + M("\\sin^{-1}") + ") ≈ ?", be, M("\\approx " + N(Math.round(be * 10) / 10) + "°") + ".", 0.1)],
traps: [TR(r6(Math.asin(Math.min(1, a * Math.sin(al * D2R) / b)) / D2R), "sin β = b · sin α ÷ a (b au numérateur)."), TR(r6(180 - be), "b < a : β est plus petit que α, donc aigu.")] }); },
],
2: [
() => { const a = R.int(4, 12), b = R.int(4, 12), ga = pk([40, 50, 60, 70, 80, 100, 110, 120]), c = r6(Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(ga * D2R))), cr = Math.round(c * 100) / 100;
return QRd("Dans le triangle " + M("ABC") + ", " + M("a = " + a) + " cm, " + M("b = " + b) + " cm et l'angle compris " + M("\\gamma = " + ga + "°") + ". Calcule " + M("c") + " (au centième, en cm).", c, "Théorème du cosinus : " + M("c^2 = a^2 + b^2 - 2ab\\cos\\gamma = " + a * a + " + " + b * b + " - " + 2 * a * b + "\\cos " + ga + "° \\approx " + N(Math.round(c * c * 100) / 100)) + ", " + M("c \\approx " + N(cr)) + " cm.", 0.01,
{ ctx: "cosinus-cote", fig: TRI(["a = " + a, "b = " + b, "c = ?", "γ = " + ga + "°", "C"]), guide: [Gd(M("c^2 = a^2 + b^2 - 2ab\\cos\\gamma") + " ≈ ? (au centième)", r6(c * c), M("\\approx " + N(Math.round(c * c * 100) / 100)) + ".", 0.01), Gd(M("c") + " ≈ ?", c, M("\\approx " + N(cr)) + " cm.", 0.01)],
traps: [TR(r6(Math.sqrt(a * a + b * b)), "Pythagore ne vaut que pour un angle droit : il manque − 2ab cos γ."), TR(r6(Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(ga * D2R))), "C'est − 2ab cos γ (signe moins)."), TR(r6(c * c), "N'oublie pas la racine.")] }); },
() => { const d1 = R.int(3, 12), d2 = R.int(3, 12), ang = pk([35, 45, 60, 75, 100, 120, 130]), d = r6(Math.sqrt(d1 * d1 + d2 * d2 - 2 * d1 * d2 * Math.cos(ang * D2R))), c = pk([["Deux sentiers partent d'un même carrefour et forment un angle de " + M(ang + "°") + ". Léa marche " + M(d1) + " km sur l'un, Tom " + M(d2) + " km sur l'autre. Quelle distance les sépare à vol d'oiseau (en km, au centième) ?", "sentiers"], ["Depuis un phare, un bateau est à " + M(d1) + " km et un autre à " + M(d2) + " km ; les deux directions forment un angle de " + M(ang + "°") + ". Quelle distance sépare les bateaux (en km, au centième) ?", "bateaux"]]);
return QRd(c[0], d, M("d^2 = " + d1 + "^2 + " + d2 + "^2 - 2 \\cdot " + d1 + " \\cdot " + d2 + " \\cos " + ang + "°") + ", " + M("d \\approx " + N(Math.round(d * 100) / 100)) + " km.", 0.01,
{ ctx: c[1], guide: [Gd(M("d^2") + " ≈ ? (théorème du cosinus, au centième)", r6(d * d), M("\\approx " + N(Math.round(d * d * 100) / 100)) + ".", 0.01), Gd(M("d") + " ≈ ?", d, M("\\approx " + N(Math.round(d * 100) / 100)) + " km.", 0.01)], traps: [TR(r6(Math.sqrt(d1 * d1 + d2 * d2)), "L'angle n'est pas droit : théorème du cosinus."), TR(r6(Math.abs(d1 - d2)), "Il faut tenir compte de l'angle.")] }); },
() => { const a = R.int(4, 10), b = R.int(4, 10), al = pk([50, 60, 70, 110, 120]), dg = r6(Math.sqrt(a * a + b * b - 2 * a * b * Math.cos((180 - al) * D2R)));
return QRd("Un parallélogramme a des côtés de " + M(a) + " cm et " + M(b) + " cm, et un angle de " + M(al + "°") + ". Calcule la longueur de la diagonale opposée à l'angle de " + M((180 - al) + "°") + " (au centième, en cm).", dg, "Dans le triangle formé par deux côtés et cette diagonale, l'angle compris vaut " + M((180 - al) + "°") + " : " + M("d^2 = " + a * a + " + " + b * b + " - " + 2 * a * b + "\\cos " + (180 - al) + "°") + ", " + M("d \\approx " + N(Math.round(dg * 100) / 100)) + " cm.", 0.01,
{ ctx: "parallelogramme", guide: [G("Angle compris entre les deux côtés, en face de cette diagonale ?", 180 - al, M((180 - al) + "°") + " (deux angles voisins d'un parallélogramme font 180°)."), Gd("Diagonale ≈ ?", dg, M("\\approx " + N(Math.round(dg * 100) / 100)) + " cm.", 0.01)], traps: [TR(r6(Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(al * D2R))), "C'est l'autre diagonale (angle " + al + "°)."), TR(r6(Math.sqrt(a * a + b * b)), "Le parallélogramme n'est pas un rectangle.")] }); },
],
3: [
() => { let a, b, c; do { a = R.int(4, 12); b = R.int(4, 12); c = R.int(4, 12); } while (a + b <= c || a + c <= b || b + c <= a); const cg = (a * a + b * b - c * c) / (2 * a * b), ga = r6(Math.acos(cg) / D2R);
return QRd("Un triangle a pour côtés " + M("a = " + a) + ", " + M("b = " + b) + " et " + M("c = " + c) + ". Calcule l'angle " + M("\\gamma") + " (opposé à " + M("c") + ", au dixième de degré).", ga, M("\\cos\\gamma = \\frac{a^2 + b^2 - c^2}{2ab} = \\frac{" + (a * a + b * b - c * c) + "}{" + 2 * a * b + "} \\approx " + N(Math.round(cg * 1000) / 1000)) + ", " + M("\\gamma \\approx " + N(Math.round(ga * 10) / 10) + "°") + ".", 0.1,
{ ctx: "cosinus-angle", fig: TRI(["a = " + a, "b = " + b, "c = " + c, "γ = ?", "C"]), guide: [G("Numérateur " + M("a^2 + b^2 - c^2") + " ?", a * a + b * b - c * c, M(a * a + b * b - c * c) + "."), Gd(M("\\cos\\gamma") + " ≈ ? (au millième)", r6(cg), M("\\approx " + N(Math.round(cg * 1000) / 1000)) + ".", 0.001), Gd(M("\\gamma") + " ≈ ?", ga, M("\\approx " + N(Math.round(ga * 10) / 10) + "°") + ".", 0.1)],
traps: [TR(r6(Math.acos(Math.max(-1, Math.min(1, (a * a + b * b + c * c) / (2 * a * b) - 1))) / D2R), "Formule : a² + b² − c² (c, le côté opposé, avec un moins)."), TR(r6(180 - ga), "Le signe du cosinus donne directement l'angle (obtus si cos < 0).")] }); },
() => { const base = pk([100, 150, 200, 250]), al = R.int(40, 75), be = R.int(40, 75); const ga = 180 - al - be, d = r6(base * Math.sin(be * D2R) / Math.sin(ga * D2R));
return QRd("Deux observateurs A et B sont à " + M(base) + " m l'un de l'autre au bord d'un lac. Ils visent une bouée C : l'angle en A vaut " + M(al + "°") + " et l'angle en B " + M(be + "°") + ". Quelle est la distance AC (en m, au dixième) ?", d, M("\\gamma = 180° - " + al + "° - " + be + "° = " + ga + "°") + " ; AC est en face de B : " + M("AC = \\frac{" + base + " \\sin " + be + "°}{\\sin " + ga + "°} \\approx " + N(Math.round(d * 10) / 10)) + " m.", 0.1,
{ ctx: "bouee", guide: [G("Angle en C ?", ga, M(ga + "°") + "."), Gd("AC (en face de l'angle en B) ≈ ?", d, M("\\approx " + N(Math.round(d * 10) / 10)) + " m.", 0.1)], traps: [TR(r6(base * Math.sin(al * D2R) / Math.sin(ga * D2R)), "AC est en face de l'angle en B (pas en A)."), TR(r6(base * Math.sin(be * D2R)), "Divise par sin γ (le côté AB est en face de C).")] }); },
() => { const a = R.int(5, 12), b = R.int(5, 12), ga = pk([35, 50, 65, 80]), c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(ga * D2R)), be = r6(Math.asin(b * Math.sin(ga * D2R) / c) / D2R); if (b * b > a * a + c * c) return null;
return QRd("Dans le triangle " + M("ABC") + ", " + M("a = " + a) + ", " + M("b = " + b) + " et " + M("\\gamma = " + ga + "°") + ". Calcule l'angle " + M("\\beta") + " (au dixième de degré).", be, "D'abord " + M("c") + " par le théorème du cosinus : " + M("c \\approx " + N(Math.round(c * 100) / 100)) + " ; puis le théorème du sinus : " + M("\\sin\\beta = \\frac{b \\sin\\gamma}{c}") + ", " + M("\\beta \\approx " + N(Math.round(be * 10) / 10) + "°") + ".", 0.1,
{ ctx: "cosinus-puis-sinus", guide: [Gd(M("c") + " (théorème du cosinus) ≈ ? (au centième)", r6(c), M("\\approx " + N(Math.round(c * 100) / 100)) + ".", 0.01), Gd(M("\\beta") + " (théorème du sinus) ≈ ?", be, M("\\approx " + N(Math.round(be * 10) / 10) + "°") + ".", 0.1)], traps: [TR(r6(180 - ga - be), "C'est α ; on demande β (en face de b)."), TR(r6(Math.asin(Math.min(1, a * Math.sin(ga * D2R) / c)) / D2R), "β est en face de b : sin β = b · sin γ ÷ c.")] }); },
],
};


const twice = (v) => { const a = Math.abs(v), t = Math.abs(a - 0.5) < 1e-6 ? "1" : Math.abs(a - Math.SQRT2 / 2) < 1e-6 ? "\\sqrt{2}" : "\\sqrt{3}"; return (v < 0 ? "-" : "") + t; };
const IV = " pour " + M("0° \\le x < 360°") + ". Sépare les solutions par « ; » (en degrés).";
const TQ = {
1: [
() => { const r = pk([30, 45, 60]), neg = R.rand() < 0.4, v = neg ? -sinD(r) : sinD(r), s1 = neg ? 180 + r : r, s2 = neg ? 360 - r : 180 - r;
return QSet("Résous " + M("\\sin x = " + exT(v)) + IV, [s1, s2], "Angle de référence " + M(r + "°") + ". Le sinus est " + (neg ? "négatif dans les quadrants 3 et 4 : " + M("180° + " + r + "° = " + s1 + "°") + " et " + M("360° - " + r + "° = " + s2 + "°") : "positif dans les quadrants 1 et 2 : " + M(r + "°") + " et " + M("180° - " + r + "° = " + s2 + "°")) + ".",
{ ctx: neg ? "sin-neg" : "sin-pos", guide: [G("Angle de référence (aigu) dont le sinus vaut " + M(exT(Math.abs(v))) + " ?", r, M(r + "°") + "."), GSet("Le sinus est " + (neg ? "négatif" : "positif") + " dans deux quadrants. Les deux solutions ?", [s1, s2], M(s1 + "°") + " et " + M(s2 + "°") + ".")],
traps: [TSet([s1], "Il y a deux solutions sur un tour : sin(180° − x) = sin x."), TSet(neg ? [-r, 180 + r] : [r, 360 - r], neg ? "Les solutions doivent être entre 0° et 360°." : "Pour le sinus, l'autre solution est 180° − x (360° − x, c'est pour le cosinus).")] }); },
() => { const r = pk([30, 45, 60]), neg = R.rand() < 0.4, v = neg ? -cosD(r) : cosD(r), s1 = neg ? 180 - r : r, s2 = neg ? 180 + r : 360 - r;
return QSet("Résous " + M("\\cos x = " + exT(v)) + IV, [s1, s2], "Angle de référence " + M(r + "°") + ". Le cosinus est " + (neg ? "négatif dans les quadrants 2 et 3 : " + M(s1 + "°") + " et " + M(s2 + "°") : "positif dans les quadrants 1 et 4 : " + M(r + "°") + " et " + M("360° - " + r + "° = " + s2 + "°")) + ".",
{ ctx: neg ? "cos-neg" : "cos-pos", guide: [G("Angle de référence (aigu) dont le cosinus vaut " + M(exT(Math.abs(v))) + " ?", r, M(r + "°") + "."), GSet("Les deux solutions ?", [s1, s2], M(s1 + "°") + " et " + M(s2 + "°") + " (le cosinus est symétrique par rapport à l'axe horizontal).")],
traps: [TSet([s1], "Il y a deux solutions sur un tour : cos(360° − x) = cos x."), TSet(neg ? [180 - r, 180 + r].map((x) => 360 - x) : [r, 180 - r], "Pour le cosinus, l'autre solution est 360° − x (180° − x, c'est pour le sinus).")] }); },
() => { const k = pk([0, 1, -1]), fn = pk(["sin", "cos"]), sols = fn === "sin" ? (k === 0 ? [0, 180] : k === 1 ? [90] : [270]) : (k === 0 ? [90, 270] : k === 1 ? [0] : [180]);
return QSet("Résous " + M("\\" + fn + " x = " + k) + IV, sols, "Sur le cercle trigonométrique, " + (fn === "sin" ? "l'ordonnée" : "l'abscisse") + " vaut " + k + " en " + sols.map((x) => M(x + "°")).join(" et ") + ".",
{ ctx: "valeurs-cles", guide: [GSet("Points du cercle où " + (fn === "sin" ? "l'ordonnée (sinus)" : "l'abscisse (cosinus)") + " vaut " + k + " ?", sols, sols.map((x) => M(x + "°")).join(" et ") + ".")], traps: [TSet(fn === "sin" ? (k === 0 ? [90, 270] : k === 1 ? [0] : [180]) : (k === 0 ? [0, 180] : k === 1 ? [90] : [270]), "Le sinus est l'ordonnée, le cosinus l'abscisse.")] }); },
],
2: [
() => { const r = pk([30, 45, 60]), neg = R.rand() < 0.5, tv = neg ? -tanD(r) : tanD(r), s1 = neg ? 180 - r : r, s2 = s1 + 180;
return QSet("Résous " + M("\\tan x = " + (neg ? "-" : "") + { 30: "\\frac{\\sqrt{3}}{3}", 45: "1", 60: "\\sqrt{3}" }[r]) + IV, [s1, s2], "Angle de référence " + M(r + "°") + ". La tangente se répète tous les 180° : " + M(s1 + "°") + " et " + M(s2 + "°") + ".",
{ ctx: "tan", guide: [G("Angle de référence ?", r, M(r + "°") + "."), G("Première solution (tangente " + (neg ? "négative : quadrant 2" : "positive : quadrant 1") + ") ?", s1, M(s1 + "°") + "."), GSet("La tangente se répète tous les 180°. Les solutions ?", [s1, s2], M(s1 + "°") + " et " + M(s2 + "°") + ".")],
traps: [TSet([s1, 360 - s1], "La tangente a une période de 180° : x et x + 180°."), TSet([s1], "Il y a deux solutions sur un tour.")] }); },
() => { const r = pk([30, 45, 60]), fn = pk(["sin", "cos"]), neg = R.rand() < 0.5, v = (neg ? -1 : 1) * (fn === "sin" ? sinD(r) : cosD(r)), rr = ref(fn === "sin" ? r : r), sols = fn === "sin" ? (neg ? [180 + r, 360 - r] : [r, 180 - r]) : (neg ? [180 - r, 180 + r] : [r, 360 - r]);
return QSet("Résous " + M("2\\" + fn + " x = " + twice(v)) + IV, sols, "On divise par 2 : " + M("\\" + fn + " x = " + exT(v)) + ". Angle de référence " + M(r + "°") + " : " + sols.map((x) => M(x + "°")).join(" et ") + ".",
{ ctx: "isoler-" + fn, guide: [GR("On divise par 2 : " + M("\\" + fn + " x") + " = ?", v, M(exT(v)) + "."), GSet("Solutions ?", sols, sols.map((x) => M(x + "°")).join(" et ") + ".")], traps: [TSet(fn === "sin" ? [r, 360 - r] : [r, 180 - r], fn === "sin" ? "Sinus : x et 180° − x." : "Cosinus : x et 360° − x."), TSet([sols[0]], "Deux solutions sur un tour.")] }); },
() => { const fn = pk(["sin", "cos"]), sols = fn === "sin" ? [210, 330] : [120, 240];
return QSet("Résous " + M("2\\" + fn + " x + 1 = 0") + IV, sols, "On isole : " + M("\\" + fn + " x = -\\frac{1}{2}") + ". Référence " + M((fn === "sin" ? 30 : 60) + "°") + " ; " + fn + " négatif dans les quadrants " + (fn === "sin" ? "3 et 4" : "2 et 3") + " : " + sols.map((x) => M(x + "°")).join(" et ") + ".",
{ ctx: "2" + fn + "+1", guide: [G("On isole : " + M("\\" + fn + " x") + " = ?", -0.5, M("-\\frac{1}{2}") + "."), G("Angle de référence ?", fn === "sin" ? 30 : 60, M((fn === "sin" ? 30 : 60) + "°") + "."), GSet("Solutions ?", sols, sols.map((x) => M(x + "°")).join(" et ") + ".")], traps: [TSet(fn === "sin" ? [30, 150] : [60, 300], fn + " x = −1/2 est négatif : regarde les bons quadrants."), TSet([sols[0]], "Deux solutions sur un tour.")] }); },
],
3: [
() => { const sols = [45, 225];
return QSet("Résous " + M("\\sin x = \\cos x") + IV, sols, "On divise par " + M("\\cos x") + " : " + M("\\tan x = 1") + ", donc " + M("x = 45°") + " ou " + M("x = 225°") + ".",
{ ctx: "sin=cos", guide: [G("En divisant par " + M("\\cos x") + ", on obtient " + M("\\tan x") + " = ?", 1, "1."), GSet("Solutions de " + M("\\tan x = 1") + " ?", sols, M("45°") + " et " + M("225°") + ".")], traps: [TSet([45], "La tangente se répète tous les 180° : 45° et 225°."), TSet([45, 135], "C'est tan x = 1 : période 180°.")] }); },
() => { const r = pk([30, 45, 60]), fn = pk(["sin", "cos"]), v = fn === "sin" ? sinD(r) : cosD(r), sols = fn === "sin" ? [r, 180 - r] : [r, 360 - r], k = R.int(1, 4);
return QSet("Résous " + M("2\\" + fn + " x - " + twice(v) + " = 0") + IV, sols, M("2\\" + fn + " x = " + twice(v)) + ", " + M("\\" + fn + " x = " + exT(v)) + ", référence " + M(r + "°") + " : " + sols.map((x) => M(x + "°")).join(" et ") + ".",
{ ctx: "isoler2-" + fn, guide: [GR("On isole : " + M("\\" + fn + " x") + " = ?", v, M(exT(v)) + "."), G("Angle de référence ?", r, M(r + "°") + "."), GSet("Solutions ?", sols, sols.map((x) => M(x + "°")).join(" et ") + ".")], traps: [TSet(fn === "sin" ? [r, 360 - r] : [r, 180 - r], fn === "sin" ? "Sinus : x et 180° − x." : "Cosinus : x et 360° − x."), TSet([r], "Deux solutions sur un tour.")] }); },
() => { const r = pk([30, 45, 60]), fn = pk(["sin", "cos"]), v = fn === "sin" ? sinD(r) : cosD(r), sols = (fn === "sin" ? [r, 180 - r, 180 + r, 360 - r] : [r, 360 - r, 180 - r, 180 + r]);
return QSet("Résous " + M("\\" + fn + "^2 x = " + (r === 45 ? "\\frac{1}{2}" : fn === "sin" ? (r === 30 ? "\\frac{1}{4}" : "\\frac{3}{4}") : (r === 60 ? "\\frac{1}{4}" : "\\frac{3}{4}"))) + IV, sols, M("\\" + fn + " x = " + exT(v)) + " ou " + M("\\" + fn + " x = " + exT(-v)) + " : quatre solutions, " + sols.slice().sort((a, b) => a - b).map((x) => M(x + "°")).join(", ") + ".",
{ ctx: "carre", guide: [GR("Une valeur positive possible de " + M("\\" + fn + " x") + " ?", v, M(exT(v)) + " (et aussi " + M(exT(-v)) + ")."), GSet("Toutes les solutions (quatre) ?", sols, sols.slice().sort((a, b) => a - b).map((x) => M(x + "°")).join(", ") + ".")], traps: [TSet(sols.slice(0, 2), "N'oublie pas la racine négative : " + M("\\" + fn + " x = \\pm " + exT(v)) + "."), TSet([r], "Il y a quatre solutions.")] }); },
],
};


const TA = {
1: [
() => { const v = pk([0.2, 0.3, 0.4, 0.6, 0.8, 0.25, 0.75]), c = pk([["\\sin(180° - \\alpha)", "sin", 1, "Symétrie par rapport à l'axe vertical : même ordonnée."], ["\\cos(-\\alpha)", "cos", 1, "Symétrie par rapport à l'axe horizontal : même abscisse."], ["\\sin(-\\alpha)", "sin", -1, "Symétrie par rapport à l'axe horizontal : ordonnée opposée."], ["\\cos(180° - \\alpha)", "cos", -1, "Symétrie par rapport à l'axe vertical : abscisse opposée."], ["\\sin(180° + \\alpha)", "sin", -1, "Symétrie par rapport à l'origine : ordonnée opposée."], ["\\cos(360° - \\alpha)", "cos", 1, "Un tour moins α : même abscisse que −α, donc que α."]]), res = r6(c[2] * v);
return QN("On sait que " + M("\\" + c[1] + " \\alpha = " + N(v)) + ". Que vaut " + M(c[0]) + " ?", res, c[3] + " " + M(c[0] + " = " + (c[2] < 0 ? "-" : "") + "\\" + c[1] + " \\alpha = " + N(res)) + ".",
{ ctx: "assoc-" + c[0].replace(/[^a-z0-9+-]/gi, ""), guide: [G("Même valeur (1) ou valeur opposée (−1) ?", c[2], c[3]), G(M(c[0]) + " = ?", res, M(N(res)) + ".")], traps: [TR(-res, "Dessine les deux angles sur le cercle : " + c[3]), TR(r6(Math.sqrt(1 - v * v)), "On reste avec la même fonction (" + c[1] + ").")] }); },
() => { const deg = pk([150, 120, 135, 210, 225, 240, 300, 330, 315]), fn = pk(["sin", "cos"]), r = ref(deg), sgn = Math.sign(fn === "sin" ? sinD(deg) : cosD(deg));
return QN("On sait que " + M("\\" + fn + " " + r + "° " + (Math.abs((fn === "sin" ? sinD(r) : cosD(r)) * 2 - Math.round((fn === "sin" ? sinD(r) : cosD(r)) * 2)) < 1e-9 ? "=" : "\\approx") + " " + N(Math.round((fn === "sin" ? sinD(r) : cosD(r)) * 100) / 100)) + ". Sans calculatrice, que vaut " + M("\\" + fn + " " + deg + "°") + " (au centième) ?", r6(Math.round(sgn * (fn === "sin" ? sinD(r) : cosD(r)) * 100) / 100), M(deg + "°") + " a pour angle de référence " + M(r + "°") + " ; dans le quadrant " + quad(deg) + ", " + fn + " est " + (sgn > 0 ? "positif" : "négatif") + " : " + M("\\" + fn + " " + deg + "° \\approx " + N(r6(Math.round(sgn * (fn === "sin" ? sinD(r) : cosD(r)) * 100) / 100))) + ".",
{ ctx: "reference", round: 0.01, guide: [G("Angle de référence de " + M(deg + "°") + " ?", r, M(r + "°") + "."), G("Signe de " + M("\\" + fn) + " dans le quadrant " + quad(deg) + " (1 ou −1) ?", sgn, sgn > 0 ? "Positif." : "Négatif."), Gd("Valeur ?", r6(sgn * (fn === "sin" ? sinD(r) : cosD(r))), "Signe × valeur de référence.", 0.01)],
traps: [TR(r6(-Math.round(sgn * (fn === "sin" ? sinD(r) : cosD(r)) * 100) / 100), "Vérifie le signe dans ce quadrant.")] }); },
() => { const s = pk([0.6, 0.8, 0.28, 0.96, 0.6]), c = r6(Math.sqrt(1 - s * s));
return QN("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + N(s)) + ". Calcule " + M("\\cos\\alpha") + ".", c, M("\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - " + N(r6(s * s)) + " = " + N(r6(1 - s * s))) + ", " + M("\\cos\\alpha = " + N(c)) + " (positif, angle aigu).",
{ ctx: "pythagore", guide: [G(M("\\sin^2\\alpha") + " = ?", s * s, M(N(r6(s * s)))), G(M("\\cos^2\\alpha = 1 - \\sin^2\\alpha") + " = ?", 1 - s * s, M(N(r6(1 - s * s))) + "."), G(M("\\cos\\alpha") + " = ?", c, M(N(c)) + ".")], traps: [TR(r6(1 - s), "On travaille avec les carrés : cos² = 1 − sin²."), TR(r6(1 - s * s), "C'est cos² α ; prends la racine.")] }); },
],
2: [
() => { const v = pk([0.2, 0.3, 0.4, 0.6, 0.8, 0.25]), c = pk([["\\sin(90° - \\alpha)", "cos", "sin", 1], ["\\cos(90° - \\alpha)", "sin", "cos", 1], ["\\sin(90° + \\alpha)", "cos", "sin", 1], ["\\cos(90° + \\alpha)", "sin", "cos", -1]]), res = r6(c[3] * v);
return QN("On sait que " + M("\\" + c[1] + " \\alpha = " + N(v)) + ". Que vaut " + M(c[0]) + " ?", res, "Avec " + M("90°") + ", sinus et cosinus s'échangent : " + M(c[0] + " = " + (c[3] < 0 ? "-" : "") + "\\" + c[1] + "\\alpha = " + N(res)) + ".",
{ ctx: "complementaire", guide: [G("Avec 90°, " + c[2] + " devient " + c[1] + ". Signe (1 ou −1) ?", c[3], c[3] > 0 ? "Positif." : "Négatif : cos(90° + α) = −sin α."), G(M(c[0]) + " = ?", res, M(N(res)) + ".")], traps: [TR(-res, "Attention au signe."), TR(r6(Math.sqrt(1 - v * v)), "Avec 90°, sin et cos s'échangent directement (pas besoin de Pythagore).")] }); },
() => { const s = pk([0.6, 0.8, 0.28, 0.96]), c = r6(Math.sqrt(1 - s * s)), t = s / c;
return QN("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + N(s)) + ". Calcule " + M("\\tan\\alpha") + " (fraction ou décimal).", t, M("\\cos\\alpha = \\sqrt{1 - " + N(r6(s * s)) + "} = " + N(c)) + ", " + M("\\tan\\alpha = \\frac{" + N(s) + "}{" + N(c) + "} = " + fT(t)) + ".",
{ ctx: "tan", guide: [G(M("\\cos\\alpha") + " = ?", c, M(N(c)) + "."), G(M("\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}") + " = ?", t, M(fT(t)) + ".")], traps: [TR(r6(c / s), "tan = sin ÷ cos."), TR(c, "C'est cos α.")] }); },
() => { const s = pk([0.6, 0.8, 0.28, 0.96]), c = r6(-Math.sqrt(1 - s * s));
return QN("L'angle " + M("\\alpha") + " est obtus (entre 90° et 180°) et " + M("\\sin\\alpha = " + N(s)) + ". Calcule " + M("\\cos\\alpha") + ".", c, M("\\cos^2\\alpha = 1 - " + N(r6(s * s)) + " = " + N(r6(c * c))) + " ; angle obtus : cosinus négatif, " + M("\\cos\\alpha = " + N(c)) + ".",
{ ctx: "obtus", guide: [G(M("\\cos^2\\alpha") + " = ?", c * c, M(N(r6(c * c))) + "."), G("Signe du cosinus pour un angle obtus (1 ou −1) ?", -1, "Négatif (quadrant 2)."), G(M("\\cos\\alpha") + " = ?", c, M(N(c)) + ".")], traps: [TR(-c, "Angle obtus : le cosinus est négatif."), TR(r6(1 - s), "On travaille avec les carrés.")] }); },
],
3: [
() => { const c0 = pk([0.6, 0.8, -0.6, -0.8]), s0 = r6(Math.sqrt(1 - c0 * c0)) * pk([1, -1]), v = r6(s0 * s0 - c0 * c0);
return QN("On sait que " + M("\\cos\\alpha = " + N(c0)) + ". Calcule " + M("\\sin^2\\alpha - \\cos^2\\alpha") + ".", v, M("\\sin^2\\alpha = 1 - \\cos^2\\alpha = " + N(r6(1 - c0 * c0))) + " ; " + M(N(r6(1 - c0 * c0)) + " - " + N(r6(c0 * c0)) + " = " + N(v)) + ". (Le signe de " + M("\\sin\\alpha") + " n'importe pas : il est au carré.)",
{ ctx: "expression", guide: [G(M("\\cos^2\\alpha") + " = ?", c0 * c0, M(N(r6(c0 * c0))) + "."), G(M("\\sin^2\\alpha = 1 - \\cos^2\\alpha") + " = ?", 1 - c0 * c0, M(N(r6(1 - c0 * c0))) + "."), G("Résultat ?", v, M(N(v)) + ".")], traps: [TR(-v, "C'est sin² − cos² (dans cet ordre)."), TR(1, "sin² + cos² = 1, mais ici c'est une différence.")] }); },
() => { const v = pk([0.6, 0.8, 0.28, 0.3, 0.4]), res = r6(2 * v);
return QN("On sait que " + M("\\sin\\alpha = " + N(v)) + ". Calcule " + M("\\sin(180° - \\alpha) - \\sin(180° + \\alpha)") + ".", res, M("\\sin(180° - \\alpha) = \\sin\\alpha") + " et " + M("\\sin(180° + \\alpha) = -\\sin\\alpha") + " : " + M(N(v) + " - (" + N(-v) + ") = " + N(res)) + ".",
{ ctx: "combinaison", guide: [G(M("\\sin(180° - \\alpha)") + " = ?", v, M(N(v)) + " (même ordonnée)."), G(M("\\sin(180° + \\alpha)") + " = ?", -v, M(N(-v)) + " (ordonnée opposée)."), G("Résultat ?", res, M(N(v) + " - (" + N(-v) + ") = " + N(res)) + ".")], traps: [TR(0, "Attention aux signes : − (−sin α) = + sin α."), TR(v, "Les deux termes s'additionnent.")] }); },
() => { const c = pk([0.6, 0.8, 0.28, 0.96]), q = pk([4, 1]), sn = r6((q === 4 ? -1 : 1) * Math.sqrt(1 - c * c));
return QN("On sait que " + M("\\cos\\alpha = " + N(c)) + " et que " + M("\\alpha") + " est dans le quadrant " + q + (q === 4 ? " (entre 270° et 360°)" : " (entre 0° et 90°)") + ". Calcule " + M("\\sin\\alpha") + ".", sn, M("\\sin^2\\alpha = 1 - " + N(r6(c * c)) + " = " + N(r6(1 - c * c))) + " ; dans le quadrant " + q + ", le sinus est " + (q === 4 ? "négatif" : "positif") + " : " + M("\\sin\\alpha = " + N(sn)) + ".",
{ ctx: "quadrant-" + q, guide: [G(M("\\sin^2\\alpha") + " = ?", 1 - c * c, M(N(r6(1 - c * c))) + "."), G("Signe du sinus dans le quadrant " + q + " (1 ou −1) ?", q === 4 ? -1 : 1, q === 4 ? "Négatif." : "Positif."), G(M("\\sin\\alpha") + " = ?", sn, M(N(sn)) + ".")], traps: [TR(-sn, "Le signe dépend du quadrant."), TR(r6(1 - c), "On travaille avec les carrés.")] }); },
],
};


const T2 = {
1: [
() => { const r = pk([30, 45, 60, 90]), fn = pk(["sin", "cos"]), b = 2, v = fn === "sin" ? sinD(r) : cosD(r), base = fn === "sin" ? (r === 90 ? [90] : [r, 180 - r]) : [r, 360 - r], sols = base.map((u) => u / b).concat(base.map((u) => (u + 360) / b)).filter((x) => x < 360).sort((a, c) => a - c);
return QSet("Résous " + M("\\" + fn + "(2x) = " + exT(v)) + " pour " + M("0° \\le x < 360°") + ". Sépare les solutions par « ; » (en degrés).", sols, "On pose " + M("u = 2x") + ", avec " + M("0° \\le u < 720°") + " (deux tours). " + M("\\" + fn + " u = " + exT(v)) + " : " + M("u = " + base.join("° ; ") + "°") + " (+ 360°). Puis " + M("x = \\frac{u}{2}") + " : " + sols.map((x) => M(N(x) + "°")).join(", ") + ".",
{ ctx: "double-" + fn, guide: [GSet("Solutions de " + M("\\" + fn + " u = " + exT(v)) + " pour " + M("0° \\le u < 360°") + " ?", base, base.map((x) => M(x + "°")).join(" et ") + "."), GSet("Comme " + M("u = 2x") + " fait deux tours, ajoute aussi 360° à chaque solution, puis divise par 2. Solutions en " + M("x") + " ?", sols, sols.map((x) => M(N(x) + "°")).join(", ") + ".")],
traps: [TSet(base.map((u) => u / b), "Avec 2x, l'angle fait deux tours : il y a deux fois plus de solutions."), TSet(base, "On a trouvé u = 2x ; il faut encore diviser par 2.")] }); },
() => { const a = pk([2, 3, 4]), d = R.int(a + 2, a + 6), M2 = d + a, m = d - a, ask = pk(["max", "min"]), c = pk([["La température (en °C) dans une serre suit " + M("T(t) = " + d + " + " + a + "\\sin(15t)") + " (t en heures).", "serre"], ["Le niveau d'un bassin (en m) suit " + M("h(t) = " + d + " + " + a + "\\sin(30t)") + " (t en heures).", "bassin"]]);
return QN(c[0] + " Quelle est sa valeur " + (ask === "max" ? "maximale" : "minimale") + " ?", ask === "max" ? M2 : m, M("\\sin") + " varie de −1 à 1 : la valeur va de " + M(d + " - " + a + " = " + m) + " à " + M(d + " + " + a + " = " + M2) + ".",
{ ctx: "modele-" + ask + "-" + c[1], guide: [G("Valeur " + (ask === "max" ? "maximale" : "minimale") + " de " + M("\\sin") + " ?", ask === "max" ? 1 : -1, ask === "max" ? "1." : "−1."), G("Valeur " + (ask === "max" ? "maximale" : "minimale") + " du modèle ?", ask === "max" ? M2 : m, M(ask === "max" ? M2 : m) + ".")], traps: [TR(ask === "max" ? a : -a, "N'oublie pas la valeur moyenne " + d + "."), TR(ask === "max" ? m : M2, ask === "max" ? "Le maximum, c'est la moyenne PLUS l'amplitude." : "Le minimum, c'est la moyenne MOINS l'amplitude.")] }); },
() => { const b = pk([15, 30, 45, 60, 20]), per = 360 / b, c = pk([["La hauteur de la marée (en m) est modélisée par", "h"], ["La hauteur d'une cabine de grande roue (en dizaines de m) est modélisée par", "min"], ["La température sur une journée (en dizaines de °C) est modélisée par", "h"]]);
return QN(c[0] + " " + M("f(t) = 3 + 2\\sin(" + b + "t)") + " (t en " + c[1] + ", angle en degrés). Quelle est la période (en " + c[1] + ") ?", per, "Le sinus fait un tour complet quand " + M(b + "t") + " augmente de 360° : " + M("T = \\frac{360}{" + b + "} = " + N(per)) + " " + c[1] + ".",
{ ctx: "periode-" + c[1], guide: [G("Un cycle complet correspond à 360°. Pour quel " + M("t") + " a-t-on " + M(b + "t = 360") + " ?", per, M(N(per)) + " " + c[1] + ".")], traps: [TR(360 * b, "On divise 360 par " + b + "."), TR(b, "C'est la vitesse angulaire (degrés par " + c[1] + "), pas la période."), TR(per / 2, "Au bout d'une demi-période, f reprend la valeur 3, mais en descendant : la courbe n'a pas encore fait un cycle complet (montée ET descente).")] }); },
],
2: [
() => { const M2 = R.int(5, 14), m = R.int(0, M2 - 2), a = (M2 - m) / 2, d = (M2 + m) / 2, ask = pk(["a", "d"]);
return QN("Une sinusoïde d'équation " + M("f(x) = a\\sin(x) + d") + " (avec " + M("a > 0") + ") a pour maximum " + M(M2) + " et pour minimum " + M(m) + ". Que vaut " + M(ask) + " ?", ask === "a" ? a : d, M("a = \\frac{" + M2 + " - " + m + "}{2} = " + N(a)) + " (amplitude) ; " + M("d = \\frac{" + M2 + " + " + m + "}{2} = " + N(d)) + " (valeur moyenne).",
{ ctx: "sinusoide-" + ask, guide: [G(ask === "a" ? "Amplitude = (max − min) ÷ 2 ?" : "Valeur moyenne = (max + min) ÷ 2 ?", ask === "a" ? a : d, M(N(ask === "a" ? a : d)) + ".")], traps: [TR(ask === "a" ? M2 - m : M2 + m, "N'oublie pas de diviser par 2."), TR(ask === "a" ? d : a, ask === "a" ? "Ça, c'est d." : "Ça, c'est a.")] }); },
() => { const d = R.int(3, 6), a = R.int(1, d - 1), b = pk([30, 15]), t = pk([1, 2, 3, 5, 7, 9]), ang = b * t, s = sinD(ang), v = r6(d + a * s); if (!Number.isInteger(v * 2)) return null;
return QN("La hauteur d'eau d'un port (en m) est " + M("h(t) = " + d + " + " + a + "\\sin(" + b + "t)") + " (t en heures après minuit). Quelle est la hauteur à " + M(t + "\\text{ h}") + " ?", v, M("h(" + t + ") = " + d + " + " + a + "\\sin(" + ang + "°) = " + d + " + " + a + " \\cdot " + pT(s) + " = " + N(v)) + " m.",
{ ctx: "port-hauteur", guide: [G("Angle " + M(b + " \\cdot " + t) + " (en degrés) ?", ang, M(ang + "°") + "."), G(M("\\sin " + ang + "°") + " = ?", s, M(exT(s)) + "."), G("Hauteur ?", v, M(N(v)) + " m.")], traps: [TR(r6(d + a * cosD(ang)), "C'est un sinus, pas un cosinus."), TR(r6((d + a) * s), "On multiplie seulement a par le sinus, puis on ajoute d.")] }); },
() => { const d = R.int(3, 6), a = R.int(1, d - 1), b = pk([30, 15, 45]), t = r6(90 / b);
return QN("La hauteur d'eau d'un port (en m) est " + M("h(t) = " + d + " + " + a + "\\sin(" + b + "t)") + " (t en heures après minuit). À quelle heure la marée est-elle haute pour la première fois ?", t, "Le sinus vaut 1 pour un angle de 90° : " + M(b + "t = 90") + ", " + M("t = " + N(t)) + " h (hauteur " + M(d + a) + " m).",
{ ctx: "port-heure", guide: [G("Pour quel angle (en degrés) le sinus est-il maximal ?", 90, "90°."), G(M(b + "t = 90") + " : " + M("t") + " = ?", t, M(N(t)) + " h.")], traps: [TR(d + a, "C'est la hauteur maximale ; on demande l'heure."), TR(r6(360 / b), "C'est la période (une marée complète).")] }); },
],
3: [
() => { const d = R.int(4, 8), a = R.int(2, d - 1), b = pk([30, 15]), k = pk([0.5, -0.5]), target = r6(d + a * k), base = k > 0 ? [30, 150] : [210, 330], ts = base.map((u) => r6(u / b)).filter((x) => x < 360 / b);
return QSet("Un port : " + M("h(t) = " + d + " + " + a + "\\sin(" + b + "t)") + " (en m, t en heures). Pendant le premier cycle (" + M("0 \\le t < " + 360 / b) + "), à quels instants la hauteur vaut-elle " + M(N(target)) + " m ? Sépare par « ; ».", ts, M(d + " + " + a + "\\sin(" + b + "t) = " + N(target)) + " ⇒ " + M("\\sin(" + b + "t) = " + exT(k)) + " ⇒ " + M(b + "t = " + base.join("° \\text{ ou } ") + "°") + " ⇒ " + M("t = " + ts.map(N).join(" \\text{ ou } ")) + " h.",
{ ctx: "port-equation", guide: [G("On isole : " + M("\\sin(" + b + "t)") + " = ?", k, M(exT(k)) + "."), GSet("Angles " + M(b + "t") + " (entre 0° et 360°) ?", base, base.map((x) => M(x + "°")).join(" et ") + "."), GSet("Instants " + M("t") + " (on divise par " + b + ") ?", ts, ts.map((x) => M(N(x))).join(" et ") + " h.")],
traps: [TSet(base, "Ce sont les angles ; il faut diviser par " + b + " pour obtenir t."), TSet([ts[0]], "Le sinus prend cette valeur deux fois par cycle.")] }); },
() => { const D = pk([40, 50, 60, 80]), c = pk([4, 5, 10]), T = pk([8, 10, 12, 20]), r = D / 2, hc = r + c, ask = pk(["max", "min"]), v = ask === "max" ? hc + r : hc - r;
return QN("Une grande roue a un diamètre de " + M(D) + " m ; son axe est à " + M(hc) + " m du sol, et un tour dure " + M(T) + " minutes. On modélise la hauteur d'une cabine par " + M("h(t) = " + hc + " - " + r + "\\cos\\left(\\frac{360}{" + T + "} t\\right)") + ". Quelle est la hauteur " + (ask === "max" ? "maximale" : "minimale") + " d'une cabine (en m) ?", v,
M("\\cos") + " varie de −1 à 1 : " + M("h") + " varie de " + M(hc + " - " + r + " = " + (hc - r)) + " à " + M(hc + " + " + r + " = " + (hc + r)) + " m.",
{ ctx: "roue-" + ask, guide: [G("Pour la hauteur " + (ask === "max" ? "maximale" : "minimale") + ", " + M("\\cos") + " doit valoir ?", ask === "max" ? -1 : 1, ask === "max" ? "−1 (le terme soustrait devient positif)." : "1 (on soustrait le rayon)."), G("Hauteur " + (ask === "max" ? "maximale" : "minimale") + " ?", v, M(N(v)) + " m.")],
traps: [TR(ask === "max" ? hc - r : hc + r, ask === "max" ? "Ça, c'est la hauteur minimale." : "Ça, c'est la hauteur maximale."), TR(ask === "max" ? D : 0, ask === "max" ? "La roue est surélevée : hauteur de l'axe + rayon." : "La roue ne touche pas le sol : hauteur de l'axe − rayon.")] }); },
() => { const b = pk([2, 3]), sols = Array.from({ length: 2 * b }, (_, k) => (90 + 180 * k) / b).filter((x) => x < 360);
return QSet("Résous " + M("\\cos(" + b + "x) = 0") + " pour " + M("0° \\le x < 360°") + ". Sépare les solutions par « ; ».", sols, M("\\cos u = 0") + " pour " + M("u = 90° + k \\cdot 180°") + ". Avec " + M("u = " + b + "x") + " : " + M("x = \\frac{90° + k \\cdot 180°}{" + b + "}") + " : " + sols.map((x) => M(x + "°")).join(", ") + ".",
{ ctx: "cos-bx-0", guide: [GSet("Solutions de " + M("\\cos u = 0") + " pour " + M("0° \\le u < 360°") + " ?", [90, 270], M("90°") + " et " + M("270°") + "."), G("Combien de tours fait " + M("u = " + b + "x") + " quand " + M("x") + " va de 0° à 360° ?", b, M(b) + " tours."), GSet("Toutes les solutions en " + M("x") + " ?", sols, sols.map((x) => M(x + "°")).join(", ") + ".")],
traps: [TSet([90 / b, 270 / b], "u = " + b + "x fait " + b + " tours : il y a " + 2 * b + " solutions."), TSet([90, 270], "Il faut diviser par " + b + ".")] }); },
],
};


const TAi = {
1: [
() => { const a = R.int(4, 15), b = R.int(4, 15), g = pk([30, 150, 90]), A = r6(a * b * sinD(g) / 2);
return QN("Un triangle a deux côtés de " + M(a) + " cm et " + M(b) + " cm, qui forment un angle de " + M(g + "°") + ". Calcule son aire (en cm²).", A, M("\\mathcal{A} = \\frac{1}{2} \\cdot " + a + " \\cdot " + b + " \\cdot \\sin " + g + "° = \\frac{1}{2} \\cdot " + a * b + " \\cdot " + exT(sinD(g)) + " = " + N(A)) + " cm².",
{ ctx: "exact", fig: TRI(["a = " + a, "b = " + b, "", "γ = " + g + "°", "C"]), guide: [G(M("\\sin " + g + "°") + " = ?", sinD(g), M(exT(sinD(g))) + "."), G("Aire " + M("= \\frac{1}{2}ab\\sin\\gamma") + " ?", A, M(N(A)) + " cm².")], traps: [TR(r6(a * b * sinD(g)), "N'oublie pas le facteur 1/2."), TR(r6(a * b / 2), "Il faut multiplier par sin γ (sauf si l'angle est droit).")] }); },
() => { const a = R.int(4, 15), b = R.int(4, 15), g = pk([35, 40, 50, 65, 70, 110, 125]), A = r6(a * b * Math.sin(g * D2R) / 2);
return QRd("Un triangle a deux côtés de " + M(a) + " cm et " + M(b) + " cm, qui forment un angle de " + M(g + "°") + ". Calcule son aire (au centième, en cm²).", A, M("\\mathcal{A} = \\frac{1}{2} \\cdot " + a + " \\cdot " + b + " \\cdot \\sin " + g + "° \\approx " + N(Math.round(A * 100) / 100)) + " cm².", 0.01,
{ ctx: "calculatrice", fig: TRI(["a = " + a, "b = " + b, "", "γ = " + g + "°", "C"]), guide: [Gd(M("\\sin " + g + "°") + " ≈ ? (au millième)", r6(Math.sin(g * D2R)), M("\\approx " + N(Math.round(Math.sin(g * D2R) * 1000) / 1000)) + ".", 0.001), Gd("Aire ≈ ?", A, M("\\approx " + N(Math.round(A * 100) / 100)) + " cm².", 0.01)], traps: [TR(r6(2 * A), "N'oublie pas le facteur 1/2."), TR(r6(a * b * Math.cos(g * D2R) / 2), "C'est le sinus de l'angle compris (pas le cosinus).")] }); },
() => { const a = R.int(4, 12), b = R.int(4, 12), al = pk([30, 45, 60, 120, 150]), A = r6(a * b * Math.sin(al * D2R));
return QRd("Un parallélogramme a des côtés de " + M(a) + " cm et " + M(b) + " cm, qui forment un angle de " + M(al + "°") + ". Calcule son aire (au centième, en cm²).", A, "Deux triangles égaux : " + M("\\mathcal{A} = " + a + " \\cdot " + b + " \\cdot \\sin " + al + "° \\approx " + N(Math.round(A * 100) / 100)) + " cm².", 0.01,
{ ctx: "parallelogramme", guide: [Gd("Aire d'un des deux triangles (diagonale) " + M("= \\frac{1}{2} \\cdot " + a + " \\cdot " + b + " \\cdot \\sin " + al + "°") + " ≈ ?", r6(A / 2), M("\\approx " + N(Math.round(A / 2 * 100) / 100)) + ".", 0.01), Gd("Aire du parallélogramme ≈ ?", A, M("\\approx " + N(Math.round(A * 100) / 100)) + " cm².", 0.01)], traps: [TR(r6(A / 2), "C'est un seul triangle : le parallélogramme en contient deux."), TR(a * b, "Il faut multiplier par sin " + al + "° (ce n'est pas un rectangle).")] }); },
],
2: [
() => { const a = R.int(20, 80), b = R.int(20, 80), g = R.int(35, 140), A = r6(a * b * Math.sin(g * D2R) / 2), c = pk(["Un terrain triangulaire", "Une parcelle de vigne triangulaire", "Un jardin triangulaire"]);
return QRd(c + " a deux côtés de " + M(a) + " m et " + M(b) + " m, qui forment un angle de " + M(g + "°") + ". Quelle est son aire (en m², à l'unité) ?", A, M("\\frac{1}{2} \\cdot " + a + " \\cdot " + b + " \\cdot \\sin " + g + "° \\approx " + Math.round(A)) + " m².", 1,
{ ctx: "terrain", guide: [Gd("Aire " + M("= \\frac{1}{2}ab\\sin\\gamma") + " ≈ ? (à l'unité)", A, M("\\approx " + Math.round(A)) + " m².", 1)], traps: [TR(r6(2 * A), "N'oublie pas le facteur 1/2."), TR(r6(a * b / 2), "Multiplie par sin γ.")] }); },
() => { const a = R.int(5, 12), b = R.int(5, 12), g = pk([30, 45, 60, 50, 70]), A = r6(a * b * Math.sin(g * D2R) / 2), Ar = Math.round(A * 100) / 100, gg = r6(Math.asin(2 * Ar / (a * b)) / D2R);
return QRd("Un triangle a deux côtés de " + M(a) + " cm et " + M(b) + " cm et une aire de " + M(N(Ar)) + " cm². L'angle compris entre ces côtés est aigu. Combien mesure-t-il (au degré près) ?", gg, M("\\sin\\gamma = \\frac{2 \\cdot " + N(Ar) + "}{" + a + " \\cdot " + b + "} \\approx " + N(Math.round(2 * Ar / (a * b) * 1000) / 1000)) + ", " + M("\\gamma \\approx " + Math.round(gg) + "°") + ".", 1,
{ ctx: "angle-depuis-aire", guide: [Gd(M("\\sin\\gamma = \\frac{2\\mathcal{A}}{ab}") + " ≈ ? (au millième)", r6(2 * Ar / (a * b)), M("\\approx " + N(Math.round(2 * Ar / (a * b) * 1000) / 1000)) + ".", 0.001), Gd(M("\\gamma") + " ≈ ?", gg, M("\\approx " + Math.round(gg) + "°") + ".", 1)], traps: [TR(r6(Math.asin(Math.min(1, Ar / (a * b))) / D2R), "Aire = ½ ab sin γ : sin γ = 2 · aire ÷ (ab)."), TR(r6(180 - gg), "L'angle est aigu.")] }); },
() => { const c = pk([4, 6, 8, 10]), A = r6(Math.sqrt(3) / 4 * c * c);
return QRd("Calcule l'aire d'un triangle équilatéral de côté " + M(c) + " cm (au centième, en cm²).", A, "Deux côtés de " + M(c) + " cm forment un angle de 60° : " + M("\\mathcal{A} = \\frac{1}{2} \\cdot " + c + "^2 \\cdot \\sin 60° = \\frac{\\sqrt{3}}{4} \\cdot " + c * c + " \\approx " + N(Math.round(A * 100) / 100)) + " cm².", 0.01,
{ ctx: "equilateral", guide: [G("Angle d'un triangle équilatéral ?", 60, "60°."), Gd("Aire " + M("= \\frac{1}{2} \\cdot " + c + " \\cdot " + c + " \\cdot \\sin 60°") + " ≈ ?", A, M("\\approx " + N(Math.round(A * 100) / 100)) + " cm².", 0.01)], traps: [TR(c * c / 2, "Il faut multiplier par sin 60°."), TR(r6(Math.sqrt(3) / 2 * c * c), "N'oublie pas le facteur 1/2.")] }); },
],
3: [
() => { const v1 = R.int(3, 6), v2 = R.int(3, 6), t = pk([2, 3]), ang = pk([50, 60, 70, 80, 100, 120]), d1 = v1 * t, d2 = v2 * t, d = r6(Math.sqrt(d1 * d1 + d2 * d2 - 2 * d1 * d2 * Math.cos(ang * D2R)));
return QRd("Deux randonneurs partent du même refuge dans des directions qui forment un angle de " + M(ang + "°") + ", à " + M(v1) + " km/h et " + M(v2) + " km/h. Quelle distance les sépare après " + M(t) + " h (en km, au centième) ?", d, "Distances : " + M(d1) + " km et " + M(d2) + " km ; théorème du cosinus : " + M("d \\approx " + N(Math.round(d * 100) / 100)) + " km.", 0.01,
{ ctx: "randonneurs", guide: [G("Distance parcourue par le premier (km) ?", d1, M(d1) + " km."), G("Par le second ?", d2, M(d2) + " km."), Gd("Distance entre eux (théorème du cosinus) ≈ ?", d, M("\\approx " + N(Math.round(d * 100) / 100)) + " km.", 0.01)], traps: [TR(r6(Math.sqrt(d1 * d1 + d2 * d2)), "L'angle n'est pas droit : théorème du cosinus."), TR(r6(Math.sqrt(v1 * v1 + v2 * v2 - 2 * v1 * v2 * Math.cos(ang * D2R))), "C'est la distance après 1 h ; il faut les distances après " + t + " h.")] }); },
() => { const c = pk([2, 3, 4, 5, 6]), A = r6(6 * Math.sqrt(3) / 4 * c * c);
return QRd("Un hexagone régulier a des côtés de " + M(c) + " cm. Calcule son aire (au centième, en cm²).", A, "Il se découpe en 6 triangles équilatéraux de côté " + M(c) + " : " + M("\\mathcal{A} = 6 \\cdot \\frac{1}{2} \\cdot " + c + "^2 \\cdot \\sin 60° \\approx " + N(Math.round(A * 100) / 100)) + " cm².", 0.01,
{ ctx: "hexagone", fig: FIG.regPoly(6, ""), guide: [G("En combien de triangles équilatéraux se découpe l'hexagone ?", 6, "6 (depuis le centre)."), Gd("Aire d'un triangle ≈ ?", r6(A / 6), M("\\approx " + N(Math.round(A / 6 * 100) / 100)) + " cm².", 0.01), Gd("Aire de l'hexagone ≈ ?", A, M("\\approx " + N(Math.round(A * 100) / 100)) + " cm².", 0.01)], traps: [TR(r6(A / 6), "C'est un seul des 6 triangles."), TR(6 * c * c / 2, "Multiplie par sin 60° dans chaque triangle.")] }); },
() => { const a = R.int(6, 12), b = R.int(6, 12), g = pk([40, 50, 70, 110]), A = r6(a * b * Math.sin(g * D2R) / 2), c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(g * D2R)), h = r6(2 * A / c);
return QRd("Dans un triangle, deux côtés mesurent " + M(a) + " cm et " + M(b) + " cm et forment un angle de " + M(g + "°") + ". Calcule la hauteur relative au troisième côté (au centième, en cm).", h, "Aire " + M("\\approx " + N(Math.round(A * 100) / 100)) + " ; troisième côté " + M("\\approx " + N(Math.round(c * 100) / 100)) + " (cosinus) ; hauteur " + M("= \\frac{2\\mathcal{A}}{c} \\approx " + N(Math.round(h * 100) / 100)) + " cm.", 0.01,
{ ctx: "hauteur", guide: [Gd("Aire " + M("\\frac{1}{2}ab\\sin\\gamma") + " ≈ ?", A, M("\\approx " + N(Math.round(A * 100) / 100)) + ".", 0.01), Gd("Troisième côté (théorème du cosinus) ≈ ?", r6(c), M("\\approx " + N(Math.round(c * 100) / 100)) + ".", 0.01), Gd("Hauteur " + M("= \\frac{2\\mathcal{A}}{c}") + " ≈ ?", h, M("\\approx " + N(Math.round(h * 100) / 100)) + " cm.", 0.01)], traps: [TR(r6(A / c), "Aire = base × hauteur ÷ 2 : hauteur = 2 · aire ÷ base."), TR(r6(a * Math.sin(g * D2R)), "C'est la hauteur relative au côté b, pas au troisième côté.")] }); },
],
};


const sum = (a) => a.reduce((x, y) => x + y, 0), srt = (a) => a.slice().sort((x, y) => x - y);
const med = (s) => (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2);
const lst = (a) => M(a.map((v) => N(v)).join(" \\,;\\, "));
const tab = (vals, effs, h1, h2) => M("\\begin{array}{c|" + "c".repeat(vals.length) + "} \\text{" + h1 + "} & " + vals.map(N).join(" & ") + " \\\\ \\hline \\text{" + h2 + "} & " + effs.join(" & ") + " \\end{array}");


const SF = {
1: [
() => { const n = pk([20, 25, 40, 50, 80]), k = R.int(2, n - 2), f = r6(100 * k / n); if (!Number.isInteger(f * 10)) return null; const c = pk([[(n > 28 ? "Sur " + M(n) + " apprentis interrogés, " : "Dans une classe de " + M(n) + " apprentis, ") + M(k) + " viennent en train.", "viennent en train"], ["Sur " + M(n) + " réponses à un sondage, " + M(k) + " sont « oui ».", "ont répondu « oui »"], ["Sur " + M(n) + " clients d'un magasin, " + M(k) + " paient par carte.", "paient par carte"]]);
return QN(c[0] + " Quelle est la fréquence (en %) de ceux qui " + c[1] + " ?", f, "Fréquence " + M("= \\frac{" + k + "}{" + n + "} = " + N(r6(k / n)) + " = " + N(f) + "\\,\\%") + ".",
{ ctx: "frequence", guide: [G("Fréquence en décimal " + M("\\frac{" + k + "}{" + n + "}") + " ?", k / n, M(N(r6(k / n)))), G("En pour cent ?", f, M(N(f) + "\\,\\%") + ".")], traps: [TR(k, "C'est l'effectif ; la fréquence est effectif ÷ total."), TR(r6(100 * n / k), "Effectif ÷ total (et non l'inverse).")] }); },
() => { const n = pk([200, 300, 400, 500, 800, 1200]), p = pk([15, 20, 25, 35, 40, 45, 60, 65]), k = n * p / 100;
return QN("Dans un sondage auprès de " + M(N(n)) + " personnes, " + M(p + "\\,\\%") + " ont répondu « oui ». Combien de personnes ont répondu « oui » ?", k, M(p + "\\,\\% \\text{ de } " + N(n) + " = " + N(r6(p / 100)) + " \\cdot " + N(n) + " = " + N(k)) + ".",
{ ctx: "effectif", guide: [G(M(p + "\\,\\%") + " en décimal ?", p / 100, M(N(r6(p / 100)))), G("Effectif ?", k, M(N(k)) + ".")], traps: [TR(p, "C'est la fréquence ; on demande un nombre de personnes."), TR(n - k, "Ce sont celles qui n'ont pas répondu « oui ».")] }); },
() => { const vals = [1, 2, 3, 4], effs = vals.map(() => R.int(2, 9)), n = sum(effs), i = R.int(0, 3), f = r6(100 * effs[i] / n); if (!Number.isInteger(f * 10)) return null;
return QN("Nombre de frères et sœurs des apprentis d'une classe : " + tab(vals, effs, "frères et sœurs", "effectif") + ". Quelle est la fréquence (en %) de la valeur " + M(vals[i]) + " ?", f, "Effectif total " + M(n) + " ; fréquence " + M("\\frac{" + effs[i] + "}{" + n + "} = " + N(f) + "\\,\\%") + ".",
{ ctx: "tableau", guide: [G("Effectif total ?", n, M(effs.join(" + ") + " = " + n) + "."), G("Fréquence (en %) de " + M(vals[i]) + " ?", f, M(N(f) + "\\,\\%") + ".")], traps: [TR(effs[i], "C'est l'effectif ; divise par le total."), TR(r6(100 * effs[i] / 4), "Le total est la somme des effectifs, pas le nombre de colonnes.")] }); },
],
2: [
() => { const vals = [0, 1, 2, 3, 4], effs = vals.map(() => R.int(1, 9)), lim = pk([2, 3]), k = sum(effs.slice(0, lim)), c = pk(["retards relevés par apprenti", "livres lus pendant les vacances"]);
return QN("Nombre de " + c + " : " + tab(vals, effs, "nombre", "effectif") + ". Combien de personnes en ont moins de " + M(lim) + " ?", k, "Moins de " + lim + " : valeurs " + vals.slice(0, lim).join(", ") + " : " + M(effs.slice(0, lim).join(" + ") + " = " + k) + " (effectif cumulé).",
{ ctx: "cumule", guide: [G("Quelles valeurs comptent (« moins de " + lim + " ») ? Combien y en a-t-il ?", lim, vals.slice(0, lim).join(", ") + "."), G("Somme de leurs effectifs ?", k, M(k) + ".")], traps: [TR(k + effs[lim], "« Moins de " + lim + " » : la valeur " + lim + " n'est pas comprise."), TR(effs[lim - 1], "On additionne les effectifs de toutes les valeurs plus petites.")] }); },
() => { const vals = pk([[4, 4.5, 5, 5.5, 6], [3, 3.5, 4, 4.5, 5, 5.5]]), effs = vals.map(() => R.int(1, 8)), mx = Math.max(...effs); if (effs.filter((e) => e === mx).length > 1) return null; const mode = vals[effs.indexOf(mx)];
return QN("Notes d'un test : " + tab(vals, effs, "note", "effectif") + ". Quel est le mode de cette série ?", mode, "Le mode est la valeur la plus fréquente : " + M(N(mode)) + " (effectif " + mx + ").",
{ shownOk: true, ctx: "mode", guide: [G("Plus grand effectif ?", mx, M(mx) + "."), G("Valeur correspondante (le mode) ?", mode, M(N(mode)) + ".")], traps: [TR(mx, "Le mode est la VALEUR la plus fréquente, pas son effectif."), TR(Math.max(...vals), "Le mode n'est pas la plus grande valeur.")] }); },
() => { const vals = [1, 2, 3, 4, 5], effs = vals.map(() => R.int(2, 9)), n = sum(effs), lim = pk([2, 3]), f = r6(100 * sum(effs.slice(0, lim)) / n); if (!Number.isInteger(f * 10)) return null;
return QN("Nombre de pièces d'un appartement, dans un immeuble : " + tab(vals, effs, "pièces", "effectif") + ". Quel pourcentage des appartements a au plus " + M(lim) + " pièces ?", f, M("\\frac{" + effs.slice(0, lim).join(" + ") + "}{" + n + "} = \\frac{" + sum(effs.slice(0, lim)) + "}{" + n + "} = " + N(f) + "\\,\\%") + " (fréquence cumulée).",
{ ctx: "frequence-cumulee", guide: [G("Effectif des appartements d'au plus " + lim + " pièces ?", sum(effs.slice(0, lim)), M(sum(effs.slice(0, lim))) + "."), G("Effectif total ?", n, M(n) + "."), G("Pourcentage ?", f, M(N(f) + "\\,\\%") + ".")], traps: [TR(r6(100 * sum(effs.slice(0, lim - 1)) / n), "« Au plus " + lim + " » : la valeur " + lim + " est comprise."), TR(sum(effs.slice(0, lim)), "C'est un effectif ; on demande un pourcentage.")] }); },
],
3: [
() => { const n = pk([20, 24, 30, 36, 40, 60, 72]), k = R.int(2, n - 2), a = r6(360 * k / n); if (!Number.isInteger(a)) return null;
return QN("Sur " + M(n) + " personnes interrogées, " + M(k) + " ont choisi la réponse A. Dans un diagramme circulaire, quel est l'angle (en degrés) du secteur « A » ?", a, M("\\frac{" + k + "}{" + n + "} \\cdot 360° = " + a + "°") + ".",
{ ctx: "angle", guide: [G("Fréquence " + M("\\frac{" + k + "}{" + n + "}") + " (fraction ou décimal) ?", k / n, M(fT(k / n)) + "."), G("Angle = fréquence × 360° ?", a, M(a + "°") + ".")], traps: [TR(r6(100 * k / n), "C'est un pourcentage ; un tour complet fait 360°."), TR(r6(180 * k / n), "Le cercle entier fait 360°, pas 180°.")] }); },
() => { const a = pk([36, 54, 72, 90, 108, 126, 144, 162, 18]), f = r6(100 * a / 360);
return QN("Dans un diagramme circulaire, un secteur mesure " + M(a + "°") + ". Quelle fréquence (en %) représente-t-il ?", f, M("\\frac{" + a + "}{360} = " + N(r6(a / 360)) + " = " + N(f) + "\\,\\%") + ".",
{ ctx: "angle-vers-pourcent", guide: [G("Fraction du tour " + M("\\frac{" + a + "}{360}") + " en décimal ?", a / 360, M(N(r6(a / 360))) + "."), G("En pour cent ?", f, M(N(f) + "\\,\\%") + ".")], traps: [TR(a, "C'est l'angle ; divise par 360."), TR(r6(100 * a / 180), "Un tour complet fait 360°.")] }); },
() => { const n = pk([120, 180, 240, 360, 600]), a = pk([30, 45, 60, 90, 120, 150].filter((x) => (n * x) % 360 === 0)) , k = n * a / 360;
return QN("Un diagramme circulaire représente les " + M(n) + " élèves d'une école. Le secteur « vélo » mesure " + M(a + "°") + ". Combien d'élèves viennent à vélo ?", k, M("\\frac{" + a + "}{360} \\cdot " + n + " = " + k) + " élèves.",
{ ctx: "angle-vers-effectif", guide: [G("Fraction du tour " + M("\\frac{" + a + "}{360}") + " (fraction ou décimal) ?", a / 360, M(fT(a / 360)) + "."), G("Effectif ?", k, M(k) + " élèves.")], traps: [TR(a, "C'est l'angle, pas un nombre d'élèves."), TR(r6(n * a / 100), "L'angle se compare à 360°, pas à 100.")] }); },
],
};


const ST = {
1: [
() => { const n = pk([5, 6, 8]), xs = Array.from({ length: n }, () => R.int(2, 30)), m = sum(xs) / n; if (!Number.isInteger(m * 4)) return null;
return QN("Calcule la moyenne de la série : " + lst(xs) + ".", m, M("\\frac{" + xs.join(" + ") + "}{" + n + "} = \\frac{" + sum(xs) + "}{" + n + "} = " + N(m)) + ".",
{ ctx: "moyenne", guide: [G("Somme des valeurs ?", sum(xs), M(sum(xs)) + "."), G("Moyenne (somme ÷ nombre de valeurs) ?", m, M(sum(xs) + " \\div " + n + " = " + N(m)) + ".")], traps: [TR(med(srt(xs)), "C'est la médiane ; la moyenne = somme ÷ effectif."), TR(r6(sum(xs) / (n - 1)), "On divise par le nombre de valeurs (" + n + ").")] }); },
() => { const vals = [4, 4.5, 5, 5.5, 6], effs = vals.map(() => R.int(1, 6)), n = sum(effs), s = sum(vals.map((v, i) => v * effs[i])), m = r6(s / n); if (!Number.isInteger(m * 100)) return null;
return QN("Notes d'un test : " + tab(vals, effs, "note", "effectif") + ". Calcule la moyenne de la classe (au centième).", m, "Moyenne pondérée : " + M("\\frac{" + vals.map((v, i) => N(v) + " \\cdot " + effs[i]).join(" + ") + "}{" + n + "} = \\frac{" + N(s) + "}{" + n + "} = " + N(m)) + ".",
{ ctx: "ponderee", guide: [G("Somme des notes × effectifs ?", s, M(N(s)) + "."), G("Effectif total ?", n, M(n) + "."), G("Moyenne ?", m, M(N(m)) + ".")], traps: [TR(r6(sum(vals) / vals.length), "Chaque note compte autant de fois que son effectif (moyenne pondérée)."), TR(r6(s / vals.length), "On divise par l'effectif total, pas par le nombre de notes différentes.")] }); },
() => { const base = R.int(10, 40), xs = [base, base + R.int(1, 5), base, base + R.int(6, 9), base + R.int(10, 14), base - R.int(1, 4), base], s = xs.slice().sort(() => R.rand() - 0.5);
return QN("Quel est le mode de la série : " + lst(s) + " ?", base, "Le mode est la valeur qui apparaît le plus souvent : " + M(base) + " (3 fois).",
{ shownOk: true, ctx: "mode", guide: [G("Quelle valeur apparaît le plus souvent ?", base, M(base) + ", 3 fois.")], traps: [TR(3, "3, c'est le nombre de fois ; le mode est la valeur."), TR(r6(sum(xs) / xs.length), "Le mode n'est pas la moyenne.")] }); },
],
2: [
() => { const n = pk([7, 8, 9, 10]), xs = Array.from({ length: n }, () => R.int(1, 40)), s = srt(xs), m = med(s);
return QN("Donne la médiane de la série : " + lst(xs) + ".", m, "Série triée : " + lst(s) + ". " + (n % 2 ? "Effectif impair : valeur du milieu (" + ((n + 1) / 2) + "e), " + M(N(m)) : "Effectif pair : moyenne des " + n / 2 + "e et " + (n / 2 + 1) + "e valeurs, " + M("\\frac{" + s[n / 2 - 1] + " + " + s[n / 2] + "}{2} = " + N(m))) + ".",
{ shownOk: true, ctx: n % 2 ? "mediane-impair" : "mediane-pair", guide: [G("On trie la série. Plus petite valeur ?", s[0], M(s[0]) + " (série triée : " + s.join(" ; ") + ")."), G("Médiane ?", m, M(N(m)) + ".")], traps: [TR(n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2, "Il faut d'abord TRIER la série."), TR(r6(sum(xs) / n), "C'est la moyenne.")] }); },
() => { const n = pk([4, 5]), xs = Array.from({ length: n - 1 }, () => R.int(6, 12) / 2) , target = pk([4.5, 5]), miss = r6(target * n - sum(xs)); if (miss < 1 || miss > 6 || !Number.isInteger(miss * 2)) return null;
return QN(who() + " a eu les notes " + lst(xs) + ". Quelle note lui faut-il au prochain test pour avoir exactement " + M(N(target)) + " de moyenne ?", miss, "Il faut une somme de " + M(N(target) + " \\cdot " + n + " = " + N(target * n)) + " ; on a déjà " + M(N(sum(xs))) + " : " + M(N(target * n) + " - " + N(sum(xs)) + " = " + N(miss)) + ".",
{ ctx: "valeur-manquante", guide: [G("Somme nécessaire (" + n + " notes de moyenne " + N(target).replace("{,}", ",") + ") ?", target * n, M(N(target * n)) + "."), G("Somme actuelle ?", sum(xs), M(N(sum(xs))) + "."), G("Note nécessaire ?", miss, M(N(miss)) + ".")], traps: [TR(target, "Il faut compenser les notes précédentes."), TR(r6(target * (n - 1) - sum(xs) + target), "La moyenne porte sur " + n + " notes au total.")] }); },
() => { const vals = [1, 2, 3, 4, 5], effs = vals.map(() => R.int(1, 6)), n = sum(effs); if (n % 2 === 0) return null; const s = vals.flatMap((v, i) => Array(effs[i]).fill(v)), m = med(s), pos = (n + 1) / 2;
return QN("Nombre de pièces d'un appartement : " + tab(vals, effs, "pièces", "effectif") + ". Quelle est la médiane du nombre de pièces ?", m, "Effectif total " + M(n) + " (impair) : la médiane est la " + pos + "e valeur. Effectifs cumulés : " + effs.map((_, i) => sum(effs.slice(0, i + 1))).join(", ") + " → " + M(m) + " pièces.",
{ shownOk: true, ctx: "mediane-tableau", guide: [G("Effectif total ?", n, M(n) + "."), G("Rang de la médiane (" + M("\\frac{n + 1}{2}") + ") ?", pos, M(pos) + "e valeur."), G("Valeur à ce rang (effectifs cumulés) ?", m, M(m) + ".")], traps: [TR(3, "La médiane n'est pas la valeur du milieu du tableau : compte les effectifs."), TR(r6(sum(vals.map((v, i) => v * effs[i])) / n), "C'est la moyenne.")] }); },
],
3: [
() => { const n = pk([4, 5, 6]), m0 = R.int(5, 20), xs = Array.from({ length: n }, () => m0 + R.int(-6, 6)), m = sum(xs) / n, v = sum(xs.map((x) => (x - m) ** 2)) / n, sd = Math.sqrt(v); if (!Number.isInteger(m * 2)) return null;
return QRd("Calcule l'écart-type " + M("\\sigma") + " de la série " + lst(xs) + " (au centième).", sd, "Moyenne " + M(N(m)) + " ; variance " + M("\\frac{" + xs.map((x) => "(" + x + " - " + N(m) + ")^2").join(" + ") + "}{" + n + "} \\approx " + N(Math.round(v * 100) / 100)) + " ; " + M("\\sigma = \\sqrt{\\text{variance}} \\approx " + N(Math.round(sd * 100) / 100)) + ".", 0.01,
{ ctx: "ecart-type", guide: [G("Moyenne ?", m, M(N(m)) + "."), Gd("Variance (moyenne des carrés des écarts) ≈ ? (au centième)", v, M("\\approx " + N(Math.round(v * 100) / 100)) + ".", 0.01), Gd("Écart-type " + M("\\sigma") + " ≈ ?", sd, M("\\approx " + N(Math.round(sd * 100) / 100)) + ".", 0.01)], traps: [TR(r6(v), "C'est la variance ; l'écart-type est sa racine."), TR(r6(Math.sqrt(v * n / (n - 1))), "Ici, on divise par n (" + n + "), pas par n − 1.")] }); },
() => { const sd = pk([1.2, 1.5, 2, 2.5, 3.4, 0.8]), k = pk([2, 3, 10]), m = R.int(10, 40);
return QN("Une série a une moyenne de " + M(m) + " et un écart-type de " + M(N(sd)) + ". On multiplie toutes les valeurs par " + M(k) + ". Quel est le nouvel écart-type ?", r6(sd * k), "Multiplier toutes les valeurs par " + k + " multiplie aussi les écarts à la moyenne par " + k + " : " + M("\\sigma' = " + k + " \\cdot " + N(sd) + " = " + N(r6(sd * k))) + ".",
{ ctx: "transformation", guide: [G("Les écarts à la moyenne sont multipliés par combien ?", k, M(k) + "."), G("Nouvel écart-type ?", r6(sd * k), M(N(r6(sd * k))) + ".")], traps: [TR(sd, "La dispersion change : les écarts sont multipliés par " + k + "."), TR(r6(sd * k * k), "C'est la variance qui est multipliée par " + k + "² ; l'écart-type par " + k + ".")] }); },
() => { const sd = pk([1.5, 2, 2.5, 3]), c = pk([3, 5, 10]), m = R.int(10, 40), ask = pk(["moyenne", "sigma"]);
return ask === "moyenne"
? QN("Une série a une moyenne de " + M(m) + " et un écart-type de " + M(N(sd)) + ". On ajoute " + M(c) + " à toutes les valeurs. Quelle est la nouvelle moyenne ?", m + c, "Toutes les valeurs augmentent de " + c + " : la moyenne aussi, " + M(m + " + " + c + " = " + (m + c)) + " (l'écart-type, lui, ne change pas).", { ctx: "decalage-moyenne", guide: [G("Nouvelle moyenne ?", m + c, M(m + c) + ".")], traps: [TR(m, "Toutes les valeurs augmentent : la moyenne aussi."), TR(m * c, "On ajoute " + c + ", on ne multiplie pas.")] })
: QN("Les scores d'une classe à un jeu ont une moyenne de " + M(m) + " points et un écart-type de " + M(N(sd)) + ". Chaque joueur reçoit un bonus de " + M(c) + " points. Quel est le nouvel écart-type ?", sd, "Ajouter la même valeur à toutes les données décale la série sans changer la dispersion : " + M("\\sigma' = " + N(sd)) + ".", { ctx: "decalage-sigma", guide: [G("Les écarts à la moyenne changent-ils ? Nouvel écart-type ?", sd, M(N(sd)) + " (inchangé).")], traps: [TR(r6(sd + c), "Ajouter une constante ne change pas les écarts à la moyenne."), TR(r6(sd * c), "On ajoute, on ne multiplie pas.")] }); },
],
};



const qs = (s) => { const h = (s.length - 1) / 2; return [med(s.slice(0, h)), med(s), med(s.slice(h + 1))]; };
const QU = {
1: [
() => { const xs = Array.from({ length: 7 }, () => R.int(2, 40)), mn = Math.min(...xs), mx = Math.max(...xs); if (mn === mx) return null;
return QN("Quelle est l'étendue de la série " + lst(xs) + " ?", mx - mn, "Étendue " + M("= \\max - \\min = " + mx + " - " + mn + " = " + (mx - mn)) + ".",
{ ctx: "etendue", guide: [G("Plus grande valeur ?", mx, M(mx) + "."), G("Plus petite valeur ?", mn, M(mn) + "."), G("Étendue ?", mx - mn, M(mx - mn) + ".")], traps: [TR(xs[xs.length - 1] - xs[0], "Il faut le max et le min, pas la dernière et la première valeur."), TR(mx + mn, "Étendue = max − min.")] }); },
() => { const e = R.int(8, 30), mn = R.int(-5, 20), mx = mn + e, c = pk([["L'étendue d'une série vaut " + M(e) + " et sa plus petite valeur " + M(mn) + ". Quelle est sa plus grande valeur ?", "max"], ["Pendant une semaine, la température minimale a été de " + M(mn) + " °C et l'étendue des températures de " + M(e) + " °C. Quelle a été la température maximale (en °C) ?", "temperature"]]);
return QN(c[0], mx, "Étendue = max − min, donc max = min + étendue = " + M(mn + " + " + e + " = " + mx) + ".",
{ ctx: c[1], guide: [G("max = min + étendue = ?", mx, M(mx) + ".")], traps: [TR(e - mn, "max = min + étendue."), TR(mn - e, "Le maximum est plus grand que le minimum.")] }); },
() => { const s = srt(Array.from({ length: 7 }, () => R.int(1, 40))), [q1, m, q3] = qs(s);
return QN("Série triée de 7 valeurs : " + lst(s) + ". Quel est le premier quartile " + M("Q_1") + " ?", q1, "Médiane : 4e valeur (" + M(m) + "). " + M("Q_1") + " : médiane des 3 premières valeurs, " + M(q1) + ".",
{ shownOk: true, ctx: "q1", guide: [G("Médiane (4e valeur) ?", m, M(m) + "."), G(M("Q_1") + " (médiane des 3 valeurs en dessous) ?", q1, M(q1) + ".")], traps: [TR(q3, "C'est Q3 ; Q1 est dans la moitié inférieure."), TR(m, "C'est la médiane.")] }); },
],
2: [
() => { const s = srt(Array.from({ length: 11 }, () => R.int(2, 40))), [q1, m, q3] = qs(s), sh = s.slice().sort(() => R.rand() - 0.5), ask = pk(["Q_3", "Q_1"]);
return QN("Série de 11 valeurs : " + lst(sh) + ". Calcule " + M(ask) + ".", ask === "Q_1" ? q1 : q3, "Série triée : " + lst(s) + ". Médiane : 6e valeur (" + M(m) + "). " + M("Q_1") + " = 3e valeur (" + M(q1) + "), " + M("Q_3") + " = 9e valeur (" + M(q3) + ").",
{ shownOk: true, ctx: "quartile-" + ask.replace("_", ""), guide: [G("On trie. Médiane (6e valeur) ?", m, M(m) + "."), G(M(ask) + " (médiane de la moitié " + (ask === "Q_1" ? "inférieure" : "supérieure") + ", 5 valeurs) ?", ask === "Q_1" ? q1 : q3, M(ask === "Q_1" ? q1 : q3) + ".")], traps: [TR(ask === "Q_1" ? q3 : q1, "Q1 est dans la moitié inférieure, Q3 dans la moitié supérieure."), TR(ask === "Q_1" ? sh[2] : sh[8], "Trie d'abord la série.")] }); },
() => { const a = R.int(5, 30), b = a + R.int(4, 20), c = pk([["Dans un diagramme en boîte, la boîte va de " + M(a) + " à " + M(b) + ". Quel est l'écart interquartile ?", "boite"], ["Pour les salaires d'une entreprise (en centaines de CHF), " + M("Q_1 = " + a) + " et " + M("Q_3 = " + b) + ". Quel est l'écart interquartile ?", "salaires"]]);
return QN(c[0], b - a, "Écart interquartile " + M("= Q_3 - Q_1 = " + b + " - " + a + " = " + (b - a)) + " (la moitié centrale des données tient dans cet intervalle).",
{ ctx: c[1], guide: [G(M("Q_3 - Q_1") + " = ?", b - a, M(b - a) + ".")], traps: [TR(a + b, "Écart = différence."), TR((a + b) / 2, "Ce n'est pas la médiane.")] }); },
() => { const s = srt(Array.from({ length: 7 }, () => R.int(5, 60))), [q1, m, q3] = qs(s), ask = pk(["% en dessous de Q1", "% entre Q1 et Q3", "% au-dessus de la médiane"]), v = ask === "% entre Q1 et Q3" ? 50 : ask === "% en dessous de Q1" ? 25 : 50;
return QN("Une boîte à moustaches résume une grande série : minimum " + M(s[0]) + ", " + M("Q_1 = " + q1) + ", médiane " + M(m) + ", " + M("Q_3 = " + q3) + ", maximum " + M(s[6]) + ". Environ quel pourcentage des valeurs est " + (ask === "% en dessous de Q1" ? "inférieur à " + M(q1) : ask === "% entre Q1 et Q3" ? "compris entre " + M(q1) + " et " + M(q3) : "supérieur à " + M(m)) + " ?", v, "Les quartiles partagent la série en quatre parts d'environ 25 % : " + (v === 25 ? "en dessous de Q1, environ 25 %." : ask === "% entre Q1 et Q3" ? "de Q1 à Q3 (la boîte), environ 50 %." : "au-dessus de la médiane, environ 50 %."),
{ ctx: "lecture-boite", guide: [G("Quelle part des valeurs (en %) se trouve entre deux quartiles voisins ?", 25, "Environ 25 %."), G("Pourcentage demandé ?", v, M(v + "\\,\\%") + ".")], traps: [TR(v === 25 ? 75 : 25, "Chaque quart de la boîte (moustache ou demi-boîte) contient environ 25 % des valeurs."), TR(v === 50 ? 100 : 50, "Compte les quarts concernés.")] }); },
],
3: [
() => { const s = srt(Array.from({ length: 11 }, () => R.int(2, 50))), [q1, m, q3] = qs(s);
return QN("Série triée de 11 valeurs : " + lst(s) + ". Calcule l'écart interquartile " + M("Q_3 - Q_1") + ".", q3 - q1, "Médiane : 6e valeur (" + M(m) + "). " + M("Q_1") + " : médiane des 5 premières, " + M(q1) + ". " + M("Q_3") + " : médiane des 5 dernières, " + M(q3) + ". Écart : " + M(q3 + " - " + q1 + " = " + (q3 - q1)) + ".",
{ shownOk: true, ctx: "eiq", guide: [G(M("Q_1") + " (3e valeur) ?", q1, M(q1) + "."), G(M("Q_3") + " (9e valeur) ?", q3, M(q3) + "."), G("Écart interquartile ?", q3 - q1, M(q3 - q1) + ".")], traps: [TR(s[10] - s[0], "C'est l'étendue ; l'écart interquartile utilise Q1 et Q3."), TR(q3 - m, "Q1, pas la médiane.")] }); },
() => { const s = srt(Array.from({ length: 15 }, () => R.int(10, 90))), [q1, m, q3] = qs(s);
return QN("Temps (en minutes) de 15 apprentis pour un exercice, triés : " + lst(s) + ". Calcule l'écart interquartile.", q3 - q1, "15 valeurs : médiane = 8e (" + M(m) + "), " + M("Q_1") + " = 4e (" + M(q1) + "), " + M("Q_3") + " = 12e (" + M(q3) + "). Écart " + M(q3 - q1) + " min.",
{ shownOk: true, ctx: "eiq-15", guide: [G("Rang de la médiane ?", 8, "8e valeur."), G(M("Q_1") + " (médiane des 7 premières, 4e valeur) ?", q1, M(q1) + "."), G(M("Q_3") + " (12e valeur) ?", q3, M(q3) + "."), G("Écart interquartile ?", q3 - q1, M(q3 - q1) + ".")], traps: [TR(s[14] - s[0], "C'est l'étendue."), TR(s[11] - s[3] === q3 - q1 ? s[10] - s[4] : s[11] - s[3], "Q1 = 4e valeur et Q3 = 12e valeur.")] }); },
() => { const s = srt(Array.from({ length: 11 }, () => R.int(10, 40))), [q1, m, q3] = qs(s), e = q3 - q1, out = q3 + 1.5 * e + R.int(1, 10), v = r6(q3 + 1.5 * e);
return QN("Pour une série, " + M("Q_1 = " + q1) + " et " + M("Q_3 = " + q3) + ". On considère comme « valeur extrême » toute valeur supérieure à " + M("Q_3 + 1{,}5 \\cdot (Q_3 - Q_1)") + ". À partir de quelle valeur une donnée est-elle extrême ?", v, "Écart interquartile " + M(e) + " ; " + M(q3 + " + 1{,}5 \\cdot " + e + " = " + N(v)) + ". (Par exemple " + M(N(out)) + " serait une valeur extrême.)",
{ ctx: "valeur-extreme", guide: [G("Écart interquartile ?", e, M(q3 + " - " + q1 + " = " + e) + "."), G("Seuil " + M("Q_3 + 1{,}5 \\cdot " + e) + " ?", v, M(N(v)) + ".")], traps: [TR(r6(q1 + 1.5 * e), "On part de Q3 (le haut de la boîte)."), TR(q3 + e, "N'oublie pas le facteur 1,5.")] }); },
],
};

const PROBS = {
statfreq: [() => P("Sondage auprès de 40 apprentis sur leur moyen de transport : train 14, bus 10, vélo 6, voiture 10.", [["a) Fréquence du train (%)", 35], ["b) Angle du secteur « vélo » (degrés)", 54], ["c) Pourcentage de ceux qui ne viennent pas en voiture (%)", 75]], ["14 ÷ 40.", "6/40 · 360°."], "a) 35 % ; b) " + M("\\frac{6}{40} \\cdot 360° = 54°") + " ; c) " + M("\\frac{30}{40} = 75\\,\\%") + ".")],
stats: [() => P("Notes de 6 tests : 4 ; 5,5 ; 4,5 ; 5 ; 6 ; 5.", [["a) Moyenne", 5], ["b) Médiane", 5], ["c) Note au 7e test pour une moyenne de 5,1", 5.7]], ["Somme 30.", "5,1 · 7 = 35,7."], "a) " + M("30 \\div 6 = 5") + " ; b) série triée 4 ; 4,5 ; 5 ; 5 ; 5,5 ; 6 : " + M("5") + " ; c) " + M("35{,}7 - 30 = 5{,}7") + ".")],
quartiles: [() => P("Série triée de 11 valeurs : 3 ; 5 ; 6 ; 8 ; 9 ; 10 ; 12 ; 13 ; 15 ; 18 ; 30.", [["a) Médiane", 10], ["b) Écart interquartile", 9], ["c) Seuil des valeurs extrêmes Q3 + 1,5 · EIQ", 28.5]], ["6e valeur.", "Q1 = 6, Q3 = 15."], "a) 10 ; b) " + M("15 - 6 = 9") + " ; c) " + M("15 + 13{,}5 = 28{,}5") + " : 30 est une valeur extrême.")],
trigcercle: [() => P("On considère l'angle de 150°.", [["a) En radians, c'est k·π/6 : que vaut k ?", 5], ["b) Quadrant", 2], ["c) Signe du cosinus (1 ou −1)", -1]], ["150 ÷ 30 = 5.", "Entre 90° et 180°."], "a) " + M("\\frac{5\\pi}{6}") + " ; b) quadrant 2 ; c) négatif : " + M("\\cos 150° = -\\frac{\\sqrt{3}}{2}") + ".")],
trigfn: [() => P("f(x) = 3 sin(2x) + 1 (x en degrés).", [["a) Valeur maximale", 4], ["b) Période (degrés)", 180], ["c) Premier x > 0 où f est maximale (degrés)", 45]], ["sin vaut au plus 1.", "360 ÷ 2."], "a) " + M("3 + 1 = 4") + " ; b) " + M("180°") + " ; c) " + M("2x = 90°") + ", " + M("x = 45°") + ".")],
sinlaw: [() => P("Dans le triangle ABC : a = 7, b = 8 et γ = 60°.", [["a) c² (théorème du cosinus)", 57], ["b) c (au centième)", Math.sqrt(57), 0.01], ["c) Aire (au centième)", 14 * Math.sqrt(3), 0.01]], ["49 + 64 − 2 · 7 · 8 · 0,5.", "½ · 7 · 8 · sin 60°."], "a) " + M("49 + 64 - 56 = 57") + " ; b) " + M("\\sqrt{57} \\approx 7{,}55") + " ; c) " + M("14\\sqrt{3} \\approx 24{,}25") + ".")],
trigeq: [() => P("On résout 2 sin x = 1 pour 0° ≤ x < 360°.", [["a) sin x (décimal)", 0.5], ["b) Plus petite solution (degrés)", 30], ["c) Plus grande solution (degrés)", 150]], ["On divise par 2.", "sin(180° − x) = sin x."], "a) 0,5 ; b) 30° ; c) 150°.")],
trigassoc: [() => P("On sait que sin α = 0,6 et que α est aigu.", [["a) cos α", 0.8], ["b) sin(180° − α)", 0.6], ["c) cos(180° + α)", -0.8]], ["cos² α = 1 − 0,36.", "180° + α : point symétrique par rapport à l'origine."], "a) 0,8 ; b) 0,6 ; c) −0,8.")],
trigeq2: [() => P("La marée d'un port : h(t) = 4 + 2 sin(30t) (m, t en heures).", [["a) Hauteur maximale (m)", 6], ["b) Période (h)", 12], ["c) Heure de la première marée haute", 3]], ["sin vaut au plus 1.", "360 ÷ 30."], "a) 6 m ; b) 12 h ; c) " + M("30t = 90") + ", " + M("t = 3") + " h.")],
triaire: [() => P("Un terrain triangulaire a deux côtés de 40 m et 30 m qui forment un angle de 60°.", [["a) Aire (m², à l'unité)", 300 * Math.sqrt(3), 1], ["b) Troisième côté (m, au dixième)", Math.sqrt(1300), 0.1], ["c) Prix à 85 CHF le m² (CHF, à la centaine)", 85 * 300 * Math.sqrt(3), 100]], ["½ · 40 · 30 · sin 60°.", "Théorème du cosinus."], "a) " + M("600 \\cdot \\frac{\\sqrt{3}}{2} \\approx 520") + " m² ; b) " + M("\\sqrt{1600 + 900 - 1200} = \\sqrt{1300} \\approx 36{,}1") + " m ; c) ≈ 44'200 CHF.")],
droites: [() => P("Une droite passe par A(−1 ; 5) et B(3 ; −3).", [["a) Pente", -2], ["b) Ordonnée à l'origine", 3], ["c) Pente d'une perpendiculaire (fraction acceptée)", 0.5]], ["Δy ÷ Δx.", "5 = −2 · (−1) + h."], "a) " + M("\\frac{-8}{4} = -2") + " ; b) " + M("h = 3") + " ; c) " + M("\\frac{1}{2}") + " (produit des pentes : −1).")],
droitesinter: [() => P("Offre A : 20 CHF + 1,50 CHF par km. Offre B : 50 CHF + 0,90 CHF par km.", [["a) Prix de A pour 40 km (CHF)", 80], ["b) Nombre de km où les offres coûtent pareil", 50], ["c) Prix commun pour ce kilométrage (CHF)", 95]], ["20 + 1,5 · 40.", "1,5x + 20 = 0,9x + 50."], "a) 80 ; b) " + M("0{,}6x = 30") + ", " + M("x = 50") + " ; c) " + M("20 + 75 = 95") + " CHF.")],
recipaff: [() => P("Un forfait téléphone coûte f(x) = 0,5x + 12 CHF pour x Go.", [["a) Prix pour 10 Go (CHF)", 17], ["b) Nombre de Go pour une facture de 20 CHF", 16], ["c) f⁻¹(15)", 6]], ["f(10).", "0,5x + 12 = 20."], "a) 17 ; b) " + M("x = (20 - 12) \\div 0{,}5 = 16") + " ; c) " + M("(15 - 12) \\div 0{,}5 = 6") + ".")],
};


if (!NOTIONS.find((n) => n.id === "recipaff")) {
const at = NOTIONS.findIndex((n) => n.id === "droitesinter");
NOTIONS.splice(at + 1, 0, { id: "recipaff", theme: "fa", label: "Réciproque d'une fonction affine", ex: "f(x) = 2x + 3 \\Rightarrow f^{-1}(x) = \\frac{x - 3}{2}", CH: null, FR: null, MP: [13, "S1"] });
if (typeof ORDRE !== "undefined") ORDRE.MP.recipaff = (ORDRE.MP.droites ?? 39) + 0.5;
if (typeof ORDRE_THEME !== "undefined") ORDRE_THEME.MP.recipaff = "FA";
LESSONS_EXTRA.recipaff = ["Fonction réciproque", "La réciproque \\(f^{-1}\\) fait le chemin inverse de \\(f\\).", "Si \\(f(a) = b\\), alors \\(f^{-1}(b) = a\\). Pour \\(f(x) = ax + b\\) : on écrit \\(y = ax + b\\), on isole \\(x\\) (retirer \\(b\\), puis diviser par \\(a\\)), et on renomme : \\(f^{-1}(x) = \\frac{x - b}{a}\\). Le graphique de \\(f^{-1}\\) est le symétrique de celui de \\(f\\) par rapport à la droite \\(y = x\\).",
["\\(f(x) = 2x + 3\\) : \\(f^{-1}(x) = \\frac{x - 3}{2}\\)", "\\(f(1) = 5\\), donc \\(f^{-1}(5) = 1\\)"], "\\(f^{-1}(x)\\) n'est pas \\(\\frac{1}{f(x)}\\) : c'est la fonction qui « défait » \\(f\\)."];
}

const tf = NOTIONS.find((n) => n.id === "trigfn");
if (tf && tf.MP == null) { tf.MP = [13, "S2"]; if (typeof ORDRE !== "undefined") ORDRE.MP.trigfn = (ORDRE.MP.trigcercle ?? 43) + 0.5; if (typeof ORDRE_THEME !== "undefined") ORDRE_THEME.MP.trigfn = "TG"; }


SL[2].push(() => { const a = R.int(4, 12), b = R.int(4, 12), ga = pk([35, 40, 50, 55, 65, 70, 80, 100, 110, 120]), c2 = a * a + b * b - 2 * a * b * Math.cos(ga * D2R), c = Math.sqrt(c2), w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
if (c2 < 4) return null;
return QRd("Dans le triangle " + M("ABC") + ", " + M("a = " + a) + " cm, " + M("b = " + b) + " cm et " + M("\\gamma = " + ga + "°") + ". " + w + " écrit : « " + M("c = " + a + "^2 + " + b + "^2 - 2 \\cdot " + a + " \\cdot " + b + " \\cdot \\cos " + ga + "° \\approx " + N(Math.round(c2 * 100) / 100)) + " cm ». Trouve l'erreur, puis calcule " + M("c") + " (au centième, en cm).", c,
"Erreur : le théorème du cosinus donne " + M("c^2") + ", pas " + M("c") + " : " + M("c^2 = a^2 + b^2 - 2ab\\cos\\gamma \\approx " + N(Math.round(c2 * 100) / 100)) + ", donc " + M("c \\approx \\sqrt{" + N(Math.round(c2 * 100) / 100) + "} \\approx " + N(Math.round(c * 100) / 100)) + " cm. (Contrôle : " + M("c") + " doit être plus petit que " + M("a + b = " + (a + b)) + ".)",
0.01, { ctx: "erreur", guide: [Gd(M("c^2 = " + a + "^2 + " + b + "^2 - 2 \\cdot " + a + " \\cdot " + b + " \\cdot \\cos " + ga + "°") + " ≈ ? (au centième)", c2, M("\\approx " + N(Math.round(c2 * 100) / 100)) + ".", 0.01), Gd(M("c = \\sqrt{c^2}") + " ≈ ? (au centième)", c, M("\\approx " + N(Math.round(c * 100) / 100)) + " cm.", 0.01)],
traps: [TR(c2, "C'est la valeur de " + w + " : c'est " + M("c^2") + " ; il reste la racine carrée.")] }); });



const RES = () => { let a, b; do { a = R.int(4, 11); b = R.int(5, 12); } while (b - a < 2); const ga = pk([40, 50, 60, 70, 80, 100, 110]),
c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(ga * D2R)), al = Math.asin(a * Math.sin(ga * D2R) / c) / D2R, be = 180 - ga - al, A = 0.5 * a * b * Math.sin(ga * D2R);
return { a, b, ga, c, al, be, A, r2: (v) => N(Math.round(v * 100) / 100), r1: (v) => N(Math.round(v * 10) / 10) }; };
SL[3].push(() => { const { a, b, ga, c, al, be, A, r1, r2 } = RES();
return QRd("Résous complètement le triangle " + M("ABC") + " : " + M("a = " + a) + " cm, " + M("b = " + b) + " cm et " + M("\\gamma = " + ga + "°") + ". Calcule " + M("c") + ", puis " + M("\\alpha") + ", puis " + M("\\beta") + ". Donne " + M("\\beta") + " (au dixième de degré).", be,
M("c^2 = " + a * a + " + " + b * b + " - " + 2 * a * b + "\\cos " + ga + "°") + ", " + M("c \\approx " + r2(c)) + " cm ; " + M("\\sin\\alpha = \\frac{" + a + " \\sin " + ga + "°}{c}") + ", " + M("\\alpha \\approx " + r1(al) + "°") + " (aigu, car " + M("a") + " n'est pas le plus grand côté) ; " + M("\\beta = 180° - " + ga + "° - \\alpha \\approx " + r1(be) + "°") + ". Pour finir, l'aire : " + M("\\frac{1}{2} \\cdot " + a + " \\cdot " + b + " \\cdot \\sin " + ga + "° \\approx " + r2(A)) + " cm².", 0.1,
{ ctx: "resolution", fig: TRI(["a = " + a, "b = " + b, "c = ?", "γ = " + ga + "°", "C"]), guide: [Gd(M("c") + " (théorème du cosinus) ≈ ? (au centième)", c, M("\\approx " + r2(c)) + " cm.", 0.01), Gd(M("\\alpha") + " (théorème du sinus, en face de " + M("a") + ") ≈ ? (au dixième)", al, M("\\approx " + r1(al) + "°") + ".", 0.1), Gd(M("\\beta = 180° - \\gamma - \\alpha") + " ≈ ?", be, M("\\approx " + r1(be) + "°") + ".", 0.1)],
traps: [TR(al, "C'est α (en face de a) ; on demande β, le dernier angle."), TR(180 - ga, "β = 180° − γ − α : il faut aussi retirer α.")] }); });
const ALL = { droites: DR, droitesinter: DI, recipaff: RF, trigcercle: TC, trigfn: TF, sinlaw: SL, trigeq: TQ, trigassoc: TA, trigeq2: T2, triaire: TAi, statfreq: SF, stats: ST, quartiles: QU };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
droites: "Pente = Δy ÷ Δx ; ordonnée à l'origine : valeur de y quand x = 0. Parallèles : même pente ; perpendiculaires : produit des pentes = −1.",
droitesinter: "Égalise les deux expressions de y, résous en x, puis calcule y. Sur l'axe des abscisses y = 0 ; sur l'axe des ordonnées x = 0.",
recipaff: "f⁻¹ défait f : si f(a) = b, alors f⁻¹(b) = a. Pour f(x) = ax + b : retire b, divise par a. Graphique : symétrique par rapport à y = x.",
trigcercle: "180° = π rad. Sur le cercle trigonométrique, un angle donne le point (cos ; sin). Angle de référence + signe du quadrant.",
trigfn: "a sin(bx) + d : amplitude |a|, période 360°/b (2π/b en radians), valeurs entre d − a et d + a.",
sinlaw: "Sinus : a/sin α = b/sin β = c/sin γ (un côté et l'angle en face). Cosinus : c² = a² + b² − 2ab cos γ (deux côtés et l'angle compris, ou trois côtés).",
trigeq: "Angle de référence, puis deux solutions sur un tour : sin → x et 180° − x ; cos → x et 360° − x ; tan → x et x + 180°.",
trigassoc: "Dessine les angles sur le cercle : −α (symétrie horizontale), 180° − α (verticale), 180° + α (centre). sin² + cos² = 1 ; le quadrant donne le signe.",
trigeq2: "Modèle d + a sin(bt) : valeurs de d − a à d + a, période 360/b. Pour sin(bx) = k : résous en u = bx (plusieurs tours), puis divise par b.",
triaire: "Aire = ½ ab sin γ (deux côtés et l'angle compris). Parallélogramme : ab sin α. Polygones réguliers : découpe en triangles.",
statfreq: "Fréquence = effectif ÷ total (× 100 pour des %). Diagramme circulaire : angle = fréquence × 360°. Effectif cumulé : on additionne.",
stats: "Moyenne = somme ÷ effectif (pondérée avec un tableau). Médiane : on trie, valeur du milieu. Écart-type : racine de la moyenne des carrés des écarts.",
quartiles: "Trie la série. Étendue = max − min. Q1 et Q3 : médianes des moitiés inférieure et supérieure. Écart interquartile = Q3 − Q1.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
droites: ["Pente, lecture graphique, équation par deux points", "Parallèle, perpendiculaire, paramètre", "Système, point sur une droite, modéliser"],
droitesinter: ["Intersection, axes, droite horizontale", "Offres, droite par deux points, médiatrice", "Aire d'un triangle, rencontre, hauteur"],
recipaff: ["f⁻¹(b), point symétrique, opération inverse", "Expression de f⁻¹, conversion °C/°F, symétrie", "Taxi, reconstruire f, intersection avec y = x"],
trigcercle: ["Degrés ↔ radians, quadrants", "Valeurs exactes, coordonnées, angle depuis sin ou cos", "Tangente, radians, angles de plus d'un tour"],
trigfn: ["Maximum, amplitude, position du maximum", "Période en degrés ou en radians, image", "a et d depuis max et min, zéros, premier maximum"],
sinlaw: ["Théorème du sinus : côté, troisième angle, angle", "Théorème du cosinus : côté, distances, parallélogramme", "Angle par le cosinus, bouée, résolution complète"],
trigeq: ["sin x = k, cos x = k, valeurs clés", "tan x = k, isoler, 2 sin x + 1 = 0", "sin x = cos x, isoler, carré"],
trigassoc: ["Angles associés, angle de référence, Pythagore", "Complémentaires, tangente, angle obtus", "Expression, combinaison, quadrant donné"],
trigeq2: ["sin(2x) = k, max ou min d'un modèle, période", "a et d d'une sinusoïde, hauteur d'un port, heure de marée haute", "Équation du port, grande roue, cos(bx) = 0"],
triaire: ["½ ab sin γ exact ou à la calculatrice, parallélogramme", "Terrain, angle depuis l'aire, triangle équilatéral", "Randonneurs, hexagone, hauteur"],
statfreq: ["Fréquence, effectif depuis un %, tableau", "Effectif cumulé, mode, fréquence cumulée", "Angle d'un secteur, angle vers %, angle vers effectif"],
stats: ["Moyenne, moyenne pondérée, mode", "Médiane, valeur manquante, médiane d'un tableau", "Écart-type, multiplier, ajouter une constante"],
quartiles: ["Étendue, maximum, Q1", "Q1 ou Q3, boîte, lecture d'une boîte", "Écart interquartile (11 et 15 valeurs), valeurs extrêmes"],
});
})();

