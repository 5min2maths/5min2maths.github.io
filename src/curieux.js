// Questions curieuses (21.11, demande de l'auteur : « des questions où le savoir mathématique est plus dissimulé »).
// Une situation de la vie ou un paradoxe : l'élève PARIE d'abord (intuition), puis VÉRIFIE par un calcul, puis on lui
// dit quel outil il a utilisé. Facultatif, sans effet sur le Mathélo. Familles : « Vrai ou arnaque ? » (pourcentages,
// prix, graphiques), « Ton intuition te trompe ? » (paradoxes), « Estime ! » (Fermi : réponse dans une fourchette, calc.range),
// « Énigme » (logique, dénombrement, accessibles dès la 9e) et « Maths de tous les jours » (recette, abonnements, pente…).
// Un élément = { key, fam, uses: [notions nécessaires, déjà vues], outil, make() } ;
// make() rend { titre, q, fig?, bet: { q, choices, good }, calc: { label, value, round?, unit? }, reveal }.
// Valeurs tirées au hasard (graine dans le code « cur-<key>-<graine> »), jamais triviales ; contextes variés.
const CURIEUX = [];
const CUR_FAM = { arnaque: { label: "Vrai ou arnaque ?", ic: "🕵️" }, paradoxe: { label: "Ton intuition te trompe ?", ic: "🤯" }, fermi: { label: "Estime !", ic: "🔭" }, enigme: { label: "Énigme", ic: "🧩" }, quotidien: { label: "Maths de tous les jours", ic: "🧭" } };
(function () {
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  // Nombre en TeX : virgule décimale, ' des milliers.
  const N = (v, k) => { if (k !== undefined) v = +(+v).toFixed(k); let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
  const T = (v, k) => M(N(v, k));
  const chf = (v) => M(N(v, Number.isInteger(r6(v)) ? 0 : 2).replace(/\{,\}(\d)$/, "{,}$10") + "\\ \\text{CHF}");
  const pc = (v, k) => M(N(v, k) + "\\,\\%");
  const pk = R.pick, add = (o) => CURIEUX.push(o);

  // ===================== Vrai ou arnaque ? =====================
  add({ key: "soldes", fam: "arnaque", uses: ["pct"], outil: "les pourcentages successifs : on multiplie les coefficients (×0,7 puis ×0,8), on n'additionne pas les %.",
    make() {
      const a = pk([20, 30, 40]), b = pk([10, 20, 25]), P = pk([80, 120, 150, 160, 200, 240]), f = (1 - a / 100) * (1 - b / 100), red = r6(100 - 100 * f);
      const obj = pk(["une veste", "des baskets", "un sac à dos", "une trottinette"]);
      return { titre: "Double réduction", q: "En vitrine : « " + pc(a) + " sur tout le magasin, et encore " + pc(b) + " à la caisse : " + pc(a + b) + " de réduction ! »",
        bet: { q: "Cette publicité dit-elle vrai ?", choices: ["Oui : c'est bien " + pc(a + b), "Arnaque : la réduction est plus petite", "Arnaque : la réduction est plus grande"], good: 1 },
        calc: { label: "Combien paies-tu " + obj + " affiché" + (obj.startsWith("des") ? "s" : obj === "une veste" || obj === "une trottinette" ? "e" : "") + " " + chf(P) + " ? (en CHF)", value: r6(P * f), round: 0.01 },
        reveal: "−" + a + " % : on paie " + pc(100 - a) + ", donc " + M(N(P) + " \\cdot " + N(1 - a / 100) + " = " + N(P * (1 - a / 100))) + ". Puis −" + b + " % <b>sur ce nouveau prix</b> : " + M(N(P * (1 - a / 100)) + " \\cdot " + N(1 - b / 100) + " = " + N(P * f)) + " CHF. Au total, on paie " + pc(100 * f) + " du prix : la réduction est de " + pc(red) + ", pas de " + pc(a + b) + "." };
    } });
  add({ key: "yoyo", fam: "arnaque", uses: ["pct"], outil: "les pourcentages : une hausse puis une baisse du même pourcentage ne s'annulent pas (×1,2 puis ×0,8 = ×0,96).",
    make() {
      // Prix et variations réalistes par objet (commentaire testeur du 21.11 : « prix pas très cohérent »).
      const w = pk([
        { s: "Une action", v: "vaut", P: [40, 80, 120, 250], p: [10, 20, 25], t: ["Lundi", "Mardi", "mardi soir"], up: "gagne", dn: "perd", pr: "elle" },
        { s: "Un jeu vidéo", v: "coûte", P: [40, 60, 80], p: [10, 20, 25], t: ["Pour sa sortie", "Un mois plus tard", "après ces deux changements"], up: "augmente de", dn: "baisse de", pr: "il" },
        { s: "Un vélo électrique", v: "coûte", P: [2000, 2500, 3200], p: [10, 20], t: ["Au printemps", "En automne", "en automne"], up: "augmente de", dn: "baisse de", pr: "il" },
        { s: "Un abonnement de streaming", v: "coûte", P: [15, 20, 25], p: [20, 25], t: ["En janvier", "En juin", "en juin"], up: "augmente de", dn: "baisse de", pr: "il" }]);
      const p = pk(w.p), P = pk(w.P), f = (1 + p / 100) * (1 - p / 100), u = w.s.includes("abonnement") ? " CHF par mois" : " CHF";
      return { titre: "Montagnes russes", q: w.s + " " + w.v + " " + T(P) + u + ". " + w.t[0] + ", son prix " + w.up + " " + pc(p) + ". " + w.t[1] + ", il " + w.dn + " " + pc(p) + ".",
        bet: { q: "Finalement, on est revenu…", choices: ["au-dessus de " + T(P) + " CHF", "exactement à " + T(P) + " CHF", "en dessous de " + T(P) + " CHF"], good: 2 },
        calc: { label: (w.v === "vaut" ? "Que vaut-" + w.pr : "Combien coûte-t-" + w.pr) + " " + w.t[2] + " ? (en CHF)", value: r6(P * f), round: 0.01 },
        reveal: "D'abord : " + M(N(P) + " \\cdot " + N(1 + p / 100) + " = " + N(P * (1 + p / 100))) + ". Ensuite, la baisse de " + p + " % porte sur ce <b>nouveau</b> prix, plus grand : " + M(N(P * (1 + p / 100)) + " \\cdot " + N(1 - p / 100) + " = " + N(P * f)) + ". Au total ×" + N(f).replace("{,}", ",") + " : on a perdu " + pc(100 - 100 * f) + "." };
    } });
  add({ key: "format", fam: "arnaque", uses: ["prop"], outil: "la proportionnalité : comparer des prix, c'est comparer le prix d'une même quantité (prix au litre).",
    make() {
      const A = pk([1.8, 1.95, 2.1, 2.4]), pl = A / 1.5, k = pk([0.9, 0.94, 1.06, 1.1]), B = Math.round((pl * 1.98 * k) / 0.05) * 0.05, pl2 = B / 1.98, cheap = pl2 < pl ? 1 : 0;
      const drink = pk(["l'eau gazeuse", "le thé froid", "le jus de pomme"]);
      return { titre: "Le grand format", q: "Au magasin, " + drink + " existe en bouteille de " + M("1{,}5\\ \\text{L}") + " à " + chf(A) + ", ou en pack de " + M("6") + " canettes de " + M("33\\ \\text{cl}") + " à " + chf(B) + ".",
        bet: { q: "Lequel est le moins cher, à quantité égale ?", choices: ["La bouteille de 1,5 l", "Le pack de 6 canettes"], good: cheap },
        calc: { label: "Prix d'un litre avec le pack (en CHF, au centime)", value: r6(pl2), round: 0.01 },
        reveal: "Pack : " + M("6 \\cdot 0{,}33 = 1{,}98\\ \\text{L}") + ", donc " + M(N(B) + " \\div 1{,}98 \\approx " + N(pl2, 2)) + " CHF le litre. Bouteille : " + M(N(A) + " \\div 1{,}5 = " + N(pl, 2)) + " CHF le litre. " + (cheap ? "Le pack est moins cher." : "La bouteille est moins chère : le « grand » pack n'est pas toujours la bonne affaire.") };
    } });
  add({ key: "promo", fam: "arnaque", uses: ["pct"], outil: "les pourcentages : traduire une offre en réduction, puis comparer.",
    make() {
      const o = pk([["« 3 pour le prix de 2 »", 3, 2], ["« le 2e à moitié prix »", 2, 1.5], ["« 4 pour le prix de 3 »", 4, 3]]), D = pk([20, 25, 30]), eff = r6(100 - (100 * o[2]) / o[1]);
      const good = Math.abs(eff - D) < 1e-9 ? 2 : eff > D ? 0 : 1, it = pk(["pots de confiture", "paquets de pâtes", "cahiers", "tubes de dentifrice"]);
      return { titre: "Quelle offre choisir ?", q: "Tu veux acheter " + M(o[1]) + " " + it + " identiques. Deux magasins : l'un fait " + o[0] + ", l'autre fait −" + pc(D) + " sur chaque article (même prix de départ).",
        bet: { q: "Où paies-tu le moins ?", choices: [o[0].replace(/« |»/g, "").trim(), "−" + D + " % sur chaque article", "C'est pareil"], good },
        calc: { label: "Quelle réduction en % représente " + o[0] + " ? (au dixième)", value: Math.round(eff * 10) / 10, round: 0.1 },
        reveal: "Tu paies " + N(o[2]).replace("{,}", ",") + " article" + (o[2] >= 2 ? "s" : "") + " sur " + o[1] + " : " + M("\\frac{" + N(o[2]) + "}{" + o[1] + "} " + (Number.isInteger((o[2] / o[1]) * 1000) ? "= " : "\\approx ") + N(o[2] / o[1], 3)) /* 30.11 (revue, q-cur-promo) : « = 0,75 » si exact, « 1,5 article » */ + ", soit une réduction de " + pc(eff, 1) + ". " + (good === 2 ? "Exactement autant que −" + D + " %." : good === 0 ? "C'est mieux que −" + D + " %." : "C'est moins bien que −" + D + " %.") };
    } });
  add({ key: "graphe", fam: "arnaque", uses: ["pct", "diagr"], outil: "la lecture critique d'un graphique : l'axe vertical ne commence pas à 0, les barres exagèrent l'écart. On calcule l'augmentation en %.",
    make() {
      const v1 = R.int(92, 97), d = R.int(2, 4), v2 = v1 + d, base = v1 - 1, k = d + 1, who = pk(["clients satisfaits (sur 100)", "élèves inscrits", "ventes (en milliers)"]);
      const Y = (v) => 150 - ((v - base) / (v2 - base)) * 115;
      let g = '<line x1="60" y1="150" x2="280" y2="150" class="f-line"/><line x1="60" y1="20" x2="60" y2="150" class="f-line"/>';
      for (let v = base; v <= v2; v++) g += '<line x1="55" y1="' + Y(v) + '" x2="60" y2="' + Y(v) + '" class="f-line"/><text x="50" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="11" class="f-txt">' + v + "</text>";
      g += '<rect x="95" y="' + Y(v1) + '" width="60" height="' + (150 - Y(v1)) + '" class="f-fill2"/><rect x="185" y="' + Y(v2) + '" width="60" height="' + (150 - Y(v2)) + '" fill="var(--margin)" fill-opacity="0.75"/>';
      g += '<text x="125" y="168" text-anchor="middle" font-size="12" class="f-txt">Avant</text><text x="215" y="168" text-anchor="middle" font-size="12" class="f-txt">Après</text>';
      const fig = '<svg class="fig" viewBox="0 0 300 176" role="img" aria-label="diagramme en barres dont l\'axe commence à ' + base + '">' + g + "</svg>";
      return { titre: "Le graphique de la pub", q: "Une publicité montre ce graphique des " + who + " : « Grâce à notre nouvelle méthode, regardez la différence ! »", fig,
        bet: { q: "La barre « Après » est " + k + " fois plus haute. Le nombre a-t-il été multiplié par " + k + " ?", choices: ["Oui, à peu près ×" + k, "Non : il a augmenté de quelques %", "On ne peut pas le savoir"], good: 1 },
        calc: { label: "De combien de % a-t-il augmenté ? (au dixième)", value: Math.round(((v2 - v1) / v1) * 1000) / 10, round: 0.1 },
        reveal: "L'axe commence à " + base + ", pas à 0 : les barres ne montrent que ce qui dépasse " + base + ". En réalité, de " + v1 + " à " + v2 + " : " + M("\\frac{" + d + "}{" + v1 + "} \\approx " + N(d / v1, 3)) + ", soit " + pc(((v2 - v1) / v1) * 100, 1) + " d'augmentation." };
    } });
  add({ key: "pizza", fam: "arnaque", uses: ["disque"], outil: "l'aire du disque : π × r². Doubler le nombre de pizzas ne double pas le diamètre !",
    make() {
      const [D, d] = pk([[40, 28], [30, 20], [32, 22], [36, 26], [34, 24]]), A1 = Math.PI * (D / 2) ** 2, A2 = 2 * Math.PI * (d / 2) ** 2;
      return { titre: "La grande ou les deux petites ?", q: "Même prix : une pizza de " + M(D + "\\ \\text{cm}") + " de diamètre, ou deux pizzas de " + M(d + "\\ \\text{cm}") + ".",
        bet: { q: "Où y a-t-il le plus à manger ?", choices: ["La grande", "Les deux petites", "C'est pareil"], good: A1 > A2 ? 0 : 1 },
        calc: { label: "Aire totale des deux petites pizzas (en cm², à l'unité)", value: Math.round(A2), round: 1 },
        reveal: "Grande : " + M("\\pi \\cdot " + D / 2 + "^2 \\approx " + N(A1, 0)) + " cm². Deux petites : " + M("2 \\cdot \\pi \\cdot " + d / 2 + "^2 \\approx " + N(A2, 0)) + " cm². " + (A1 > A2 ? "La grande gagne, alors que " + M("2 \\cdot " + d + " = " + 2 * d) + " cm semble bien plus que " + D + " cm : l'aire dépend du <b>carré</b> du rayon." : "Les deux petites gagnent, de peu : l'aire dépend du <b>carré</b> du rayon, il faut calculer.") };
    } });
  add({ key: "credit", fam: "arnaque", uses: ["pct"], outil: "le calcul du coût total et le pourcentage d'augmentation : « seulement … par mois » cache souvent un supplément.",
    make() {
      const P = pk([799, 899, 999, 1199]), n = pk([24, 36]), f = pk([1.12, 1.18, 1.25]), m = Math.ceil((P * f) / n), tot = m * n, plus = ((tot - P) / P) * 100;
      const obj = pk([["Un téléphone", "coûte"], ["Un ordinateur portable", "coûte"], ["Une console et deux jeux", "coûtent"]]);
      return { titre: "« Seulement … par mois »", q: obj[0] + " " + obj[1] + " " + chf(P) + " comptant. La pub propose : « Seulement " + chf(m) + " par mois pendant " + n + " mois ! »",
        bet: { q: "Au total, avec les mensualités, tu paies…", choices: ["à peu près le même prix", "un peu plus (moins de 5 % de plus)", "nettement plus (plus de 10 % de plus)"], good: 2 },
        calc: { label: "Combien paies-tu en tout ? (en CHF)", value: tot },
        reveal: M(m + " \\cdot " + n + " = " + N(tot)) + " CHF, soit " + M(N(tot - P)) + " CHF de plus que le prix comptant : " + pc(plus, 1) + " de plus." };
    } });
  add({ key: "tva", fam: "arnaque", sys: "CH", uses: ["pct"], outil: "les pourcentages : retrouver le prix avant une hausse, c'est diviser par 1,081, pas enlever 8,1 %.",
    make() {
      const HT = pk([200, 250, 400, 600, 1200]), TTC = r6(HT * 1.081), wrong = r6(TTC * 0.919);
      return { titre: "Le prix hors taxe", q: "En Suisse, la TVA est de " + pc(8.1) + " : le prix TTC est le prix hors taxe augmenté de 8,1 %. Un vendeur affiche " + chf(TTC) + " TTC et dit : « Pour le prix hors taxe, j'enlève 8,1 % : " + chf(wrong) + ". »",
        bet: { q: "A-t-il raison ?", choices: ["Oui, c'est le bon prix hors taxe", "Non, le vrai prix hors taxe est un peu plus élevé", "Non, le vrai prix hors taxe est un peu plus bas"], good: 1 },
        calc: { label: "Quel est le vrai prix hors taxe ? (en CHF)", value: HT, round: 0.01 },
        reveal: "TTC = HT · 1,081, donc HT = " + M(N(TTC) + " \\div 1{,}081 = " + N(HT)) + " CHF. Les 8,1 % se calculent sur le prix hors taxe, plus petit : enlever 8,1 % du prix TTC enlève trop (" + chf(r6(TTC - wrong)) + " au lieu de " + chf(r6(TTC - HT)) + ")." };
    } });
  add({ key: "points", fam: "arnaque", uses: ["pct"], outil: "la différence entre « points de pourcentage » et pourcentage d'augmentation.",
    make() {
      const t1 = pk([2, 4, 5]), d = pk([1, 2]), t2 = t1 + d, rel = (d / t1) * 100, what = pk([["Le taux d'intérêt de ton compte épargne", "ce taux"], ["Le taux de chômage d'une région", "ce taux"], ["La part d'élèves qui viennent à vélo", "cette part"]]);
      return { titre: "Le titre du journal", q: what[0] + " passe de " + pc(t1) + " à " + pc(t2) + ". Le journal titre : « Hausse de " + d + " % ! »",
        bet: { q: "Ce titre décrit-il bien la hausse ?", choices: ["Oui, c'est une hausse de " + d + " %", "Non : en proportion, la hausse est bien plus forte", "Non : la hausse est plus faible"], good: 1 },
        calc: { label: "De combien de % " + what[1] + " a-t-" + (what[1] === "cette part" ? "elle" : "il") + " augmenté, par rapport à sa valeur de départ ?", value: rel },
        reveal: "Il a gagné " + d + " <b>point" + (d > 1 ? "s" : "") + "</b> de pourcentage. Mais par rapport au départ : " + M("\\frac{" + d + "}{" + t1 + "} = " + N(d / t1)) + ", soit une hausse de " + pc(rel) + ". Les deux phrases sont différentes ; les journaux les confondent souvent." };
    } });
  add({ key: "gratuit", fam: "arnaque", uses: ["pct"], outil: "la proportionnalité et les pourcentages : « +50 % gratuit » baisse le prix unitaire de 33,3 %, pas de 50 %.",
    make() {
      const [b, red] = pk([[25, 20], [50, 100 / 3], [100, 50]]), D = pk(b === 50 ? [30, 35, 40] : b === 25 ? [20, 25, 30] : [40, 45, 50]), good = Math.abs(red - D) < 1e-9 ? 2 : red > D ? 0 : 1;
      const it = pk(["paquet de céréales", "flacon de gel douche", "sachet de bonbons"]);
      return { titre: "Plus de produit ou moins cher ?", q: "Deux offres pour le même " + it + " : « +" + pc(b) + " de produit gratuit » (même prix, plus de contenu), ou « −" + pc(D) + " sur le prix »." /* 26.11 (revue élèves, A12) : « −35 % », comme dans les choix */,
        bet: { q: "Quelle offre baisse le plus le prix de chaque gramme ?", choices: ["+" + b + " % gratuit", "−" + D + " % sur le prix", "C'est pareil"], good },
        calc: { label: "« +" + b + " % gratuit » : de combien de % baisse le prix d'un gramme ? (au dixième)", value: Math.round(red * 10) / 10, round: 0.1 },
        reveal: "Pour le même prix, tu as " + M(N(1 + b / 100)) + " fois plus : chaque gramme coûte " + M("\\frac{1}{" + N(1 + b / 100) + "} \\approx " + N(1 / (1 + b / 100), 3)) + " du prix, soit " + pc(red, 1) + " de moins. " + (good === 2 ? "Exactement comme −" + D + " %." : good === 0 ? "Mieux que −" + D + " %." : "Moins bien que −" + D + " % : « +" + b + " % » impressionne plus qu'il ne rapporte.") };
    } });

  // ===================== Ton intuition te trompe ? =====================
  add({ key: "corde", fam: "paradoxe", uses: ["disque"], outil: "le périmètre du cercle : P = 2πr. Rallonger le périmètre de L augmente le rayon de L ÷ 2π, quelle que soit la taille du cercle.",
    make() {
      const L = pk([1, 2, 3]), h = (100 * L) / (2 * Math.PI);
      return { titre: "La corde autour de la Terre", q: "On tend une corde tout autour de la Terre, le long de l'équateur (environ " + M("40\\text{'}000\\ \\text{km}") + "). Puis on la rallonge de " + M(L + "\\ \\text{m}") + " et on la soulève partout à la même hauteur.",
        bet: { q: "À quelle hauteur au-dessus du sol se trouve-t-elle ?", choices: ["Moins d'un millimètre", "Environ un centimètre", "Assez haut pour qu'un chat " + (L === 1 ? "maigre " : "") + "passe dessous"], good: 2 },
        calc: { label: "Calcule cette hauteur (en cm, au dixième)", value: Math.round(h * 10) / 10, round: 0.1 },
        reveal: "Périmètre " + M("P = 2\\pi r") + ". Si " + M("P") + " grandit de " + M(L + "\\ \\text{m}") + ", " + M("r") + " grandit de " + M("\\frac{" + L + "}{2\\pi} \\approx " + N(h / 100, 3)) + " m, soit " + M(N(h, 1) + "\\ \\text{cm}") + ". Surprise : ce résultat ne dépend pas du rayon de la Terre. Ce serait pareil autour d'un ballon de foot !" };
    } });
  add({ key: "tete", fam: "paradoxe", uses: ["disque"], outil: "le périmètre du cercle : la tête décrit un cercle de rayon plus grand (r + ta taille).",
    make() {
      const t = pk([1.55, 1.6, 1.65, 1.7]), d = 2 * Math.PI * t;
      return { titre: "La tête ou les pieds ?", q: "Imagine que tu fasses le tour de la Terre à pied, le long de l'équateur. Tu mesures " + M(t.toFixed(2).replace(".", "{,}") + "\\ \\text{m}") + ".",
        bet: { q: "Qui parcourt la plus grande distance ?", choices: ["Tes pieds", "Ta tête, de quelques millimètres", "Ta tête, de plusieurs mètres", "Les deux, exactement autant"], good: 2 },
        calc: { label: "De combien de mètres la tête parcourt-elle plus que les pieds ? (au dixième)", value: Math.round(d * 10) / 10, round: 0.1 },
        reveal: "Les pieds décrivent un cercle de rayon " + M("r") + ", la tête un cercle de rayon " + M("r + " + N(t)) + ". Différence : " + M("2\\pi (r + " + N(t) + ") - 2\\pi r = 2\\pi \\cdot " + N(t) + " \\approx " + N(d, 1)) + " m. Encore une fois, le rayon de la Terre a disparu du calcul." };
    } });
  add({ key: "vmoy", fam: "paradoxe", uses: ["vitesse"], outil: "la vitesse moyenne : distance totale ÷ durée totale (et non la moyenne des deux vitesses).",
    make() {
      const [v1, v2, d] = pk([[60, 40, 120], [30, 60, 60], [60, 90, 180], [40, 120, 120], [50, 75, 150], [80, 120, 240]]), t1 = d / v1, t2 = d / v2, vm = (2 * d) / (t1 + t2), veh = pk(["en voiture", "en scooter", "en bus"]);
      return { titre: "L'aller et le retour", q: "Tu fais " + M(d + "\\ \\text{km}") + " " + veh + " à " + M(v1 + "\\ \\text{km/h}") + " de moyenne, puis le même trajet au retour à " + M(v2 + "\\ \\text{km/h}") + ".",
        bet: { q: "Ta vitesse moyenne sur l'aller-retour est…", choices: ["exactement " + String((v1 + v2) / 2).replace(".", ",") + " km/h", "moins de " + String((v1 + v2) / 2).replace(".", ",") + " km/h", "plus de " + String((v1 + v2) / 2).replace(".", ",") + " km/h"], good: 1 },
        calc: { label: "Calcule ta vitesse moyenne (en km/h)", value: vm },
        reveal: "Aller : " + M(d + " \\div " + v1 + " = " + N(t1)) + " h ; retour : " + M(d + " \\div " + v2 + " = " + N(t2)) + " h. Vitesse moyenne : " + M(2 * d + " \\div " + N(t1 + t2) + " = " + N(vm)) + " km/h. Tu passes plus de temps à la vitesse lente : elle pèse plus dans la moyenne." };
    } });
  add({ key: "patates", fam: "paradoxe", uses: ["pct"], outil: "les pourcentages : ce qui ne change pas (la matière sèche) sert de point d'appui.",
    make() {
      const m = pk([50, 100, 200]), [w1, w2] = pk([[99, 98], [99, 97], [98, 96], [99, 96]]), dry = (m * (100 - w1)) / 100, F = dry / ((100 - w2) / 100), [food, fem] = pk([["pommes de terre", 1], ["concombres", 0], ["pastèques", 1]]), E = fem ? "elles" : "ils", fa = fem ? "faites" : "faits";
      return { titre: "Les " + food + " qui sèchent", q: "Tu as " + M(m + "\\ \\text{kg}") + " de " + food + ", " + fa + " à " + pc(w1) + " d'eau. Tu les laisses sécher au soleil, et maintenant " + E + " sont " + fa + " à " + pc(w2) + " d'eau.",
        bet: { q: "Combien pèsent-" + E + " maintenant ?", choices: ["Presque pareil (un peu moins de " + m + " kg)", "Environ les trois quarts", "Beaucoup moins : la moitié ou moins"], good: 2 },
        calc: { label: "Leur masse maintenant (en kg, au dixième ou en fraction)", value: F, round: Number.isInteger(r6(F * 10)) ? undefined : 0.1 }, /* 28.11 (testeur : 200/3 refusé, valeur stockée arrondie) */
        reveal: "La matière sèche ne s'évapore pas : " + pc(100 - w1) + " de " + m + " kg = " + M(N(dry)) + " kg. Maintenant, elle représente " + pc(100 - w2) + " de la masse : " + M(N(dry) + " \\div " + N((100 - w2) / 100) + (Number.isInteger(r6(F * 10)) ? " = " + N(F) : " \\approx " + N(Math.round(F * 10) / 10))) /* 06.12 (/contenu) : « 66,666667 » → « ≈ 66,7 », comme la réponse attendue */ + " kg. La part sèche a été multipliée par " + N((100 - w2) / (100 - w1)) + " : la masse est divisée d'autant." };
    } });
  add({ key: "monty", fam: "paradoxe", uses: ["proba"], outil: "les probabilités : ton premier choix a 1 chance sur 3 d'être bon ; l'animateur, qui sait, ne change pas cela.",
    make() {
      const c = pk([
        { n: "portes", un: "une porte", lot: "une voiture", vides: "des chèvres", d: "derrière l'une", d2: "derrière les deux autres", v: "ouvre une des deux autres, derrière laquelle il y a une chèvre", ch: "une" },
        { n: "gobelets", un: "un gobelet", lot: "une bille", vides: "rien", d: "sous l'un", d2: "sous les deux autres", v: "soulève un des deux autres : il est vide", ch: "un" },
        { n: "boîtes", un: "une boîte", lot: "un billet de concert", vides: "des chaussettes", d: "dans l'une", d2: "dans les deux autres", v: "ouvre une des deux autres : des chaussettes", ch: "une" }]);
      return { titre: "Garder ou changer ?", q: "Il y a 3 " + c.n + " : " + c.d + " se trouve " + c.lot + ", " + c.d2 + ", " + c.vides + ". Tu en choisis " + c.ch + ". L'animateur, qui sait où est le lot, " + c.v + ". Il te propose de changer pour " + (c.ch === "un" ? "le dernier" : "la dernière") + ".",
        bet: { q: "Que fais-tu ?", choices: ["Je garde mon choix", "Je change", "C'est pareil : une chance sur deux"], good: 1 },
        calc: { label: "Probabilité de gagner si tu changes (fraction)", value: 2 / 3 },
        reveal: "Ton premier choix est bon dans 1 cas sur 3 : alors changer fait perdre. Dans les 2 autres cas, tu as choisi " + c.un + " perdant" + (c.ch === "une" ? "e" : "") + ", l'animateur est <b>obligé</b> de montrer l'autre mauvais, et changer fait gagner. Donc " + M("P(\\text{gagner en changeant}) = \\frac{2}{3}") + ". Fais l'essai avec 3 cartes et un ami : sur 30 parties, tu verras." };
    } });
  add({ key: "anniv", fam: "paradoxe", uses: ["proba"], outil: "le dénombrement : avec n personnes, il y a n(n − 1) ÷ 2 paires possibles, bien plus qu'on ne croit.",
    make() {
      const n = pk([23, 25, 28, 30]), pairs = (n * (n - 1)) / 2; let q = 1; for (let k = 0; k < n; k++) q *= (365 - k) / 365; const p = (1 - q) * 100;
      return { titre: "Le même anniversaire", q: "Dans une classe de " + M(n) + " élèves, on cherche deux élèves nés le même jour de l'année (pas forcément la même année).",
        bet: { q: "La probabilité d'en trouver au moins deux est…", choices: ["très petite (moins de 10 %)", "environ 1 chance sur 2, ou plus", "presque certaine (plus de 99 %)"], good: 1 },
        calc: { label: "Combien de paires d'élèves différentes peut-on former dans cette classe ?", value: pairs },
        reveal: "Chaque élève forme une paire avec les " + (n - 1) + " autres : " + M("\\frac{" + n + " \\cdot " + (n - 1) + "}{2} = " + pairs) + " paires (on divise par 2, car la paire A-B est la même que B-A). Chacune a une petite chance d'être « gagnante », mais il y en a beaucoup : la probabilité vaut environ " + pc(p, 0) + ". Teste avec ta classe !" };
    } });
  add({ key: "pliage", sys: "CH", fam: "paradoxe", uses: ["puiss"], outil: "les puissances : chaque pliage multiplie l'épaisseur par 2, donc k pliages par 2^k.",
    make() {
      const k = pk([8, 10, 12]), e = 0.01 * 2 ** k, lune = (0.1 * 2 ** 42) / 1e6;
      return { titre: "Plier une feuille", q: "Une feuille de papier a une épaisseur de " + M("0{,}1\\ \\text{mm}") + ". À chaque pliage en deux, son épaisseur double. (En vrai, on ne réussit pas plus de 7 ou 8 pliages.)",
        bet: { q: "Si on pouvait la plier 42 fois, son épaisseur serait…", choices: ["celle d'un immeuble", "la hauteur du Cervin", "plus que la distance Terre–Lune"], good: 2 },
        calc: { label: "Épaisseur après " + k + " pliages (en cm, au dixième)", value: Math.round(e * 10) / 10, round: 0.1 },
        reveal: "Après " + k + " pliages : " + M("0{,}1 \\cdot 2^{" + k + "} = " + N(0.1 * 2 ** k)) + " mm, soit " + M(N(e, 1)) + " cm. Après 42 : " + M("0{,}1 \\cdot 2^{42}") + " mm ≈ " + M(N(Math.round(lune / 1000) * 1000)) + " km. La Lune est à environ 384'000 km : on la dépasse !" };
    } });
  add({ key: "centimes", fam: "paradoxe", uses: ["puiss"], outil: "les puissances de 2 : une croissance qui double chaque jour finit par exploser (croissance exponentielle).",
    make() {
      const big = pk([10000, 100000, 1000000]), j = pk([15, 18, 20]), vj = 2 ** (j - 1) / 100, v30 = 2 ** 29 / 100;
      return { titre: "Le cadeau qui double", q: "On te propose deux cadeaux. A : " + chf(big) + " tout de suite. B : 1 centime le 1er jour, 2 centimes le 2e, 4 le 3e… le montant double chaque jour, pendant 30 jours (tu reçois le montant du 30e jour).",
        bet: { q: "Que choisis-tu ?", choices: ["Le cadeau A", "Le cadeau B", "C'est à peu près pareil"], good: 1 },
        calc: { label: "Combien reçois-tu le " + j + "e jour avec B ? (en CHF)", value: vj, round: 0.01 },
        reveal: "Le jour " + M("n") + ", on reçoit " + M("2^{n-1}") + " centimes. Jour " + j + " : " + M("2^{" + (j - 1) + "} = " + N(2 ** (j - 1))) + " centimes = " + chf(vj) + ". Jour 30 : " + M("2^{29}") + " centimes ≈ " + chf(Math.round(v30)) + " !" };
    } });
  add({ key: "cube", fam: "paradoxe", uses: ["vol", "puiss"], outil: "l'agrandissement : longueurs ×k, aires ×k², volumes ×k³.",
    make() {
      const k = pk([2, 3]), a = pk([2, 3, 4, 5]), obj = pk(["un cube de chocolat", "une boîte cubique", "un dé en bois"]);
      return { titre: "Deux fois plus grand ?", q: "On fabrique " + obj + " d'arête " + M(a + "\\ \\text{cm}") + ". Puis un modèle " + (k === 2 ? "deux" : "trois") + " fois plus grand : toutes les longueurs sont multipliées par " + M(k) + ".",
        bet: { q: "Le volume est multiplié par…", choices: [String(k), String(k * k), String(k ** 3)], good: 2 },
        calc: { label: "Volume du grand modèle (en cm³)", value: (k * a) ** 3 },
        reveal: "Petit : " + M(a + "^3 = " + a ** 3) + " cm³. Grand : arête " + M(k * a) + " cm, " + M((k * a) + "^3 = " + (k * a) ** 3) + " cm³, soit " + M(k ** 3) + " fois plus (" + M(k + " \\cdot " + k + " \\cdot " + k) + " : une fois par dimension). C'est pour ça qu'un éléphant a des pattes si épaisses." };
    } });
  add({ key: "des", fam: "paradoxe", uses: ["proba"], outil: "les probabilités : on compte les cas favorables parmi les 36 cas également probables.",
    make() {
      const s = pk([5, 6, 8, 9, 10]), fav = 6 - Math.abs(7 - s), g = gcd(fav, 36);
      return { titre: "La somme des deux dés", q: "On lance deux dés équilibrés et on additionne les points. Ton ami parie sur " + M(s) + ", toi sur " + M(12) + ".",
        bet: { q: "Qui a le plus de chances de gagner ?", choices: ["Toi (12)", "Ton ami (" + s + ")", "C'est pareil : toutes les sommes se valent"], good: 1 },
        calc: { label: "Probabilité d'obtenir une somme de " + s + " (fraction)", value: fav / 36 },
        reveal: "Il y a " + M("6 \\cdot 6 = 36") + " résultats également probables (dé 1, dé 2). Pour 12, un seul : (6 ; 6). Pour " + s + " : " + fav + " cas, donc " + M("\\frac{" + fav + "}{36}" + (g > 1 ? " = \\frac{" + fav / g + "}{" + 36 / g + "}" : "")) + ". La somme 7 est la plus fréquente (6 cas)." };
    } });
  add({ key: "moyenne", fam: "paradoxe", uses: ["diagr"], outil: "la moyenne est sensible aux valeurs extrêmes ; la médiane l'est beaucoup moins.",
    make() {
      const n = pk([9, 19]), s = pk([4500, 5000, 5500]), boss = pk([40000, 60000, 80000]), mean = (n * s + boss) / (n + 1);
      return { titre: "Le salaire moyen", q: "Une petite entreprise : " + M(n) + " employés gagnent " + chf(s) + " par mois, la patronne " + chf(boss) + ". L'annonce d'emploi dit : « Salaire moyen chez nous : " + chf(Math.round(mean)) + " ! »",
        bet: { q: "Ce salaire moyen donne-t-il une bonne idée de ce que tu gagnerais ?", choices: ["Oui, c'est ce que gagnent la plupart", "Non : il est gonflé par un seul salaire", "Non : il est trop bas"], good: 1 },
        calc: { label: "Calcule ce salaire moyen (en CHF, à l'unité)", value: Math.round(mean), round: 1 },
        reveal: "Moyenne : " + M("\\frac{" + n + " \\cdot " + N(s) + " + " + N(boss) + "}{" + (n + 1) + "} \\approx " + N(mean, 0)) + " CHF. Pourtant, " + n + " personnes sur " + (n + 1) + " gagnent " + chf(s) + " : c'est la <b>médiane</b>. Une seule valeur extrême tire la moyenne vers le haut." };
    } });

  // ===================== Estime ! (Fermi) =====================
  // Réponse acceptée dans une fourchette (calc.range) : on juge l'ordre de grandeur et la démarche, pas la décimale.
  const P = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
  const mag = (v, opts) => { const good = opts.findIndex((o, i) => i === opts.length - 1 || v < Math.sqrt(o * opts[i + 1])); return good; };
  add({ key: "coeur", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions de durées (minutes → heures → jours → année).",
    make() {
      const b = pk([60, 70, 80]), v = b * 60 * 24 * 365, opts = [40000, 4e6, 4e7, 4e9];
      return { titre: "Boum-boum", q: "Au repos, ton cœur bat environ " + M(b) + " fois par minute.",
        bet: { q: "Combien de fois bat-il en une année ?", choices: ["environ 40'000 fois", "environ 4 millions de fois", "environ 40 millions de fois", "environ 4 milliards de fois"], good: mag(v, opts) },
        calc: { label: "Calcule le nombre de battements en une année (365 jours)", value: v, range: [v * 0.95, v * 1.05] },
        reveal: M(b + " \\cdot 60 \\cdot 24 \\cdot 365 = " + N(v)) + " : plus de " + P(Math.floor(v / 1e6)) + " millions de battements par an, sans jamais s'arrêter." };
    } });
  add({ key: "cheveux", fam: "fermi", uses: ["decmul"], outil: "la multiplication par un grand nombre et les conversions (mm → m).",
    make() {
      const n = pk([100000, 120000, 150000]), g = pk([0.3, 0.35, 0.4]), v = (n * g) / 1000;
      return { titre: "Tes cheveux poussent", q: "Tu as environ " + M(N(n)) + " cheveux sur la tête. Chacun pousse d'environ " + M(N(g) + "\\ \\text{mm}") + " par jour.",
        bet: { q: "Mis bout à bout, de combien tes cheveux poussent-ils en tout chaque jour ?", choices: ["quelques millimètres", "quelques centimètres", "quelques mètres", "plusieurs dizaines de mètres"], good: 3 },
        calc: { label: "Longueur totale poussée en un jour (en m)", value: r6(v), range: [v * 0.95, v * 1.05] },
        reveal: M(N(n) + " \\cdot " + N(g) + " = " + N(n * g)) + " mm, soit " + M(N(v)) + " m par jour, à peu près la longueur d'une piscine !" };
    } });
  add({ key: "leman", fam: "fermi", sys: "CH", uses: ["decdiv"], outil: "la division et les conversions de longueurs (km → m).",
    make() {
      const f = pk([200, 250]), L = pk([12.5, 11]), rl = (f * L) / 100, v = 200000 / rl;
      return { titre: "Le tour du Léman en papier toilette", q: "La rive du Léman mesure environ " + M("200\\ \\text{km}") + ". Un rouleau de papier toilette a " + M(f) + " feuilles de " + M(N(L) + "\\ \\text{cm}") + ".",
        bet: { q: "Combien de rouleaux pour faire le tour du lac ?", choices: ["environ 80", "environ 800", "environ 8'000", "environ 80'000"], good: mag(v, [80, 800, 8000, 80000]) },
        calc: { label: "Nombre de rouleaux nécessaires (arrondi)", value: Math.round(v), range: [v * 0.95, v * 1.05] },
        reveal: "Un rouleau : " + M(f + " \\cdot " + N(L) + " = " + N(f * L)) + " cm = " + M(N(rl)) + " m. " + M("200\\text{'}000 \\div " + N(rl) + " \\approx " + N(Math.round(v))) + " rouleaux." };
    } });
  add({ key: "milliard", fam: "fermi", uses: ["decdiv"], outil: "la division et les conversions de durées (secondes → années).",
    make() {
      const what = pk([["un milliard de secondes", 1e9, "ans"], ["un million de secondes", 1e6, "jours"]]), v = what[2] === "ans" ? what[1] / (3600 * 24 * 365) : what[1] / (3600 * 24);
      const ch = what[2] === "ans" ? ["environ 3 ans", "environ 32 ans", "plus de 300 ans"] : ["environ 1 jour", "environ 12 jours", "environ 1 an"];
      return { titre: "Un " + what[0].split(" ")[1] + " de secondes", q: "On fête souvent les anniversaires en années. Et si on fêtait " + what[0] + " ?",
        bet: { q: what[0].charAt(0).toUpperCase() + what[0].slice(1) + ", ça dure…", choices: ch, good: 1 },
        calc: { label: "Combien " + (what[2] === "ans" ? "d'années" : "de jours") + " ? (au dixième)", value: Math.round(v * 10) / 10, range: [v * 0.92, v * 1.08] },
        reveal: what[2] === "ans" ? "Une année : " + M("3600 \\cdot 24 \\cdot 365 = 31\\text{'}536\\text{'}000") + " s. " + M("10^9 \\div 31\\text{'}536\\text{'}000 \\approx " + N(v, 1)) + " ans. Un milliard, c'est mille fois un million !" : "Un jour : " + M("3600 \\cdot 24 = 86\\text{'}400") + " s. " + M("1\\text{'}000\\text{'}000 \\div 86\\text{'}400 \\approx " + N(v, 1)) + " jours. Et un milliard de secondes ? Environ 32 ans !" };
    } });
  add({ key: "pas", sys: "CH", fam: "fermi", uses: ["decdiv"], outil: "la division et les conversions (km → m).",
    make() {
      const [trip, d] = pk([["de Genève à Lausanne", 60], ["de Genève à Nyon", 25], ["de Lausanne à Montreux", 28]]), p = pk([0.6, 0.7, 0.75]), v = (d * 1000) / p;
      return { titre: "À pied !", q: "Tu marches " + trip + " (environ " + M(d + "\\ \\text{km}") + "). Un de tes pas mesure environ " + M(N(p) + "\\ \\text{m}") + ".",
        bet: { q: "Combien de pas fais-tu ?", choices: ["moins de 10'000", "entre 10'000 et 200'000", "plus d'un million"], good: v < 1e4 ? 0 : v < 2e5 ? 1 : 2 },
        calc: { label: "Calcule le nombre de pas (arrondi)", value: Math.round(v), range: [v * 0.97, v * 1.03] },
        reveal: M(d + "\\ \\text{km} = " + N(d * 1000) + "\\ \\text{m}") + " ; " + M(N(d * 1000) + " \\div " + N(p) + " \\approx " + N(Math.round(v))) + " pas. Une montre connectée en compte environ 10'000 par jour chez quelqu'un d'actif." };
    } });
  add({ key: "compter", fam: "fermi", uses: ["decdiv"], outil: "la division et les conversions de durées.",
    make() {
      const n = pk([1e6, 1e5]), v = n / 86400;
      return { titre: "Compter jusqu'à " + P(n), q: "Tu comptes à voix haute : un nombre par seconde, sans jamais t'arrêter (ni pour dormir, ni pour manger).",
        bet: { q: "Combien de temps pour arriver à " + P(n) + " ?", choices: n === 1e6 ? ["environ 3 heures", "environ 12 jours", "environ 1 an"] : ["environ 1 heure", "environ un jour", "environ un mois"], good: 1 },
        calc: { label: "Combien de jours ? (au dixième)", value: Math.round(v * 10) / 10, range: [v * 0.92, v * 1.08] },
        reveal: "Un jour = " + M("24 \\cdot 3600 = 86\\text{'}400") + " s. " + M(N(n) + " \\div 86\\text{'}400 \\approx " + N(v, 1)) + " jour" + (v >= 2 ? "s" : "") + ". En vrai, les grands nombres se disent lentement : « sept cent quatre-vingt-dix-neuf mille… » prend plus d'une seconde !" };
    } });
  add({ key: "douche", fam: "fermi", uses: ["decmul"], outil: "la multiplication et la comparaison de volumes (litres).",
    make() {
      const deb = pk([8, 10, 12]), m = pk([5, 8, 10]), v = deb * m * 365, bain = 150;
      return { titre: "L'eau de la douche", q: "Une douche débite environ " + M(deb) + " litres d'eau par minute. Tu prends chaque jour une douche de " + M(m + "\\ \\text{min}") + ".",
        bet: { q: "En une année, cela fait combien de baignoires pleines (" + bain + " L) ?", choices: ["moins de 10", "entre 10 et 50", "entre 50 et 500", "plus de 500"], good: v / bain < 10 ? 0 : v / bain < 50 ? 1 : v / bain < 500 ? 2 : 3 },
        calc: { label: "Litres d'eau en une année", value: v, range: [v * 0.97, v * 1.03] },
        reveal: M(deb + " \\cdot " + m + " \\cdot 365 = " + N(v)) + " litres, soit environ " + P(v / bain) + " baignoires (" + M(N(v) + " \\div " + bain) + ")." };
    } });

  // ===================== Énigmes =====================
  add({ key: "poignees", fam: "enigme", uses: [], outil: "le dénombrement : chacun serre n − 1 mains, et chaque poignée est comptée deux fois.",
    make() {
      const n = R.int(6, 14), v = (n * (n - 1)) / 2, ctx = pk(["À une fête", "Au début d'un match de basket", "Pour le dernier jour de l'année"]);
      return { titre: "Les poignées de main", q: ctx + ", " + M(n) + " personnes se serrent toutes la main, une seule fois par paire.",
        bet: { q: "Combien de poignées de main en tout ?", choices: ["moins de " + 2 * n, "entre " + 2 * n + " et " + n * n, "plus de " + n * n], good: v < 2 * n ? 0 : v <= n * n ? 1 : 2 },
        calc: { label: "Nombre de poignées de main", value: v },
        reveal: "Chacun serre " + M(n - 1) + " mains : " + M(n + " \\cdot " + (n - 1) + " = " + n * (n - 1)) + ". Mais chaque poignée relie deux personnes : on l'a comptée deux fois. " + M(n * (n - 1) + " \\div 2 = " + v) + "." };
    } });
  add({ key: "chaussettes", fam: "enigme", uses: [], outil: "le raisonnement du « pire cas » (principe des tiroirs).",
    make() {
      const r = R.int(5, 12), b = R.int(5, 12), two = R.rand() < 0.5, v = two ? b + 2 : 3;
      return { titre: "Dans le noir", q: "Ton tiroir contient " + M(r) + " chaussettes rouges et " + M(b) + " bleues, toutes mélangées. Il fait noir : tu ne vois pas les couleurs.",
        bet: { q: two ? "Combien dois-tu en prendre, au minimum, pour être <b>sûr</b> d'avoir deux rouges ?" : "Combien dois-tu en prendre, au minimum, pour être <b>sûr</b> d'avoir deux chaussettes de la même couleur ?", choices: two ? ["2", String(b + 2), String(r + b)] : ["3", String(Math.max(r, b) + 1), String(r + b)], good: two ? 1 : 0 },
        calc: { label: "Nombre minimum de chaussettes", value: v },
        reveal: two ? "Pire cas : tu tires d'abord les " + b + " bleues. Il en faut encore 2, forcément rouges : " + M(b + " + 2 = " + (b + 2)) + "." : "Avec 2 chaussettes, tu peux avoir une rouge et une bleue. La 3e est forcément de la même couleur que l'une des deux : 3 suffisent, quel que soit le nombre de chaussettes !" };
    } });
  add({ key: "gauss", fam: "enigme", uses: [], outil: "l'astuce de Gauss : on additionne la somme avec elle-même à l'envers, chaque paire vaut n + 1.",
    make() {
      /* 11.12 (commentaire auteur, cur-gauss : « c'est pas la somme de 1 à 100 l'histoire ? ») : l'histoire garde 1 à 100
         (5050) ; c'est la question posée à l'élève qui change de nombre, avec la même astuce. */
      const n = pk([40, 50, 60, 80, 120, 200]), v = (n * (n + 1)) / 2;
      return { titre: "L'astuce du petit Gauss", q: "Vers 1785, un maître d'école demande à ses élèves d'additionner tous les nombres de 1 à 100, pour avoir la paix un moment. Le petit Carl Friedrich Gauss, 8 ans, répond " + P(5050) + " au bout d'une minute. À ton tour, avec les nombres de 1 à " + M(n) + ".",
        bet: { q: "La somme de 1 à " + n + " est environ…", choices: [P(n * 10), P(n * n / 2), P(n * n * 5)], good: 1 },
        calc: { label: "Calcule " + M("1 + 2 + 3 + \\dots + " + n), value: v },
        reveal: "Écris la somme deux fois, à l'endroit et à l'envers : " + M("(1 + " + n + ") + (2 + " + (n - 1) + ") + \\dots") + ". Chaque paire vaut " + M(n + 1) + ", et il y a " + M(n) + " paires : " + M(n + " \\cdot " + (n + 1) + " = " + N(n * (n + 1))) + ". C'est le double de la somme : " + M(N(n * (n + 1)) + " \\div 2 = " + N(v)) + "." };
    } });
  add({ key: "carres", fam: "enigme", uses: [], outil: "le dénombrement méthodique : on compte les carrés taille par taille (1 × 1, 2 × 2, …).",
    make() {
      const k = pk([3, 4, 5]), v = (k * (k + 1) * (2 * k + 1)) / 6, s = 150 / k;
      let g = ""; for (let i = 0; i <= k; i++) g += '<line x1="' + (75 + i * s) + '" y1="10" x2="' + (75 + i * s) + '" y2="160" class="f-line"/><line x1="75" y1="' + (10 + i * s) + '" x2="225" y2="' + (10 + i * s) + '" class="f-line"/>';
      const fig = '<svg class="fig" viewBox="0 0 300 170" role="img" aria-label="grille de ' + k + ' sur ' + k + '">' + g + "</svg>";
      return { titre: "Combien de carrés ?", q: "Voici une grille de " + M(k + " \\times " + k) + " cases.", fig,
        bet: { q: "Combien de carrés en tout (de toutes les tailles) ?", choices: [String(k * k), String(k * k + 1), "plus de " + (k * k + 1)], good: 2 },
        calc: { label: "Nombre total de carrés", value: v },
        reveal: Array.from({ length: k }, (_, i) => M((i + 1) + " \\times " + (i + 1)) + " : " + (k - i) ** 2).join(" ; ") + ". Total : " + M(Array.from({ length: k }, (_, i) => (k - i) ** 2).join(" + ") + " = " + v) + "." };
    } });
  add({ key: "escargot", fam: "enigme", uses: [], outil: "le raisonnement pas à pas : le dernier jour, l'escargot sort avant de glisser.",
    make() {
      const [D, a, b] = pk([[10, 3, 2], [12, 4, 2], [15, 5, 3], [20, 4, 3], [9, 3, 1]]), v = Math.ceil((D - a) / (a - b)) + 1, naive = D / (a - b);
      return { titre: "L'escargot dans le puits", q: "Un escargot est au fond d'un puits de " + M(D + "\\ \\text{m}") + ". Chaque jour, il monte de " + M(a + "\\ \\text{m}") + " ; chaque nuit, il glisse de " + M(b + "\\ \\text{m}") + ".",
        bet: { q: "Il gagne " + (a - b) + " m par jour… Il sort donc au bout de " + N(naive).replace("{,}", ",") + " jours ?", choices: ["Oui", "Non, il sort avant", "Non, il lui faut plus de temps"], good: 1 },
        calc: { label: "Au bout de combien de jours sort-il ?", value: v },
        reveal: "Le jour où il part d'au moins " + M(D - a) + " m, il atteint le haut <b>avant</b> la nuit. Pour arriver à " + M(D - a) + " m à raison de " + (a - b) + " m par jour, il faut " + (v - 1) + " jour" + (v > 2 ? "s" : "") + " ; le jour suivant, il sort : " + M(v) + " jours." };
    } });
  add({ key: "batte", fam: "enigme", uses: [], outil: "la mise en équation : si l'objet le moins cher coûte x, l'autre coûte x + la différence.",
    make() {
      /* 28.11 (commentaire de l'auteur : « prix pas réalistes ») : prix vraisemblables, le piège reste (réponse naïve = total − différence). */
      const [T, d, it] = pk([[110, 100, ["une batte de baseball", "une balle"]], [43, 40, ["une raquette de badminton", "un volant"]], [83, 80, ["une raquette de tennis", "une balle"]], [13, 12, ["un stylo-plume", "une cartouche d'encre"]], [128, 120, ["une trottinette", "une sonnette"]]]), v = r6((T - d) / 2);
      return { titre: "Le piège du prix", q: it[0].charAt(0).toUpperCase() + it[0].slice(1) + " et " + it[1] + " coûtent ensemble " + chf(T) + ". " + it[0].charAt(0).toUpperCase() + it[0].slice(1) + " coûte " + chf(d) + " de plus " + (/^une? /.test(it[1]) ? "qu'" : "que ") + it[1] + ".",
        bet: { q: "Combien coûte " + it[1] + " ?", choices: [(T - d).toFixed(2).replace(".", ",") + " CHF", v.toFixed(2).replace(".", ",") + " CHF", "Impossible à savoir"], good: 1 },
        calc: { label: "Prix " + (/^une? /.test(it[1]) ? "d'" : "de ") + it[1] + " (en CHF)", value: v, round: 0.01 },
        reveal: "Si " + it[1] + " coûtait " + (T - d).toFixed(2).replace(".", ",") + " CHF, " + it[0] + " coûterait " + T.toFixed(2).replace(".", ",") + " CHF : total " + (2 * T - d).toFixed(2).replace(".", ",") + " CHF, trop ! Avec " + M("x") + " le prix " + (/^une? /.test(it[1]) ? "d'" : "de ") + it[1] + " : " + M("x + (x + " + N(d) + ") = " + N(T)) + ", donc " + M("2x = " + N(r6(T - d))) + " et " + M("x = " + N(v)) + " CHF." };
    } });
  add({ key: "nenuphar", fam: "enigme", uses: [], outil: "le raisonnement à rebours : si la surface double chaque jour, la veille, elle en couvrait la moitié.",
    make() {
      const n = pk([20, 30, 40, 48, 60]);
      return { titre: "Les nénuphars", q: "Sur un étang, la surface couverte par les nénuphars double chaque jour. Au bout de " + M(n) + " jours, l'étang est entièrement couvert.",
        bet: { q: "Au bout de combien de jours était-il à moitié couvert ?", choices: [String(n / 2), String(n - 1), String(n - 2)], good: 1 },
        calc: { label: "Jour où l'étang était à moitié couvert", value: n - 1 },
        reveal: "La surface double chaque jour : la veille du jour " + n + ", elle était deux fois plus petite, donc la moitié. Jour " + M(n - 1) + ". (Et le jour " + (n - 5) + ", seulement " + M("\\frac{1}{32}") + " de l'étang : on ne voit presque rien venir.)" };
    } });
  add({ key: "machines", fam: "enigme", uses: [], outil: "la proportionnalité bien lue : chaque machine fabrique un objet en n minutes, en même temps que les autres.",
    make() {
      const n = pk([3, 5, 6, 8]), m = pk([60, 100, 120]), w = pk([["machines", "font", "gaufres"], ["imprimantes 3D", "impriment", "porte-clés"], ["robots", "emballent", "colis"]]);
      return { titre: "Les " + w[0], q: M(n) + " " + w[0] + " " + w[1] + " " + M(n) + " " + w[2] + " en " + M(n) + " minutes.",
        bet: { q: "Combien de temps faut-il à " + m + " " + w[0] + " pour " + m + " " + w[2] + " ?", choices: [m + " minutes", n + " minutes", "1 minute"], good: 1 },
        calc: { label: "Durée (en minutes)", value: n },
        reveal: "Chaque " + w[0].replace(/s( 3D)?$/, "$1") + " met " + n + " minutes pour un objet. " + m + " " + w[0] + " qui travaillent en même temps font " + m + " objets… en " + M(n) + " minutes." };
    } });

  // ===================== Maths de tous les jours =====================
  add({ key: "recette", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité (règle de trois) : on passe par une personne.",
    make() {
      const base = pk([4, 6]), p = pk([3, 5, 7, 9].filter((x) => x !== base)), [ing, q0, u] = pk([["farine", 250, "g"], ["lait", 500, "ml"], ["chocolat", 200, "g"], ["sucre", 150, "g"]]), v = (q0 * p) / base, dish = pk(["gâteau", "crêpes", "cake"]);
      return { titre: "La recette", q: "La recette de " + dish + " pour " + M(base) + " personnes demande " + M(q0 + "\\ \\text{" + u + "}") + " de " + ing + ". Vous serez " + M(p) + ".",
        bet: { q: "Faut-il plus ou moins que " + (q0 + (p - base) * 50) + " " + u + " ?", choices: ["plus", "moins", "exactement"], good: v > q0 + (p - base) * 50 + 1e-9 ? 0 : v < q0 + (p - base) * 50 - 1e-9 ? 1 : 2 },
        calc: { label: "Quantité de " + ing + " pour " + p + " personnes (en " + u + ")", value: r6(v), round: 0.1 },
        reveal: "On passe par une personne : " + M(q0 + " \\div " + base + (Number.isInteger(q0 / base) ? " = " + q0 / base : " \\approx " + N(q0 / base, 2))) + " " + u + " chacune. Pour " + p + " : " + M(q0 + " \\div " + base + " \\cdot " + p + " = " + N(v, 1)) + " " + u + ". Le seuil du pari ajoutait 50 " + u + " par personne de plus : ce n'est pas proportionnel !" };
    } });
  add({ key: "pente", fam: "quotidien", uses: ["echelle"], outil: "la pente en % : dénivelé ÷ distance horizontale × 100.",
    make() {
      const p = pk([8, 10, 12, 15]), d = pk([1.5, 2, 2.5, 3]), v = (p / 100) * d * 1000;
      return { titre: "Le panneau de montagne", q: "Un panneau annonce une pente de " + pc(p) + " sur " + M(N(d) + "\\ \\text{km}") + " (distance horizontale).",
        bet: { q: "Une pente de 100 %, ce serait…", choices: ["un mur vertical", "une pente à 45°", "impossible"], good: 1 },
        calc: { label: "De combien de mètres montes-tu sur ces " + N(d).replace("{,}", ",") + " km ?", value: r6(v) },
        reveal: p + " % : on monte de " + p + " m pour 100 m à l'horizontale. Sur " + M(N(d * 1000) + "\\ \\text{m}") + " : " + M(N(d * 1000) + " \\cdot " + N(p / 100) + " = " + N(v)) + " m. À 100 %, on monte autant qu'on avance : c'est une pente à 45°, pas un mur." };
    } });
  add({ key: "forfait", fam: "quotidien", uses: ["decmul"], outil: "la comparaison de deux tarifs : prix fixe contre prix proportionnel à la consommation.",
    make() {
      const A = pk([25, 30, 35]), b0 = pk([5, 10]), c = pk([2, 2.5, 5]), g = pk([4, 6, 8, 10, 12]), B = b0 + c * g;
      if (Math.abs(B - A) < 1e-9) return this.make();
      return { titre: "Quel abonnement ?", q: "Abonnement A : " + chf(A) + " par mois, données illimitées. Abonnement B : " + chf(b0) + " par mois, plus " + chf(c) + " par Go de données. Tu utilises environ " + M(g + "\\ \\text{Go}") + " par mois.",
        bet: { q: "Lequel est le moins cher pour toi ?", choices: ["A, l'illimité", "B, au Go"], good: B < A ? 1 : 0 },
        calc: { label: "Combien coûterait B pour " + g + " Go ? (en CHF)", value: r6(B), round: 0.01 },
        reveal: "B : " + M(N(b0) + " + " + N(c) + " \\cdot " + g + " = " + N(B)) + " CHF, contre " + N(A) + " CHF pour A. " + (B < A ? "B est moins cher" : "A est moins cher") + ". Les deux coûtent pareil à " + M(N(r6((A - b0) / c))) + " Go : au-delà, l'illimité gagne." };
    } });
  add({ key: "demitarif", fam: "quotidien", uses: ["decdiv"], outil: "la division et l'arrondi vers le haut (il faut un nombre entier de trajets).",
    make() {
      const ab = pk([120, 150, 190]), t = pk([18.4, 22, 26.8, 31.6, 41.2]), save = t / 2, v = Math.ceil(ab / save), trip = pk(["un aller-retour chez ta grand-mère", "un aller-retour pour ton entraînement", "un aller-retour pour voir des amis"]);
      return { titre: "L'abonnement demi-tarif", q: "Un abonnement de train, du genre « demi-tarif », coûte " + chf(ab) + " par an (prix inventé pour l'exercice : renseigne-toi pour le vrai). Avec lui, chaque billet coûte la moitié du prix normal. Plein tarif, " + trip + " coûte " + chf(t) + ".",
        bet: { q: "Combien d'allers-retours faut-il pour qu'il soit rentable ?", choices: ["moins de 10", "entre 10 et 20", "plus de 20"], good: v < 10 ? 0 : v <= 20 ? 1 : 2 },
        calc: { label: "Nombre minimum d'allers-retours pour rentabiliser l'abonnement", value: v },
        reveal: "Chaque aller-retour fait économiser " + M(N(t) + " \\div 2 = " + N(save)) + " CHF. " + M(ab + " \\div " + N(save) + " \\approx " + N(ab / save, 2)) + " : il faut " + M(v) + " allers-retours (on arrondit vers le haut)." };
    } });
  add({ key: "essence", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité : la consommation est donnée pour 100 km.",
    make() {
      const c = pk([5.5, 6.5, 7]), d = pk([160, 240, 280, 320]), pr = pk([1.8, 1.85, 1.9]), v = (c * d / 100) * pr, tr = pk([25, 35, 45]);
      return { titre: "Voiture ou train ?", q: "Une voiture consomme " + M(N(c) + "\\ \\text{L}") + " d'essence aux 100 km. Le trajet aller fait " + M(d + "\\ \\text{km}") + ", l'essence coûte " + chf(pr) + " le litre. En train, le billet aller coûte " + chf(tr) + " par personne.",
        bet: { q: "À quatre, l'essence de la voiture revient-elle moins cher que quatre billets de train ?", choices: ["Oui", "Non"], good: v < 4 * tr ? 0 : 1 },
        calc: { label: "Prix de l'essence pour ce trajet aller (en CHF, au centime)", value: r6(v), round: 0.01 },
        reveal: "Litres : " + M(N(c) + " \\cdot " + d + " \\div 100 = " + N(c * d / 100)) + ". Prix : " + M(N(c * d / 100) + " \\cdot " + N(pr) + " \\approx " + N(v, 2)) + " CHF, contre " + M("4 \\cdot " + tr + " = " + 4 * tr) + " CHF en train. (Sans compter l'usure, le parking… ni le climat.)" };
    } });
  add({ key: "ecran", fam: "quotidien", uses: ["pyth"], outil: "le théorème de Pythagore : la taille d'un écran est sa diagonale.",
    make() {
      const inch = pk([43, 50, 55, 65]), dcm = inch * 2.54, w = dcm * 16 / Math.sqrt(337), meuble = Math.round(w / 10) * 10 + pk([-5, 5]);
      return { titre: "L'écran dans le meuble", q: "Ta famille veut acheter un écran de " + M(inch) + " pouces et le poser dans un meuble de " + M(meuble + "\\ \\text{cm}") + " de large. Dans les magasins, la « taille » d'un écran est la longueur de sa <b>diagonale</b>, et un pouce vaut " + M("2{,}54\\ \\text{cm}") + ". L'écran est au format 16:9 : sa largeur et sa hauteur sont dans le rapport 16 pour 9.",
        bet: { q: "L'écran rentre-t-il dans le meuble ?", choices: ["Oui", "Non"], good: w <= meuble ? 0 : 1 },
        calc: { label: "Largeur de l'écran (en cm, au dixième)", value: Math.round(w * 10) / 10, round: 0.1 },
        reveal: "Diagonale : " + M(inch + " \\cdot 2{,}54 = " + N(dcm, 2)) + " cm. Avec une largeur de " + M("16k") + " et une hauteur de " + M("9k") + " : " + M("(16k)^2 + (9k)^2 = " + N(dcm, 2) + "^2") + ", donc " + M("k = " + N(dcm, 2) + " \\div \\sqrt{337} \\approx " + N(dcm / Math.sqrt(337), 3)) + " et la largeur vaut " + M("16k \\approx " + N(w, 1)) + " cm." };
    } });

  // ===================== Lot 2 (21.11) =====================
  const dc = (v, k = 1) => (+v.toFixed(k)).toString().replace(".", ","); // nombre en texte simple, virgule décimale
  add({ key: "petits", fam: "arnaque", uses: ["pct"], outil: "les pourcentages sur de petits nombres : +100 % peut ne représenter que quelques cas.",
    make() {
      const [a, b] = pk([[2, 3], [2, 4], [3, 4], [3, 6], [4, 5], [4, 6]]), rel = ((b - a) / a) * 100, n = pk([450, 600, 800]);
      const what = pk(["élèves se sont cassé le bras en gym", "vélos ont été volés devant l'école", "élèves se sont tordu la cheville à la récréation"]);
      return { titre: "Le titre qui fait peur", q: "Dans un établissement de " + M(N(n)) + " élèves, " + M(a) + " " + what + " l'an dernier, " + M(b) + " cette année. Le journal local titre : « Hausse de " + dc(rel) + " % ! »",
        bet: { q: "Faut-il s'inquiéter ?", choices: ["Oui : c'est une hausse énorme", "Pas forcément : sur de si petits nombres, le % exagère", "Non : c'est en fait une baisse"], good: 1 },
        calc: { label: "Vérifie : de combien de % le nombre a-t-il augmenté ? (au dixième)", value: Math.round(rel * 10) / 10, round: 0.1 },
        reveal: M("\\frac{" + (b - a) + "}{" + a + "} " + (Number.isInteger(rel) ? "= " : "\\approx ") + N((b - a) / a, 3)) + " : le titre a raison, " + pc(rel, 1) + ". Mais cela ne fait que " + (b - a) + " cas de plus sur " + N(n).replace("\\text{'}", "'") + " élèves : le hasard suffit à l'expliquer. Sur de petits nombres, regarde les nombres, pas seulement le %." };
    } });
  add({ key: "salaire", fam: "arnaque", uses: ["pct"], outil: "les pourcentages successifs : ce qui compte, c'est le rapport entre la hausse du salaire et celle des prix.",
    make() {
      const s = pk([1, 2, 3]), i = s + pk([0.5, 1, 1.5]), W = pk([4000, 5000, 6000]), pa = ((1 + s / 100) / (1 + i / 100) - 1) * 100;
      return { titre: "Plus riche ?", q: "Le salaire de Sam augmente de " + pc(s) + ". La même année, les prix augmentent en moyenne de " + pc(i) + ". Sam dit : « Je gagne plus, je suis plus riche ! »",
        bet: { q: "Avec son salaire, Sam peut-il acheter plus de choses qu'avant ?", choices: ["Oui, plus qu'avant", "Non, un peu moins qu'avant", "Exactement autant"], good: 1 },
        calc: { label: "Sam gagnait " + chf(W) + " par mois. Combien gagne-t-il maintenant ? (en CHF)", value: r6(W * (1 + s / 100)), round: 0.01 },
        reveal: "Salaire : " + M(N(W) + " \\cdot " + N(1 + s / 100) + " = " + N(W * (1 + s / 100))) + " CHF. Mais ce qui coûtait 100 CHF en coûte maintenant " + dc(100 + i, 2) + ". Ce que Sam peut acheter est multiplié par " + M("\\frac{" + N(1 + s / 100) + "}{" + N(1 + i / 100) + "} \\approx " + N((1 + s / 100) / (1 + i / 100), 4)) + " : il perd environ " + pc(-pa, 1) + " de pouvoir d'achat." };
    } });
  add({ key: "debit", fam: "arnaque", uses: ["decdiv"], outil: "les conversions d'unités : 1 octet = 8 bits ; les débits sont annoncés en bits, les fichiers en octets.",
    make() {
      const G = pk([3, 4.5, 6, 9]), D = pk([50, 80, 100]), real = (G * 8000) / D / 60, naive = real / 8;
      return { titre: "Le téléchargement", q: "Ton abonnement internet annonce « " + M(D + "\\ \\text{Mbit/s}") + " » (mégabits par seconde). Le jeu que tu veux pèse " + M(N(G) + "\\ \\text{Go}") + " (gigaoctets). Rappel : " + M("1\\ \\text{Go} = 1000\\ \\text{Mo}") + " et 1 octet = 8 bits.",
        bet: { q: "Le téléchargement durera, au mieux…", choices: ["environ " + dc(naive) + " min", "environ " + dc(real) + " min", "plus d'une heure"], good: 1 },
        calc: { label: "Durée minimale du téléchargement (en minutes, au dixième)", value: Math.round(real * 10) / 10, round: 0.1 },
        reveal: M(N(G) + "\\ \\text{Go} = " + N(G * 1000) + "\\ \\text{Mo} = " + N(G * 8000) + "\\ \\text{Mbit}") + ". " + M(N(G * 8000) + " \\div " + D + " = " + N((G * 8000) / D)) + " s, soit " + M(N(real, 1)) + " min. Le piège : oublier le ×8 donne " + dc(naive) + " min, huit fois trop peu. (Et en vrai, le débit réel est souvent plus bas que l'annonce.)" };
    } });
  add({ key: "montee", fam: "paradoxe", uses: ["vitesse"], outil: "la vitesse moyenne : durée totale = distance totale ÷ vitesse moyenne.",
    make() {
      const [d, v] = pk([[1, 10], [1, 12], [2, 12], [2, 15], [3, 15], [3, 20]]), t = (d / v) * 60;
      return { titre: "Rattraper le temps perdu", q: "Tu montes une côte de " + M(d + "\\ \\text{km}") + " à vélo, à " + M(v + "\\ \\text{km/h}") + ". Puis tu redescends par le même chemin. Tu voudrais une vitesse moyenne de " + M(2 * v + "\\ \\text{km/h}") + " sur l'aller-retour.",
        bet: { q: "À quelle vitesse faut-il descendre ?", choices: [3 * v + " km/h", 4 * v + " km/h", "C'est impossible"], good: 2 },
        calc: { label: "Combien de minutes as-tu mis pour monter ?", value: t },
        reveal: "Monter : " + M(d + " \\div " + v + " \\cdot 60 = " + N(t)) + " min. Pour une moyenne de " + 2 * v + " km/h sur " + 2 * d + " km, il faut au total " + M(2 * d + " \\div " + 2 * v + " \\cdot 60 = " + N(t)) + " min : tout ce temps est déjà utilisé ! Il faudrait descendre en 0 minute, même la lumière n'y arrive pas." };
    } });
  add({ key: "depistage", fam: "paradoxe", uses: ["proba"], outil: "les probabilités avec des effectifs : on compte les vrais et les faux positifs sur une grande population.",
    make() {
      const [pr, fp] = pk([[1, 10], [1, 5], [2, 10]]), N0 = 10000, sick = (N0 * pr) / 100, tp = sick * 0.9, fpos = ((N0 - sick) * fp) / 100, pos = tp + fpos, p = (tp / pos) * 100;
      return { titre: "Test positif", q: "Une maladie touche " + pc(pr) + " de la population. Un test la détecte chez 90 % des malades, mais il est aussi positif, par erreur, chez " + pc(fp) + " des personnes en bonne santé. On teste " + M(N(N0)) + " personnes.",
        bet: { q: "Ton test est positif. La probabilité que tu sois vraiment malade est…", choices: ["environ 90 %", "environ 50 %", "moins de 20 %"], good: 2 },
        calc: { label: "Sur ces " + "10'000 personnes, combien ont un test positif ?", value: pos },
        reveal: "Malades : " + M(N(sick)) + ", dont " + M(N(tp)) + " positifs. En bonne santé : " + M(N(N0 - sick)) + ", dont " + M(N(fpos)) + " positifs par erreur. En tout " + M(N(pos)) + " positifs, et seulement " + M(N(tp)) + " vraiment malades : " + M("\\frac{" + N(tp) + "}{" + N(pos) + "} \\approx") + " " + pc(p, 0) + ". Quand une maladie est rare, la plupart des positifs sont des erreurs : on refait un 2e test." };
    } });
  add({ key: "pile", fam: "paradoxe", uses: ["proba"], outil: "les probabilités : les lancers sont indépendants, la pièce n'a pas de mémoire.",
    make() {
      const k = pk([4, 5, 6]), what = pk([["une pièce", "pile", "face"], ["un dé", "un nombre pair", "un nombre impair"]]);
      return { titre: "La série", q: "Tu lances " + what[0] + " équilibré" + (what[0] === "une pièce" ? "e" : "") + ". Tu obtiens " + k + " fois de suite " + what[1] + ".",
        bet: { q: "Au lancer suivant…", choices: [what[2] + " est plus probable, il « doit » arriver", what[1] + " est plus probable, c'est une série", "une chance sur deux, comme toujours"], good: 2 },
        calc: { label: "Probabilité d'obtenir " + k + " fois de suite " + what[1] + " (fraction)", value: 1 / 2 ** k },
        reveal: "Chaque lancer a une chance sur deux : " + M("\\left(\\frac{1}{2}\\right)^{" + k + "} = \\frac{1}{" + 2 ** k + "}") + ". Une telle série est rare… mais une fois qu'elle a eu lieu, le lancer suivant reste à " + M("\\frac{1}{2}") + " : " + what[0] + " ne se souvient de rien. Croire le contraire, c'est « l'erreur du joueur »." };
    } });
  add({ key: "photo", fam: "paradoxe", uses: [], outil: "l'agrandissement : si chaque côté est multiplié par k, l'aire est multipliée par k × k.",
    make() {
      const [a, b] = pk([[10, 15], [9, 13], [13, 18]]), k = pk([2, 3]);
      return { titre: "Le poster", q: "Tu fais agrandir une photo de " + M(a) + " cm sur " + M(b) + " cm pour en faire un poster : chaque côté est multiplié par " + M(k) + ".",
        bet: { q: "Il faudra combien de fois plus d'encre ?", choices: [k + " fois plus", k * k + " fois plus", k ** 3 + " fois plus"], good: 1 },
        calc: { label: "Aire du poster (en cm²)", value: k * a * k * b },
        reveal: "Photo : " + M(a + " \\cdot " + b + " = " + a * b) + " cm². Poster : " + M(k * a + " \\cdot " + k * b + " = " + N(k * a * k * b)) + " cm², soit " + M(k * k) + " fois plus : on agrandit dans les deux directions, " + M(k + " \\cdot " + k) + "." };
    } });
  add({ key: "ecrantemps", fam: "fermi", uses: ["decdiv"], outil: "la multiplication et les conversions de durées (heures → jours).",
    make() {
      const h = pk([2.5, 3, 3.5, 4, 5]), v = (h * 365) / 24;
      return { titre: "Le temps d'écran", q: "Tu passes environ " + M(N(h) + "\\ \\text{h}") + " par jour sur ton téléphone.",
        bet: { q: "En une année, cela fait combien de jours complets, 24 heures sur 24 ?", choices: ["environ 5 jours", "environ 15 jours", "plus d'un mois"], good: 2 },
        calc: { label: "Nombre de jours de 24 h (au dixième)" /* 26.11 soir : « jours entiers » au dixième était contradictoire */, value: Math.round(v * 10) / 10, range: [v * 0.95, v * 1.05] },
        reveal: M(N(h) + " \\cdot 365 = " + N(h * 365)) + " h, et " + M(N(h * 365) + " \\div 24 \\approx " + N(v, 1)) + " jours : plus d'un mois sans dormir, ni manger, ni aller à l'école." };
    } });
  add({ key: "respire", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions de durées (minutes → jour).",
    make() {
      const r = pk([12, 14, 15, 16]), v = r * 0.5 * 1440;
      return { titre: "L'air que tu respires", q: "Au repos, tu respires environ " + M(r) + " fois par minute, et chaque inspiration fait entrer environ " + M("0{,}5\\ \\text{L}") + " d'air.",
        bet: { q: "En une journée, tu respires environ…", choices: ["100 litres d'air", "1'000 litres d'air", "10'000 litres d'air"], good: 2 },
        calc: { label: "Litres d'air respirés en un jour", value: v, range: [v * 0.95, v * 1.05] },
        reveal: M(r + " \\cdot 0{,}5 = " + N(r * 0.5)) + " litre" + (r * 0.5 > 1 ? "s" : "") + " par minute ; une journée a " + M("24 \\cdot 60 = 1\\text{'}440") + " minutes : " + M(N(r * 0.5) + " \\cdot 1\\text{'}440 = " + N(v)) + " litres chaque jour : de quoi remplir plus de " + M(Math.floor(v / 1500) * 10) + " baignoires de 150 litres." }; /* 05.12 (revue des élèves Claude n° 1) : « une petite piscine gonflable » (200 à 1'000 L) était dix fois trop petit */
    } });
  add({ key: "file", fam: "fermi", uses: ["decmul"], outil: "la multiplication et la comparaison de longueurs.",
    make() {
      const n = pk([200, 300, 500, 800]), t = pk([1.5, 1.6]), L = n * t;
      return { titre: "La file des élèves", q: "Tous les élèves de ton école (" + M(n) + ") s'allongent par terre, l'un derrière l'autre. Chacun mesure environ " + M(N(t) + "\\ \\text{m}") + ".",
        bet: { q: "La file fait-elle le tour d'une piste d'athlétisme (400 m) ?", choices: ["Non, pas en entier", "Oui, entre 1 et 2 tours", "Oui, plus de 2 tours"], good: L < 400 ? 0 : L <= 800 ? 1 : 2 },
        calc: { label: "Longueur de la file (en m)", value: L, range: [L * 0.97, L * 1.03] },
        reveal: M(n + " \\cdot " + N(t) + " = " + N(L)) + " m, soit " + dc(L / 400, 2) + " tour" + (L >= 800 ? "s" : "") + " de piste." };
    } });
  add({ key: "veloterre", fam: "fermi", uses: ["decdiv"], outil: "la division (distance ÷ vitesse) et les conversions de durées.",
    make() {
      const v = pk([15, 16, 20, 25]), j = 40000 / v;
      return { titre: "Le tour du monde à vélo", q: "Tu pédales une heure par jour, à " + M(v + "\\ \\text{km/h}") + ". Tu veux parcourir la longueur de l'équateur : environ " + M("40\\text{'}000\\ \\text{km}") + ".",
        bet: { q: "Il te faudra…", choices: ["quelques mois", "quelques années", "plus de 50 ans"], good: 1 },
        calc: { label: "Combien de jours ?", value: Math.round(j), range: [j * 0.97, j * 1.03] },
        reveal: "Chaque jour : " + v + " km. " + M("40\\text{'}000 \\div " + v + " \\approx " + N(Math.round(j))) + " jours, soit environ " + dc(j / 365) + " ans." };
    } });
  add({ key: "chiffres", fam: "enigme", uses: [], outil: "le dénombrement par paquets : les pages à 1, à 2 et à 3 chiffres.",
    make() {
      const n = pk([104, 105, 150, 200, 250]), v = 9 + 180 + 3 * (n - 99);
      return { titre: "Numéroter un livre", q: "Pour numéroter les pages d'un livre, de 1 à " + M(n) + ", l'imprimeur doit imprimer des chiffres (« 12 », c'est deux chiffres).",
        bet: { q: "Faut-il plus ou moins de " + 2 * n + " chiffres ?", choices: ["moins de " + 2 * n, "plus de " + 2 * n], good: v > 2 * n ? 1 : 0 },
        calc: { label: "Nombre total de chiffres imprimés", value: v },
        reveal: "Pages 1 à 9 : 9 chiffres. Pages 10 à 99 : " + M("90 \\cdot 2 = 180") + ". Pages 100 à " + n + " : " + M((n - 99) + " \\cdot 3 = " + 3 * (n - 99)) + ". Total : " + M("9 + 180 + " + 3 * (n - 99) + " = " + v) + "." };
    } });
  add({ key: "pesees", fam: "enigme", uses: [], outil: "le raisonnement par élimination : chaque pesée partage les suspectes en trois groupes.",
    make() {
      const n = pk([9, 27, 81]), k = Math.round(Math.log(n) / Math.log(3)), obj = pk(["billes", "pièces", "boules de pétanque"]);
      return { titre: "La balance", q: "Parmi " + M(n) + " " + obj + " identiques, une seule est un peu plus lourde. Tu as une balance à deux plateaux (sans poids). Astuce : fais trois groupes de " + M(n / 3) + ", et mets-en deux sur la balance.",
        bet: { q: "Combien de pesées faut-il, au minimum, pour être sûr de la trouver ?", choices: [String(k - 1), String(k), String(k + 2)], good: 1 },
        calc: { label: "Après la 1re pesée, combien de " + obj + " sont encore suspectes ?", value: n / 3 },
        reveal: "Si la balance penche, la lourde est dans le plateau du bas ; si elle est à l'équilibre, elle est dans le groupe resté de côté. Il reste " + M(n / 3) + " suspectes, puis " + (n / 9 > 1 ? M(n / 9) + ", " : "") + "… jusqu'à une seule : " + M(k) + " pesées suffisent (" + M("3^{" + k + "} = " + n) + ")." };
    } });
  add({ key: "tournoi", fam: "enigme", uses: [], outil: "le raisonnement malin : chaque match élimine exactement une équipe.",
    make() {
      const n = pk([16, 24, 32, 48, 64]), sp = pk(["de foot", "de ping-pong", "d'échecs", "de jeux vidéo"]);
      return { titre: "Le tournoi", q: "Un tournoi " + sp + " à élimination directe réunit " + M(n) + " équipes : chaque match a un perdant, qui est éliminé, et il n'y a pas de match nul. Quand le nombre d'équipes est impair, une équipe est qualifiée d'office pour le tour suivant.",
        bet: { q: "Combien de matchs faut-il pour désigner le vainqueur ?", choices: ["moins de " + n, "exactement " + n, "plus de " + n], good: 0 },
        calc: { label: "Nombre de matchs joués en tout", value: n - 1 },
        reveal: "Pas besoin de compter tour par tour : chaque match élimine une équipe, et il faut éliminer toutes les équipes sauf le vainqueur. " + M(n + " - 1 = " + (n - 1)) + " matchs." };
    } });
  add({ key: "franchise", fam: "quotidien", sys: "CH", uses: ["prop"], outil: "la comparaison de deux tarifs : coût fixe (primes) + coût variable (franchise).",
    make() {
      const [pa, fa, pb, fb] = pk([[420, 300, 330, 2500], [380, 300, 300, 2500], [450, 500, 360, 2000]]), F = pk([200, 1500, 4000]);
      const A = 12 * pa + Math.min(F, fa), B = 12 * pb + Math.min(F, fb);
      return { titre: "L'assurance maladie", q: "Deux formules d'assurance. A : " + chf(pa) + " par mois, franchise de " + chf(fa) + ". B : " + chf(pb) + " par mois, franchise de " + chf(fb) + ". (La franchise : tu paies toi-même tes frais médicaux jusqu'à ce montant chaque année ; on oublie le reste pour simplifier.) Cette année, tu as " + chf(F) + " de frais médicaux.",
        bet: { q: "Quelle formule te coûte le moins cette année ?", choices: ["A", "B", "C'est pareil"], good: A < B ? 0 : A > B ? 1 : 2 },
        calc: { label: "Coût total de B sur l'année (en CHF)", value: B },
        reveal: "A : " + M("12 \\cdot " + pa + " + " + Math.min(F, fa) + " = " + N(A)) + " CHF. B : " + M("12 \\cdot " + pb + " + " + Math.min(F, fb) + " = " + N(B)) + " CHF. " + (A < B ? "A est moins chère : avec beaucoup de frais, la petite franchise protège." : "B est moins chère : peu de frais, les primes basses gagnent.") };
    } });
  add({ key: "rando", fam: "quotidien", uses: ["echelle"], outil: "l'échelle d'une carte (1:50'000 : 1 cm sur la carte = 50'000 cm = 500 m) puis la vitesse.",
    make() {
      const d = pk([7, 9, 11, 15, 21]), km = d * 0.5, h = km / 4;
      return { titre: "La randonnée", q: "Sur ta carte au 1:50'000, le sentier mesure " + M(d + "\\ \\text{cm}") + ". Tu marches à environ " + M("4\\ \\text{km/h}") + ".",
        bet: { q: "Combien de temps dure la marche ?", choices: ["moins d'1 h 30", "entre 1 h 30 et 2 h 30", "plus de 2 h 30"], good: h < 1.5 ? 0 : h <= 2.5 ? 1 : 2 },
        calc: { label: "Longueur réelle du sentier (en km)", value: km },
        reveal: M(d + " \\cdot 50\\text{'}000 = " + N(d * 50000)) + " cm = " + M(N(km)) + " km. À 4 km/h : " + M(N(km) + " \\div 4 = " + N(h, 3)) + " h, soit environ " + Math.floor(h) + " h " + String(Math.round((h % 1) * 60)).padStart(2, "0") + " (sans les pauses ni la montée !)." };
    } });
  add({ key: "addition", fam: "quotidien", uses: ["pct"], outil: "les pourcentages et la distributivité : (T × 1,1) ÷ k = (T ÷ k) × 1,1.",
    make() {
      const T = pk([63.2, 87.6, 124.8, 146.4]), k = pk([3, 4, 5]), v = (T * 1.1) / k;
      return { titre: "Partager l'addition", q: "Au restaurant, l'addition est de " + chf(T) + " pour " + M(k) + " amis. Vous voulez ajouter " + pc(10) + " de pourboire et partager équitablement.",
        bet: { q: "Vaut-il mieux ajouter le pourboire avant ou après le partage ?", choices: ["Avant : ça coûte moins", "Après : ça coûte moins", "C'est pareil"], good: 2 },
        calc: { label: "Combien paie chacun ? (en CHF, au centime)", value: r6(v), round: 0.01 },
        reveal: "Avant : " + M(N(T) + " \\cdot 1{,}1 = " + N(T * 1.1)) + ", puis " + M("\\div " + k) + " : " + M(N(v, 2)) + " CHF. Après : " + M(N(T) + " \\div " + k + " = " + N(T / k, 2)) + ", puis " + M("\\cdot 1{,}1") + " : le même résultat. Multiplier et diviser, l'ordre n'y change rien." };
    } });
  add({ key: "notes", fam: "quotidien", uses: ["diagr"], outil: "la moyenne : la somme des notes doit valoir 3 × la moyenne visée.",
    make() {
      const c = pk([[3.5, 4, 4.5], [3, 3.5, 4], [4, 5, 5], [5.5, 4, 5], [4.5, 3.5, 4.5], [3, 4.5, 4], [5, 3.5, 4.5]]) /* 13.12 soir (commentaire cur-notes : « un peu facile avec 4 ; 4,5 et on vise 4,5 ») : combinaisons où la note nécessaire ne se voit pas (écarts inégaux, 6 tout juste) */, [n1, n2, t] = c, x = r6(3 * t - n1 - n2);
      return { titre: "La note qu'il te faut", q: "Tu as eu " + M(N(n1)) + " et " + M(N(n2)) + " aux deux premiers tests (même poids). Tu vises une moyenne de " + M(N(t)) + " avec le 3e test.",
        bet: { q: "Au 3e test, il te faut…", choices: ["exactement " + dc(t) + ", la note visée", "plus que " + dc(t), "moins que " + dc(t)], good: x > t ? 1 : x < t ? 2 : 0 },
        calc: { label: "Note nécessaire au 3e test", value: x },
        reveal: "Pour une moyenne de " + N(t).replace("{,}", ",") + " sur 3 tests, il faut " + M("3 \\cdot " + N(t) + " = " + N(3 * t)) + " points en tout. Tu en as " + M(N(n1) + " + " + N(n2) + " = " + N(n1 + n2)) + ". Il manque " + M(N(3 * t) + " - " + N(n1 + n2) + " = " + N(x)) + "." };
    } });
  /* 03.12 (commentaire cur-peinture-9zt : « mettre le plafond pour coller plus au réel ») : murs ET plafond ; choix du pari
     autour de la bonne réponse (le nombre de pots dépasse 5 avec le plafond). */
  add({ key: "peinture", fam: "quotidien", uses: ["prop"], outil: "l'aire des murs (périmètre × hauteur) et du plafond (longueur × largeur), puis la proportionnalité (litres par m²).",
    make() {
      const [L, l] = pk([[4, 3], [3.5, 3], [3, 3], [4.5, 3.5]]), h = 2.5, Sm = 2 * (L + l) * h, Sp = L * l, S = Sm + Sp, lit = (2 * S) / 10, pots = Math.ceil(lit / 2.5 - 1e-9), o = pk([1, 2]);
      return { titre: "Repeindre ta chambre", q: "Ta chambre mesure " + M(N(L) + "\\ \\text{m} \\times " + N(l) + "\\ \\text{m}") + ", avec " + M("2{,}5\\ \\text{m}") + " de hauteur. Tu repeins les quatre murs et le plafond (on oublie la fenêtre et la porte), en deux couches. Un litre de peinture couvre " + M("10\\ \\text{m}^2") + " ; la peinture se vend en pots de " + M("2{,}5\\ \\text{L}") + ".",
        bet: { q: "Combien de pots faut-il acheter ?", choices: [0, 1, 2, 3].map((i) => String(pots - o + i)), good: o },
        calc: { label: "Aire à peindre, murs et plafond (en m²)", value: S },
        reveal: "Les quatre murs, déroulés, forment un rectangle : périmètre × hauteur = " + M(N(2 * (L + l)) + " \\cdot 2{,}5 = " + N(Sm)) + " m². Le plafond : " + M(N(L) + " \\cdot " + N(l) + " = " + N(Sp)) + " m², en tout " + M(N(S)) + " m². Deux couches : " + M(N(2 * S)) + " m², donc " + M(N(lit)) + " litres, soit " + M(N(lit) + " \\div 2{,}5 = " + N(lit / 2.5)) + " → " + pots + " pots (on arrondit vers le haut)." };
    } });

  // ===================== 3e série (26.11, « d'autres entrées ») =====================
  // sys : question réservée à un système (« CH » : contexte romand, CHF ; « FR » : contexte français, €, ×) ; sans sys,
  // contexte neutre (CHF devient € par frLocal en France). eur / NF : montants et nombres écrits à la française.
  const NF = (v, k) => N(v, k).replace(/\\text\{'\}/g, "\\,");
  const eur = (v) => M(NF(v, Number.isInteger(r6(v)) ? 0 : 2).replace(/\{,\}(\d)$/, "{,}$10") + "\\ \\text{€}");
  const m2 = (v) => v.toFixed(2).replace(".", "{,}");
  const PF = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  add({ key: "pieces", fam: "arnaque", uses: ["prop"], outil: "la proportionnalité : comparer deux packs, c'est comparer le prix d'une même quantité (ici 1'000 pièces).",
    make() {
      const [n1, p1, n2, p2] = pk([[1000, 9.9, 2800, 24.9], [500, 4.9, 2000, 21.9], [1000, 8.9, 5000, 49.9], [600, 5.9, 2500, 22.9]]);
      const u1 = (p1 / n1) * 1000, u2 = (p2 / n2) * 1000, cheap = u2 < u1 ? 1 : 0;
      return { titre: "La « meilleure offre » du jeu", q: "Dans un jeu en ligne, on achète des pièces virtuelles. Petit pack : " + T(n1) + " pièces pour " + chf(p1) + ". Grand pack, marqué « Meilleure offre ! » : " + T(n2) + " pièces pour " + chf(p2) + ".",
        bet: { q: "Lequel est le moins cher, pour la même quantité de pièces ?", choices: ["Le petit pack", "Le grand pack"], good: cheap },
        calc: { label: "Prix de " + T(1000) + " pièces avec le grand pack (en CHF, au centime)", value: r6(u2), round: 0.01 },
        reveal: "Grand pack : " + M(m2(p2) + " \\div " + N(n2) + " \\cdot 1\\text{'}000 \\approx " + m2(u2)) + " CHF les 1'000 pièces. Petit pack : " + M(m2(p1) + " \\div " + N(n1) + " \\cdot 1\\text{'}000 \\approx " + m2(u1)) + " CHF. " + (cheap ? "Le grand pack est bien moins cher." : "Le petit pack est moins cher : l'étiquette « Meilleure offre » ne prouve rien, il faut calculer.") };
    } });
  add({ key: "sucre", fam: "quotidien", uses: ["pct"], outil: "les pourcentages (enlever 30 %, c'est garder 70 % : on multiplie par 0,7) et la proportionnalité (grammes pour 100 mL).",
    make() {
      const s = pk([10, 10.6, 11]), r = pk([20, 25, 30]), [V, Vt] = pk([[330, "une canette de 33 cL"], [500, "une bouteille de 50 cL"]]), g = r6((s * (1 - r / 100) * V) / 100), cubes = g / 5;
      return { titre: "« −" + r + " % de sucre »", q: "Une boisson gazeuse contenait " + M(N(s) + "\\ \\text{g}") + " de sucre pour " + M("100\\ \\text{mL}") + ". Sa nouvelle recette annonce « " + pc(r) + " de sucre en moins ». Tu bois " + Vt + ". Un morceau de sucre pèse environ " + M("5\\ \\text{g}") + ".",
        bet: { q: "Avec la nouvelle recette, combien de morceaux de sucre y a-t-il dans " + Vt + " ?", choices: ["moins de 5", "entre 5 et 10", "plus de 10"], good: cubes < 5 ? 0 : cubes <= 10 ? 1 : 2 },
        calc: { label: "Masse de sucre dans " + Vt + " avec la nouvelle recette (en g, au dixième)", value: g, round: 0.1 },
        reveal: "Nouvelle recette : " + M(N(s) + " \\cdot " + N(1 - r / 100) + " = " + N(s * (1 - r / 100))) + " g pour 100 mL. Pour " + V + " mL : " + M(N(s * (1 - r / 100)) + " \\cdot " + N(V / 100) + " = " + N(g)) + " g, soit environ " + M(N(cubes, 1)) + " morceaux de sucre. « Moins sucré » ne veut pas dire « peu sucré »." };
    } });
  add({ key: "simpson", fam: "paradoxe", uses: ["pct"], outil: "les pourcentages : un pourcentage global dépend aussi de la répartition des essais (c'est le paradoxe de Simpson).",
    make() {
      let A, B;
      for (let t = 0; t < 400; t++) {
        const a2 = pk([20, 30, 40]), a3 = pk([60, 80, 100]), b2 = pk([80, 100, 120]), b3 = pk([10, 20]);
        const pa2 = pk([56, 58, 60, 62]), pb2 = pa2 - pk([2, 4]), pa3 = pk([36, 38, 40]), pb3 = pa3 - pk([3, 5]);
        A = { n2: a2, m2: Math.round((a2 * pa2) / 100), n3: a3, m3: Math.round((a3 * pa3) / 100) };
        B = { n2: b2, m2: Math.round((b2 * pb2) / 100), n3: b3, m3: Math.round((b3 * pb3) / 100) };
        if (A.m2 / A.n2 > B.m2 / B.n2 && A.m3 / A.n3 > B.m3 / B.n3 && (B.m2 + B.m3) / (B.n2 + B.n3) > (A.m2 + A.m3) / (A.n2 + A.n3) + 0.02) break;
        A = { n2: 30, m2: 18, n3: 100, m3: 38 }; B = { n2: 100, m2: 56, n3: 20, m3: 7 };
      }
      const tA = (100 * (A.m2 + A.m3)) / (A.n2 + A.n3), tB = (100 * (B.m2 + B.m3)) / (B.n2 + B.n3), w = (P, x) => x + " réussit " + M(P.m2) + " tirs à 2 points sur " + M(P.n2) + " (" + pc((100 * P.m2) / P.n2, 1) + ") et " + M(P.m3) + " tirs à 3 points sur " + M(P.n3) + " (" + pc((100 * P.m3) / P.n3, 1) + ")";
      return { titre: "Le meilleur tireur", q: "Bilan de la saison de basket. " + w(A, "Alex") + ". " + w(B, "Sam") + ". Alex est meilleur que Sam aux deux sortes de tirs.",
        bet: { q: "Qui a le meilleur pourcentage de réussite sur l'ensemble de ses tirs ?", choices: ["Alex, forcément", "Sam", "Ils sont à égalité"], good: 1 },
        calc: { label: "Pourcentage de réussite de Sam sur tous ses tirs (au dixième)", value: r6(tB), round: 0.1 },
        reveal: "Sam : " + M("\\frac{" + (B.m2 + B.m3) + "}{" + (B.n2 + B.n3) + "} \\approx " + N(tB, 1) + "\\,\\%") + ". Alex : " + M("\\frac{" + (A.m2 + A.m3) + "}{" + (A.n2 + A.n3) + "} \\approx " + N(tA, 1) + "\\,\\%") + ". Alex tente surtout des tirs à 3 points, les plus difficiles ; Sam surtout des tirs à 2 points. Être meilleur dans chaque catégorie ne suffit pas : la répartition compte." };
    } });
  add({ key: "orange", fam: "paradoxe", uses: ["volcone"], outil: "le volume de la boule, V = 4/3 × π × r³ : quand le rayon est multiplié par k, le volume est multiplié par k³.",
    make() {
      const [f, D, e] = pk([["une orange", 7, 0.5], ["une orange", 8, 0.7], ["un pamplemousse", 12, 1], ["une mandarine", 6, 0.4]]), R0 = D / 2, ri = R0 - e, v = r6(100 * (1 - (ri / R0) ** 3));
      return { titre: "L'orange épluchée", q: "Tu épluches " + f + " bien " + (f.startsWith("une") ? "ronde" : "rond") + " de " + M(N(D) + "\\ \\text{cm}") + " de diamètre. Sa peau a une épaisseur de " + M(N(e) + "\\ \\text{cm}") + ".",
        bet: { q: "Quelle part du volume du fruit part avec la peau ?", choices: ["environ 10 %", "environ 20 %", "plus de 30 %"], good: v < 15 ? 0 : v < 30 ? 1 : 2 },
        calc: { label: "Pourcentage du volume occupé par la peau (au dixième)", value: v, round: 0.1 },
        reveal: "Fruit entier : rayon " + M(N(R0)) + " cm ; sans la peau : rayon " + M(N(ri)) + " cm. Les volumes sont dans le rapport " + M("\\left(\\frac{" + N(ri) + "}{" + N(R0) + "}\\right)^3 \\approx " + N((ri / R0) ** 3, 3)) + " : il reste environ " + pc(100 - v, 1) + " du volume, la peau en prend " + pc(v, 1) + ". Une couche fine, mais tout autour, sur la partie la plus large de la boule." };
    } });
  add({ key: "lumiere", fam: "fermi", uses: ["vitesse", "sci"], outil: "la vitesse : durée = distance ÷ vitesse, avec de très grands nombres (notation scientifique).",
    make() {
      const o = pk([{ n: "Le Soleil", d: 1.5e8, dt: "150 millions de km", ch: ["environ 8 secondes", "environ 8 minutes", "environ 8 heures"], g: 1, fin: "Tu vois le Soleil tel qu'il était il y a plus de 8 minutes." },
        { n: "La Lune", d: 3.84e5, dt: "384'000 km", ch: ["environ 1 seconde", "environ 1 minute", "environ 1 heure"], g: 0, fin: "La lumière renvoyée par la Lune arrive en un peu plus d'une seconde." },
        { n: "Mars, au plus près,", d: 5.6e7, dt: "56 millions de km", ch: ["environ 3 secondes", "environ 3 minutes", "environ 3 heures"], g: 1, fin: "Un robot sur Mars ne peut pas être piloté en direct : chaque ordre met plusieurs minutes à arriver." }]);
      const v = o.d / 3e5;
      return { titre: "La lumière en route", q: "La lumière va à environ " + M("300\\text{'}000\\ \\text{km/s}") + ". " + o.n + " est à environ " + o.dt + " de la Terre.",
        bet: { q: "Combien de temps sa lumière met-elle pour arriver jusqu'à nous ?", choices: o.ch, good: o.g },
        calc: { label: "Durée du trajet de la lumière (en secondes)", value: r6(v), range: [v * 0.95, v * 1.05] },
        reveal: M("t = \\frac{d}{v} = \\frac{" + N(o.d / 10 ** Math.floor(Math.log10(o.d))) + " \\cdot 10^{" + Math.floor(Math.log10(o.d)) + "}}{3 \\cdot 10^5} " + (Math.abs(v * (v < 10 ? 100 : 1) - Math.round(v * (v < 10 ? 100 : 1))) < 1e-9 ? "= " : "\\approx ") /* 02.12 (revue n° 5) : « = » quand la valeur est exacte */ + N(v, v < 10 ? 2 : 0)) + " s. " + o.fin };
    } });
  add({ key: "photos", fam: "fermi", uses: ["decdiv"], outil: "la division et les conversions d'unités (1 Go = 1'000 Mo).",
    make() {
      const G = pk([64, 128, 256]), p = pk([2.5, 3, 4]), v = (G * 1000) / p;
      return { titre: "Combien de photos ?", q: "Ton téléphone a encore " + M(G + "\\ \\text{Go}") + " de libres (" + M("1\\ \\text{Go} = 1\\text{'}000\\ \\text{Mo}") + "). Une photo pèse environ " + M(N(p) + "\\ \\text{Mo}") + ".",
        bet: { q: "Combien de photos peux-tu encore prendre ?", choices: ["environ 400", "environ 4'000", "environ 40'000", "environ 400'000"], good: mag(v, [400, 4000, 40000, 400000]) },
        calc: { label: "Nombre de photos (arrondi)", value: Math.round(v), range: [v * 0.95, v * 1.05] },
        reveal: M(G + " \\cdot 1\\text{'}000 = " + N(G * 1000)) + " Mo, puis " + M(N(G * 1000) + " \\div " + N(p) + " \\approx " + N(Math.round(v))) + " photos. Une vidéo, elle, remplit la mémoire bien plus vite." };
    } });
  add({ key: "hirondelle", fam: "enigme", uses: ["vitesse"], outil: "la vitesse : inutile de suivre les allers-retours, il suffit de connaître la durée du vol (distance = vitesse × durée).",
    make() {
      const v = pk([12, 20]), D = pk([12, 18, 24, 30, 36]), [w, a] = pk([[50, "Une hirondelle"], [30, "Un petit drone"]]), t = D / (2 * v), d = r6(w * t);
      return { titre: "L'hirondelle et les deux cyclistes", q: "Deux cyclistes sont à " + M(D + "\\ \\text{km}") + " l'un de l'autre et roulent l'un vers l'autre, chacun à " + M(v + "\\ \\text{km/h}") + ". " + a + " part du premier, vole à " + M(w + "\\ \\text{km/h}") + " jusqu'au second, fait demi-tour, et ainsi de suite jusqu'à ce que les cyclistes se croisent.",
        bet: { q: "Quelle distance parcourt-" + (a.includes("drone") ? "il" : "elle") + " en tout ?", choices: ["moins de " + D + " km", "exactement " + D + " km", "plus de " + D + " km"], good: d < D ? 0 : d === D ? 1 : 2 },
        calc: { label: "Distance parcourue en vol (en km)", value: d, round: 0.1 },
        reveal: "Les cyclistes se rapprochent de " + M(2 * v + "\\ \\text{km/h}") + " : ils se croisent après " + M(D + " \\div " + 2 * v + " = " + N(t)) + " h. Pendant tout ce temps, on vole à " + w + " km/h : " + M(w + " \\cdot " + N(t) + " = " + N(d)) + " km. Pas besoin d'additionner une infinité d'allers-retours !" };
    } });
  add({ key: "traversee", fam: "enigme", uses: [], outil: "le raisonnement par étapes : repérer les paires interdites, et oser ramener un passager en arrière.",
    make() {
      const [L, C, X, xm] = pk([["un loup", "une chèvre", "un chou", "le chou"], ["un renard", "une poule", "un sac de grain", "le grain"]]), c = C.replace(/^une? /, "la "), l = L.replace(/^un /, "le "), x = X.replace(/^un /, "le ");
      return { titre: "La traversée", q: "Un passeur doit faire traverser une rivière à " + L + ", " + C + " et " + X + ". Sa barque ne peut porter que lui et un seul passager. Sans lui, " + l + " mange " + c + ", et " + c + " mange " + xm + ".",
        bet: { q: "Combien de traversées (aller ou retour) faut-il au minimum ?", choices: ["3", "5", "7", "C'est impossible"], good: 2 },
        calc: { label: "Nombre minimal de traversées", value: 7 },
        reveal: "1. " + c + " passe ; 2. retour à vide ; 3. " + l + " passe ; 4. on <b>ramène</b> " + c + " ; 5. " + x + " passe ; 6. retour à vide ; 7. " + c + " passe. Total : 7 traversées. Cette énigme figure déjà dans un recueil d'Alcuin, un savant de l'époque de Charlemagne, vers l'an 800." };
    } });
  add({ key: "cadenas", fam: "enigme", uses: ["puiss"], outil: "le dénombrement : 10 chiffres possibles sur chaque roue, donc 10 × 10 × 10 = 10³ codes pour 3 roues.",
    make() {
      const n = pk([3, 4]), s = pk([2, 3, 5]), codes = 10 ** n, m = r6((codes * s) / 60);
      return { titre: "Le cadenas à code", q: "Tu as oublié le code de ton cadenas : " + M(n) + " roues, chacune avec les chiffres de 0 à 9. Tu essaies les codes un par un, un toutes les " + M(s) + " secondes.",
        bet: { q: "Combien de temps te faut-il, au pire, pour tout essayer ?", choices: ["moins de 10 minutes", "entre 10 minutes et 1 heure", "plus d'une heure"], good: m < 10 ? 0 : m <= 60 ? 1 : 2 },
        calc: { label: "Temps maximal pour essayer tous les codes (en minutes, à l'unité)", value: m, round: 1 },
        reveal: M(n) + " roues : " + M("10^{" + n + "} = " + N(codes)) + " codes. " + M(N(codes) + " \\cdot " + s + " = " + N(codes * s)) + " s, soit " + M(N(codes * s) + " \\div 60 \\approx " + N(Math.round(m))) + " min. Une roue de plus, et c'est 10 fois plus long." };
    } });
  add({ key: "recharge", fam: "quotidien", sys: "CH", uses: ["decmul"], outil: "la multiplication et les conversions d'énergie (1 kWh = 1'000 Wh).",
    make() {
      const E = pk([15, 18, 20]), kwh = r6((E * 365) / 1000), c = r6(kwh * 0.28);
      return { titre: "Recharger son téléphone", q: "Une recharge complète de ton téléphone consomme environ " + M(E + "\\ \\text{Wh}") + " (pertes du chargeur comprises). Tu le recharges une fois par jour. En Suisse, le kilowattheure (" + M("1\\ \\text{kWh} = 1\\text{'}000\\ \\text{Wh}") + ") coûte environ " + chf(0.28) + " à un ménage.",
        bet: { q: "Combien coûte l'électricité pour une année de recharges ?", choices: ["moins de 5 CHF", "entre 5 et 50 CHF", "plus de 50 CHF"], good: c < 5 ? 0 : c <= 50 ? 1 : 2 },
        calc: { label: "Coût sur une année (en CHF, au centime)", value: c, round: 0.01 },
        reveal: M(E + " \\cdot 365 = " + N(E * 365)) + " Wh, soit " + M(N(kwh)) + " kWh. " + M(N(kwh) + " \\cdot 0{,}28 \\approx " + N(c, 2)) + " CHF par an : bien moins qu'un seul câble de rechange !" };
    } });
  add({ key: "rechargefr", fam: "quotidien", sys: "FR", uses: ["decmul"], outil: "la multiplication et les conversions d'énergie (1 kWh = 1 000 Wh).",
    make() {
      const E = pk([15, 18, 20]), kwh = r6((E * 365) / 1000), c = r6(kwh * 0.2);
      return { titre: "Recharger son téléphone", q: "Une recharge complète de ton téléphone consomme environ " + M(E + "\\ \\text{Wh}") + " (pertes du chargeur comprises). Tu le recharges une fois par jour. En France, le kilowattheure (" + M("1\\ \\text{kWh} = 1\\,000\\ \\text{Wh}") + ") coûte environ " + eur(0.2) + " au tarif réglementé.",
        bet: { q: "Combien coûte l'électricité pour une année de recharges ?", choices: ["moins de 5 €", "entre 5 et 50 €", "plus de 50 €"], good: c < 5 ? 0 : c <= 50 ? 1 : 2 },
        calc: { label: "Coût sur une année (en €, au centime)", value: c, round: 0.01 },
        reveal: M(E + " \\times 365 = " + NF(E * 365)) + " Wh, soit " + M(NF(kwh)) + " kWh. " + M(NF(kwh) + " \\times 0{,}20 \\approx " + NF(c, 2)) + " € par an : bien moins qu'un seul câble de rechange !" };
    } });
  add({ key: "tvafr", fam: "arnaque", sys: "FR", uses: ["pct"], outil: "les pourcentages : retrouver le prix avant une hausse, c'est diviser par 1,2, pas enlever 20 %.",
    make() {
      const HT = pk([150, 250, 400, 600, 1200]), TTC = r6(HT * 1.2), wrong = r6(TTC * 0.8);
      return { titre: "Le prix hors taxe", q: "En France, le taux normal de TVA est de " + pc(20) + " : le prix TTC est le prix hors taxe augmenté de 20 %. Un vendeur affiche " + eur(TTC) + " TTC et dit : « Pour le prix hors taxe, j'enlève 20 % : " + eur(wrong) + ". »",
        bet: { q: "A-t-il raison ?", choices: ["Oui, c'est le bon prix hors taxe", "Non, le vrai prix hors taxe est plus élevé", "Non, le vrai prix hors taxe est plus bas"], good: 1 },
        calc: { label: "Quel est le vrai prix hors taxe ? (en €)", value: HT, round: 0.01 },
        reveal: "TTC = HT × 1,2, donc HT = " + M(NF(TTC) + " \\div 1{,}2 = " + NF(HT)) + " €. Les 20 % se calculent sur le prix hors taxe, plus petit : enlever 20 % du prix TTC enlève trop (" + eur(r6(TTC - wrong)) + " au lieu de " + eur(r6(TTC - HT)) + ")." };
    } });
  add({ key: "fuseau", fam: "quotidien", uses: ["rel"], outil: "les nombres relatifs : le décalage horaire est la différence de deux écarts à l'heure universelle (UTC).",
    make() {
      const o = pk([{ c: "New York", z: -5, e: "un match de basket", H: [20, 21] }, { c: "Los Angeles", z: -8, e: "une cérémonie de remise de prix", H: [17, 18] },
        { c: "Tokyo", z: 9, e: "un concert", H: [18, 19, 20] }, { c: "Rio de Janeiro", z: -3, e: "un match de football", H: [16, 18, 19] }]);
      const H = pk(o.H), dz = 1 - o.z, raw = H + dz, v = ((raw % 24) + 24) % 24, j = raw >= 24 ? " le lendemain" : raw < 0 ? " la veille" : "";
      const zt = (z) => "UTC " + (z < 0 ? "− " + -z : "+ " + z);
      return { titre: "En direct de " + o.c, q: "En janvier, " + o.e + " commence à " + H + " h, heure de " + o.c + " (" + zt(o.z) + "). Chez toi, on est à l'heure " + zt(1) + ".",
        bet: { q: "Peux-tu le regarder en direct sans te lever en pleine nuit ?", choices: ["Oui", "Non"], good: v >= 7 ? 0 : 1 },
        calc: { label: "À quelle heure commence-t-il chez toi ? (heure de 0 à 23)", value: v },
        reveal: "Décalage : " + M("(+1) - (" + (o.z < 0 ? "-" : "+") + Math.abs(o.z) + ") = " + (dz > 0 ? "+" : "") + dz) + " h. " + M(H + " " + (dz < 0 ? "-" : "+") + " " + Math.abs(dz) + " = " + raw) + (raw >= 24 ? ", et " + M(raw + " - 24 = " + v) : "") + " : il commence à " + v + " h" + j + ", chez toi." };
    } });
  add({ key: "jetdeau", fam: "fermi", sys: "CH", uses: ["decdiv"], outil: "la division et les conversions de longueurs (m → mm).",
    make() {
      const [nom, ep, val] = pk([["5 francs", 2.35, 5], ["2 francs", 2.15, 2], ["1 franc", 1.55, 1]]), v = 140000 / ep;
      return { titre: "Le Jet d'eau en pièces de monnaie", q: "Le Jet d'eau de Genève monte à environ " + M("140\\ \\text{m}") + ". Une pièce de " + nom + " a une épaisseur de " + M(m2(ep) + "\\ \\text{mm}") + ". On imagine une pile de pièces aussi haute que le jet.",
        bet: { q: "Combien de pièces faut-il empiler ?", choices: ["environ 600", "environ 6'000", "environ 60'000", "environ 600'000"], good: mag(v, [600, 6000, 60000, 600000]) },
        calc: { label: "Nombre de pièces (arrondi)", value: Math.round(v), range: [v * 0.95, v * 1.05] },
        reveal: M("140\\ \\text{m} = 140\\text{'}000\\ \\text{mm}") + ", puis " + M("140\\text{'}000 \\div " + m2(ep) + " \\approx " + N(Math.round(v))) + " pièces, soit environ " + P(v * val) + " francs." };
    } });
  add({ key: "eiffel", fam: "fermi", sys: "FR", uses: ["decdiv"], outil: "la division et les conversions de longueurs (m → mm).",
    make() {
      const [nom, ep, val] = pk([["2 €", 2.2, 2], ["1 €", 2.33, 1], ["50 centimes", 2.38, 0.5]]), v = 330000 / ep;
      return { titre: "La tour Eiffel en pièces de monnaie", q: "La tour Eiffel mesure environ " + M("330\\ \\text{m}") + ". Une pièce de " + nom + " a une épaisseur de " + M(m2(ep) + "\\ \\text{mm}") + ". On imagine une pile de pièces aussi haute que la tour.",
        bet: { q: "Combien de pièces faut-il empiler ?", choices: ["environ 1\u202f500", "environ 15\u202f000", "environ 150\u202f000", "environ 1\u202f500\u202f000"], good: mag(v, [1500, 15000, 150000, 1500000]) },
        calc: { label: "Nombre de pièces (arrondi)", value: Math.round(v), range: [v * 0.95, v * 1.05] },
        reveal: M("330\\ \\text{m} = 330\\,000\\ \\text{mm}") + ", puis " + M("330\\,000 \\div " + m2(ep) + " \\approx " + NF(Math.round(v))) + " pièces, soit environ " + PF(v * val) + " €." };
    } });
  add({ key: "doubler", fam: "quotidien", uses: ["log"], outil: "les logarithmes : (1 + t/100)ⁿ ≥ 2 donne n ≥ ln 2 ÷ ln(1 + t/100) ; la « règle de 72 » en donne une bonne estimation : environ 72 ÷ t années.",
    make() {
      const t = pk([2, 3, 4, 6]), f = 1 + t / 100, x = Math.log(2) / Math.log(f), n = Math.ceil(x), C = pk([1000, 2000, 5000]);
      return { titre: "Doubler son argent", q: "Tu places " + chf(C) + " sur un placement qui rapporte " + pc(t) + " par an, intérêts composés (chaque année, les intérêts s'ajoutent au capital et rapportent à leur tour).",
        bet: { q: "Au bout de combien d'années ton capital aura-t-il doublé ?", choices: ["environ " + Math.round(100 / t) + " ans (100 % ÷ " + t + " %)", "environ " + Math.round(72 / t) + " ans", "environ " + 2 * Math.round(100 / t) + " ans"], good: 1 },
        calc: { label: "Nombre entier d'années pour atteindre au moins le double", value: n },
        reveal: "Après " + M("n") + " années : " + M(N(C) + " \\cdot " + N(f) + "^n") + ". On veut " + M(N(f) + "^n \\geq 2") + ", donc " + M("n \\geq \\frac{\\ln 2}{\\ln " + N(f) + "} \\approx " + N(x, 2)) + " : il faut " + n + " ans, moins que les " + Math.round(100 / t) + " ans qu'on imagine. Les banquiers utilisent la « règle de 72 » : " + M("72 \\div " + t + " = " + N(72 / t)) + " ans environ." };
    } });

  /* 27.11 (logo de l'app, demande de l'enseignant) : la pépite du logo tient dans un rectangle d'or (160·φ × 160) et son
     reflet est une spirale d'or (tools/logo/gen_logos.py). Le rectangle est mesuré au dixième de mm sur un autocollant. */
  /* 30.11 (logo R6) : la pépite tient dans le rectangle d'or 324 × 324/φ (LOGO_PHI) et la spirale de son reflet est la spirale
     d'or de CE rectangle (son œil est dans le grand reflet) ; étincelles retirées de la figure (elles dépassent du rectangle). */
  add({ key: "logo", fam: "enigme", uses: ["decdiv", "rac"], outil: "le rapport de deux longueurs (une division) et le nombre d'or φ = (1 + √5) ÷ 2 ≈ 1,618, la solution positive de φ² = φ + 1.",
    make() {
      const PHI = (1 + Math.sqrt(5)) / 2, h = pk([30, 35, 40, 45, 50, 55, 60]), w = Math.round(h * PHI * 10) / 10;
      const obj = pk(["un autocollant", "la couverture d'un cahier", "un badge", "une affiche de classe"]);
      const inner = typeof LOGO_NUGGET === "string" ? LOGO_NUGGET.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").replace(/<g data-spk[^>]*>[\s\S]*?<\/g>/, "").replace(/ id="pgn/g, ' id="pgq').replace(/url\(#pgn/g, "url(#pgq") : "";
      const F = typeof LOGO_PHI === "object" && LOGO_PHI.w ? LOGO_PHI : { x: 96, y: 158.878, w: 324, h: 200.243, ou: "pepite" }, refl = F.ou === "reflet";
      const lw = N(w).replace("{,}", ",");
      const fig = `<svg viewBox="${F.x - 14} ${F.y - 36} ${F.w + 100} ${F.h + 76}" width="300" style="max-width:100%;height:auto" role="img" aria-label="La pépite du logo et un rectangle en pointillés de ${lw} mm sur ${h} mm">${inner}`
        + `<rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="9 7"/>`
        + `<text x="${F.x + F.w / 2}" y="${F.y - 10}" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor" stroke="var(--card, #fff)" stroke-width="5" paint-order="stroke">${lw} mm</text>`
        + `<text x="${refl ? F.x - 8 : F.x + F.w + 10}" y="${F.y + F.h / 2 + 6}" text-anchor="${refl ? "end" : "start"}" font-size="17" font-weight="700" fill="currentColor" stroke="var(--card, #fff)" stroke-width="5" paint-order="stroke">${h} mm</text></svg>`;
      /* 01.12 (commentaire de l'auteur cur-logo : sans le ², on croyait voir un deuxième logo) : « sans le ² » dit dans l'énoncé */
      return { titre: "Le secret du logo", q: "Le logo de " + APP_NAME + " cache un nombre célèbre. Voici sa pépite, dessinée seule, sans le ². Sur " + obj + (refl ? ", le reflet brillant de la pépite (sa spirale) est tracé exactement dans le rectangle en pointillés : " : ", la pépite tient exactement dans le rectangle en pointillés : ") + T(w, 1) + " mm de large et " + T(h) + " mm de haut.",
        fig,
        bet: { q: "Quel nombre célèbre se cache dans ce rectangle ?", choices: ["π ≈ 3,14", "le nombre d'or ≈ 1,618", "√2 ≈ 1,414 (comme une feuille A4)"], good: 1 },
        calc: { label: "Calcule le rapport largeur ÷ hauteur du rectangle (au centième)", value: Math.round((w / h) * 100) / 100, round: 0.01 },
        reveal: M(N(w, 1) + " \\div " + h + " \\approx " + N(w / h, 3)) + " : c'est le <b>nombre d'or</b> " + M("\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1{,}618") + ". Un rectangle dont la largeur vaut " + M("\\varphi") + " fois la hauteur est un <b>rectangle d'or</b> : si on en retire un carré, il reste un rectangle d'or plus petit. En recommençant, et en traçant un quart de cercle dans chaque carré, on obtient la <b>spirale d'or</b> de ce rectangle… regarde bien le reflet de la pépite : elle s'y enroule !" };
    } });
  // ===================== 4e série (28.11, programme de l'année : 11e, 1re et 2e Collège) =====================
  // Inventaire du 28.11 (archive/inventaire_curieux_histoire_28-11.md) : rien n'était lié au programme de l'année en
  // 11e (fonctions et algèbre, espace), en 1re et en 2e Collège. Contextes neutres (CHF → € par frLocal en France).
  // --- 11e ---
  add({ key: "carre50", fam: "enigme", uses: ["idrem"], outil: "les identités remarquables : (a − b)² = a² − 2ab + b² et (a + b)² = a² + 2ab + b², avec un a « rond ».",
    make() {
      const a = pk([30, 50, 70, 100]), d = pk([1, 2, 3]), s = pk([-1, 1]), n = a + s * d, v = n * n;
      const sg = s < 0 ? "-" : "+";
      return { titre: "Plus vite que la calculatrice", q: "Ton voisin parie qu'il calcule " + M(n + "^2") + " de tête avant que tu aies sorti ta calculatrice. Son secret : " + M(n + " = " + a + " " + sg + " " + d) + ".",
        bet: { q: "Quelle astuce utilise-t-il ?", choices: [M("(" + a + " " + sg + " " + d + ")^2 = " + a + "^2 " + sg + " " + 2 * d + " \\cdot " + a + " + " + d * d), M("(" + a + " " + sg + " " + d + ")^2 = " + a + "^2 " + sg + " " + d * d), "Il connaît par cœur tous les carrés jusqu'à " + (a + 10)], good: 0 },
        calc: { label: "À toi : calcule " + M(n + "^2") + " avec son astuce", value: v },
        reveal: M("(" + a + " " + sg + " " + d + ")^2 = " + N(a * a) + " " + sg + " " + N(2 * d * a) + " + " + d * d + " = " + N(v)) + ". Le piège : oublier le double produit " + M("2 \\cdot " + a + " \\cdot " + d) + " et écrire " + M(N(a * a) + " " + sg + " " + d * d + " = " + N(a * a + s * d * d)) + "." };
    } });
  add({ key: "ballon", fam: "quotidien", uses: ["eq2"], outil: "l'équation produit nul : h = t(v − 5t) = 0 donne t = 0 (le départ) ou t = v ÷ 5 (le retour au sol).",
    make() {
      const v = pk([10, 15, 20, 25]), t = v / 5, H = (v * v) / 20, [what, pr] = pk([["un ballon", "le"], ["une balle de tennis", "la"], ["une balle de jonglage", "la"]]);
      return { titre: "Combien de temps en l'air ?", q: "Tu lances " + what + " verticalement vers le haut, à " + M(v + "\\ \\text{m/s}") + ". Sans le frottement de l'air, sa hauteur (en m) au-dessus de ta main après " + M("t") + " secondes vaut " + M("h = " + v + "t - 5t^2") + ".",
        bet: { q: "Si tu " + pr + " lançais deux fois plus vite, " + (pr === "le" ? "il" : "elle") + " resterait en l'air…", choices: ["deux fois plus longtemps", "quatre fois plus longtemps", "à peine plus longtemps"], good: 0 },
        calc: { label: "Au bout de combien de secondes revient-" + (pr === "le" ? "il" : "elle") + " à la hauteur de ta main ?", value: t },
        reveal: M(v + "t - 5t^2 = t(" + v + " - 5t) = 0") + " : produit nul, donc " + M("t = 0") + " (le départ) ou " + M(v + " - 5t = 0") + ", soit " + M("t = " + N(t)) + " s. Deux fois plus vite : " + M("t = " + N(2 * t)) + " s, deux fois plus longtemps. Mais " + (pr === "le" ? "il" : "elle") + " monte <b>quatre</b> fois plus haut (" + M(N(H)) + " m, puis " + M(N(4 * H)) + " m) : la hauteur dépend du carré de la vitesse." };
    } });
  add({ key: "pattes", fam: "enigme", uses: ["sys2"], outil: "les systèmes de deux équations : une équation pour les têtes (ou les objets), une pour les pattes (ou les roues).",
    make() {
      const w = pk([{ a: "poules", b: "lapins", ka: 2, kb: 4, u: "têtes", p: "pattes", lieu: "Dans la cour d'une ferme" }, { a: "motos", b: "voitures", ka: 2, kb: 4, u: "véhicules", p: "roues", lieu: "Sur un parking" },
        { a: "tabourets à 3 pieds", b: "chaises à 4 pieds", ka: 3, kb: 4, u: "sièges", p: "pieds", lieu: "Dans une salle de spectacle" }]);
      let A, B; do { A = R.int(8, 30); B = R.int(5, 25); } while (A === B || Math.abs(A - B) < 3);
      const H = A + B, P = w.ka * A + w.kb * B;
      return { titre: "Têtes et pattes", q: w.lieu + ", il y a des " + w.a + " et des " + w.b + ". On compte " + M(H) + " " + w.u + " et " + M(P) + " " + w.p + ".",
        bet: { q: "Y a-t-il plus de " + w.a + " ou de " + w.b + " ?", choices: ["Plus de " + w.a, "Plus de " + w.b, "Autant des deux"], good: A > B ? 0 : 1 },
        calc: { label: "Combien y a-t-il de " + w.b + " ?", value: B },
        reveal: "Avec " + M("x") + " " + w.a + " et " + M("y") + " " + w.b + " : " + M("x + y = " + H) + " et " + M(w.ka + "x + " + w.kb + "y = " + P) + ". On multiplie la première par " + w.ka + " et on soustrait : " + M((w.kb - w.ka === 1 ? "" : w.kb - w.ka) + "y = " + P + " - " + w.ka * H + " = " + (P - w.ka * H)) + (w.kb - w.ka === 1 ? "" : ", donc " + M("y = " + B)) + " et " + M("x = " + A) + ". L'astuce cachée : si tous étaient des " + w.a + ", il n'y aurait que " + M(w.ka * H) + " " + w.p + " ; chaque " + w.b.split(" ")[0].replace(/s$/, "") + " en ajoute " + (w.kb - w.ka) + "." };
    } });
  add({ key: "geant", fam: "paradoxe", uses: ["simil"], outil: "les similitudes : quand les longueurs sont multipliées par k, les aires le sont par k² et les volumes (donc les masses) par k³.",
    make() {
      const k = pk([2, 3, 4, 5]), m = pk([50, 55, 60, 65]), t = pk([1.6, 1.65, 1.7]), Mg = m * k ** 3;
      return { titre: "Pourquoi les géants n'existent pas", q: "Imagine un géant " + M(k) + " fois plus grand que toi, exactement avec tes proportions : toutes ses longueurs sont multipliées par " + M(k) + " (il mesure " + M(N(t * k) + "\\ \\text{m}") + "). Tu pèses " + M(m + "\\ \\text{kg}") + ".",
        bet: { q: "Sa masse est…", choices: [M(k) + " fois la tienne", M(k * k) + " fois la tienne", M(k ** 3) + " fois la tienne"], good: 2 },
        calc: { label: "Quelle est la masse du géant (en kg) ?", value: Mg },
        reveal: "Le volume est multiplié par " + M(k + "^3 = " + k ** 3) + " : " + M(m + " \\cdot " + k ** 3 + " = " + N(Mg)) + " kg. Mais la section de ses os n'est multipliée que par " + M(k + "^2 = " + k * k) + " : chaque cm² d'os porte " + M(k) + " fois plus de poids que chez toi, et ses jambes se briseraient. Galilée l'a expliqué en 1638 : c'est pour cela que les grands animaux ont des os bien plus épais, en proportion." };
    } });
  add({ key: "equerre", fam: "enigme", uses: ["cercthales"], outil: "le cercle de Thalès : si C est sur le cercle de diamètre [AB], l'angle en C est droit ; puis Pythagore dans le triangle ABC.",
    make() {
      const [d, a, b] = pk([[10, 6, 8], [13, 5, 12], [25, 7, 24], [17, 8, 15], [15, 9, 12], [26, 10, 24], [20, 12, 16]]), [x, y] = R.int(0, 1) ? [a, b] : [b, a];
      const ctx = pk(["Sur ta feuille, tu traces", "Dans la cour, avec une corde et un piquet, tu traces", "Sur une planche, tu traces"]), u = ctx.includes("cour") ? "m" : "cm";
      return { titre: "Un angle droit sans équerre", q: ctx + " un cercle de diamètre " + M("AB = " + d + "\\ \\text{" + u + "}") + ", puis tu choisis un point " + M("C") + " sur le cercle, à " + M(x + "\\ \\text{" + u + "}") + " de " + M("A") + ".",
        bet: { q: "L'angle " + M("\\widehat{ACB}") + " mesure…", choices: ["cela dépend de l'endroit où l'on met C", "toujours 90°", "toujours 60°"], good: 1 },
        calc: { label: "Longueur " + M("BC") + " (en " + u + ")", value: y },
        reveal: "C est sur le cercle de diamètre [AB] : le triangle ABC est rectangle en C (cercle de Thalès), où que soit C. Pythagore : " + M("BC^2 = " + d + "^2 - " + x + "^2 = " + (d * d - x * x)) + ", donc " + M("BC = " + y) + " " + u + ". Un cercle, un diamètre et un point suffisent à faire un angle droit parfait." };
    } });
  add({ key: "mouche", fam: "enigme", uses: ["repere3d"], outil: "les coordonnées dans l'espace : la distance de O(0 ; 0 ; 0) à P(x ; y ; z) vaut √(x² + y² + z²) (Pythagore deux fois).",
    make() {
      let L, l, h, d; do { L = pk([4, 4.5, 5, 5.5, 6]); l = pk([3, 3.5, 4]); h = pk([2.4, 2.5, 2.6]); d = Math.sqrt(L * L + l * l + h * h); } while (Math.abs(d - 6) < 0.08 || Math.abs(d - 7) < 0.08);
      return { titre: "La mouche dans la chambre", q: "Une chambre en forme de pavé mesure " + M(N(L) + "\\ \\text{m}") + " sur " + M(N(l) + "\\ \\text{m}") + ", avec " + M(N(h) + "\\ \\text{m}") + " de hauteur. On place un repère dans un coin du sol : O(0 ; 0 ; 0). Une mouche part de O et vole en ligne droite jusqu'au coin opposé du plafond, " + M("P(" + N(L) + "\\,;\\," + N(l) + "\\,;\\," + N(h) + ")") + ".",
        bet: { q: "Quelle distance parcourt-elle ?", choices: ["moins de 6 m", "entre 6 et 7 m", "plus de 7 m"], good: d < 6 ? 0 : d < 7 ? 1 : 2 },
        calc: { label: "Distance OP (en m, au centième)", value: Math.round(d * 100) / 100, round: 0.01 },
        reveal: "Au sol, la diagonale vaut " + M("\\sqrt{" + N(L) + "^2 + " + N(l) + "^2}") + " ; avec la hauteur, Pythagore une deuxième fois : " + M("OP = \\sqrt{" + N(L) + "^2 + " + N(l) + "^2 + " + N(h) + "^2} = \\sqrt{" + N(L * L + l * l + h * h) + "} \\approx " + N(d, 2)) + " m. C'est la plus longue ligne droite qui tienne dans la pièce." };
    } });
  add({ key: "magie", fam: "enigme", uses: ["idrem", "parenth"], outil: "le calcul littéral : avec x à la place du nombre choisi, (x + a)² − x(x + 2a) se réduit à a² : x disparaît.",
    make() {
      const a = pk([3, 4, 5, 6, 7, 8]), x = R.int(12, 39);
      /* 02.12 (commentaire de l'auteur sur cur-magie-8mu : « énoncé pas super clair ») : les étapes du tour, une par ligne, avec deux résultats nommés A et B. */
      return { titre: "Le tour de magie", q: "Un magicien te dit : « Pense à un nombre entier.<br>① Ajoute-lui " + a + ", puis élève le résultat au carré : c'est le nombre A.<br>② Ajoute " + 2 * a + " à ton nombre de départ, puis multiplie le résultat par ton nombre de départ : c'est le nombre B.<br>③ Calcule A − B. Je devine ton résultat ! »",
        bet: { q: "Comment le magicien peut-il deviner ?", choices: ["Il ne peut pas : chacun trouve un résultat différent", "Tout le monde trouve le même résultat", "Il devine seulement si le nombre est pair"], good: 1 },
        calc: { label: "Fais le tour avec le nombre " + x + " : combien vaut A − B ?", value: a * a },
        reveal: "A = " + M("(" + x + " + " + a + ")^2 = " + N((x + a) ** 2)) + " et B = " + M("(" + x + " + " + 2 * a + ") \\cdot " + x + " = " + N(x * (x + 2 * a))) + ", donc " + M("A - B = " + a * a) + ". Avec " + M("x") + " : " + M("(x + " + a + ")^2 - x(x + " + 2 * a + ") = x^2 + " + 2 * a + "x + " + a * a + " - x^2 - " + 2 * a + "x = " + a * a) + ". Le nombre choisi disparaît : le résultat est toujours " + a * a + "." };
    } });
  add({ key: "cadre", fam: "paradoxe", uses: ["probeq2"], outil: "un problème du 2e degré : (L + 2x)(l + 2x) = 2 × L × l, puis la formule (ou la factorisation).",
    make() {
      const [l, L] = pk([[12, 18], [16, 24], [20, 30], [24, 36], [28, 42]]), x = l / 4, b = (L + l) / 2, c = (L * l) / 4;
      return { titre: "Le cadre aussi grand que la photo", q: "Tu encadres une photo de " + M(l + "\\ \\text{cm}") + " sur " + M(L + "\\ \\text{cm}") + " avec un cadre de même largeur " + M("x") + " tout autour. Tu veux que le cadre seul ait la même aire que la photo.",
        bet: { q: "Quelle largeur faut-il ?", choices: ["à peu près la moitié du petit côté", "le quart du petit côté", "un dixième du petit côté"], good: 1 },
        calc: { label: "Largeur " + M("x") + " du cadre (en cm)", value: x },
        reveal: "Photo et cadre ensemble : " + M("(" + L + " + 2x)(" + l + " + 2x) = 2 \\cdot " + L * l) + ". En développant : " + M("4x^2 + " + 2 * (L + l) + "x - " + L * l + " = 0") + ", soit " + M("x^2 + " + b + "x - " + c + " = 0") + ", donc " + M("(x - " + N(x) + ")(x + " + N(b + x) + ") = 0") + " : " + M("x = " + N(x)) + " cm (l'autre solution est négative). Un cadre étroit suffit, car il fait tout le tour." };
    } });
  add({ key: "cornet", fam: "paradoxe", uses: ["volcone", "simil"], outil: "le volume du cône, V = π × r² × h ÷ 3, et les similitudes : à mi-hauteur, le petit cône est une réduction de rapport 1/2, donc de volume (1/2)³ = 1/8.",
    make() {
      const [r, h] = pk([[3, 9], [4, 12], [4, 10], [5, 12], [3, 10]]), V = (Math.PI * r * r * h) / 3, v = V / 8, what = pk(["Un verre à cocktail", "Un gobelet conique en papier", "Une flûte conique"]);
      return { titre: "À moitié plein ?", q: what + " a la forme d'un cône pointe en bas : rayon " + M(r + "\\ \\text{cm}") + " en haut, profondeur " + M(h + "\\ \\text{cm}") + ". On le remplit jusqu'à la moitié de sa profondeur.",
        bet: { q: "Quelle part du volume est remplie ?", choices: ["la moitié", "un quart", "un huitième"], good: 2 },
        calc: { label: "Volume rempli (en cm³, au dixième)", value: Math.round(v * 10) / 10, round: 0.1 },
        reveal: "Le liquide forme un petit cône de rayon " + M(N(r / 2)) + " cm et de hauteur " + M(N(h / 2)) + " cm : " + M("\\frac{\\pi \\cdot " + N(r / 2) + "^2 \\cdot " + N(h / 2) + "}{3} \\approx " + N(v, 1)) + " cm³, sur " + M(N(V, 1)) + " cm³ en tout : un huitième ! Toutes les longueurs sont divisées par 2, le volume par " + M("2^3 = 8") + ". Rempli « à mi-hauteur », un verre conique est presque vide." };
    } });
  // --- 1re Collège ---
  add({ key: "billet", fam: "quotidien", uses: ["optim"], outil: "l'optimisation : la recette R(x) = (p + x)(N − kx) est une fonction du 2e degré ; son maximum est au sommet de la parabole.",
    make() {
      const p = pk([12, 15, 18, 20]), k = pk([8, 10, 15, 20]), x = R.int(3, 8), Nn = k * (p + 2 * x), what = pk(["un concert de l'école", "une pièce de théâtre", "un festival de cinéma en plein air"]);
      return { titre: "Le prix qui rapporte le plus", q: "Pour " + what + ", le billet coûte " + chf(p) + " et " + M(N(Nn)) + " spectateurs viennent. Une enquête montre que chaque hausse de " + chf(1) + " fait perdre " + M(k) + " spectateurs.",
        bet: { q: "Augmenter le prix…", choices: ["fait toujours perdre de l'argent", "rapporte plus, mais seulement jusqu'à un certain prix", "rapporte toujours plus"], good: 1 },
        calc: { label: "Quel prix du billet rapporte la plus grande recette ? (en CHF)", value: p + x },
        reveal: "Avec une hausse de " + M("x") + " CHF : " + M("R(x) = (" + p + " + x)(" + Nn + " - " + k + "x)") + ". Ses zéros sont " + M("x = -" + p) + " et " + M("x = " + (p + 2 * x)) + " ; le sommet est au milieu : " + M("x = " + x) + ". Billet à " + chf(p + x) + " : recette " + chf((p + x) * (Nn - k * x)) + ", contre " + chf(p * Nn) + " au départ." };
    } });
  add({ key: "euler41", fam: "paradoxe", uses: ["contrex"], outil: "le contre-exemple : beaucoup d'exemples ne prouvent rien ; un seul contre-exemple suffit à réfuter une affirmation.",
    make() {
      const [e, n0, s] = pk([["n^2 + n + 41", 40, "+"], ["n^2 - n + 41", 41, "-"]]), k = R.int(2, 9), vk = k * k + (s === "+" ? k : -k) + 41;
      return { titre: "La formule à nombres premiers", q: "Euler a signalé en 1772 que " + M(e) + " donne un nombre premier pour " + M("n = 1, 2, 3") + "… Par exemple, pour " + M("n = " + k) + ", on obtient " + M(vk) + ", qui est premier. On l'a vérifié pour les 30 premières valeurs de " + M("n") + ".",
        bet: { q: "Cette formule donne-t-elle toujours un nombre premier ?", choices: ["Oui, 30 exemples le prouvent", "Non, il existe un n pour lequel elle échoue", "On ne pourra jamais le savoir"], good: 1 },
        calc: { label: "Calcule la valeur pour " + M("n = " + n0), value: 1681 },
        reveal: "Pour " + M("n = " + n0) + " : " + M(n0 + "^2 " + s + " " + n0 + " + 41 = 1\\text{'}681 = 41^2") + ", qui n'est pas premier. La formule marche pour 40 valeurs de suite, puis échoue : des dizaines d'exemples ne remplacent pas une démonstration." };
    } });
  add({ key: "consecutifs", fam: "enigme", uses: ["demoalg"], outil: "la démonstration algébrique : n + (n + 1) + (n + 2) = 3(n + 1), toujours un multiple de 3, et le nombre du milieu vaut la somme ÷ 3.",
    make() {
      const m = R.int(24, 95), S = 3 * m;
      return { titre: "Le calcul de tête de Léa", q: "Léa propose : « Donne-moi la somme de trois nombres entiers consécutifs, je te dis tout de suite les trois nombres. » Tom annonce " + M(S) + ".",
        bet: { q: "Peut-on obtenir n'importe quelle somme avec trois entiers consécutifs ?", choices: ["Oui, n'importe quel entier", "Non, seulement des multiples de 3", "Non, seulement des nombres pairs"], good: 1 },
        calc: { label: "Quel est le plus petit des trois nombres de Tom ?", value: m - 1 },
        reveal: M("n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)") + " : la somme est toujours un multiple de 3, et " + M("n + 1") + ", le nombre du milieu, vaut la somme divisée par 3. Ici " + M(S + " \\div 3 = " + m) + " : les nombres sont " + (m - 1) + ", " + m + " et " + (m + 1) + ". Si Tom annonce " + (S + 1) + ", Léa sait qu'il triche." };
    } });
  add({ key: "rdv", fam: "enigme", uses: ["absval"], outil: "la valeur absolue : la distance entre x et a vaut |x − a| ; la somme des distances est la plus petite à la médiane des positions.",
    make() {
      let p, mean; do { p = [...new Set([...Array(5)].map(() => R.int(0, 24)))].sort((a, b) => a - b); mean = p.length === 5 ? p.reduce((s, v) => s + v, 0) / 5 : 0; } while (p.length < 5 || Math.abs(mean - p[2]) < 1.5 || Math.abs((p[0] + p[4]) / 2 - p[2]) < 1.5);
      const tot = p[4] - p[0] + p[3] - p[1], noms = ["Ana", "Ben", "Chloé", "Dario", "Emma"];
      return { titre: "Le point de rendez-vous", q: "Cinq amis habitent le long d'une même route. Leurs maisons sont aux bornes " + p.map((v, i) => noms[i] + " " + M(v)).join(", ") + " (en km). Ils veulent se retrouver en un point de la route en marchant le moins possible au total.",
        bet: { q: "Où se retrouver ?", choices: ["au milieu, entre les deux maisons extrêmes", "à la moyenne des cinq positions", "chez " + noms[2] + ", la maison du milieu"], good: 2 },
        calc: { label: "Distance totale parcourue par les cinq, au meilleur point (en km)", value: tot },
        reveal: "En un point " + M("x") + ", la marche totale vaut " + M(p.map((v) => "|x - " + v + "|").join(" + ")) + ". Si l'on s'éloigne de la maison du milieu, on se rapproche de deux amis mais on s'éloigne de trois : le minimum est en " + M("x = " + p[2]) + " (la <b>médiane</b>). Total : " + M((p[4] - p[0]) + " + " + (p[3] - p[1]) + " + 0 = " + tot) + " km. À la moyenne (" + M(N(mean, 1)) + "), on marcherait " + M(N(p.reduce((s, v) => s + Math.abs(mean - v), 0), 1)) + " km." };
    } });
  add({ key: "colline", fam: "quotidien", uses: ["inter"], outil: "l'intersection de deux graphes : on égalise les deux expressions, bx − cx² = mx, et on résout.",
    make() {
      const [b, c, m] = pk([[1, 0.05, 0.25], [1, 0.05, 0.2], [1, 0.05, 0.4], [1, 0.04, 0.2], [1, 0.04, 0.4], [0.8, 0.04, 0.2]]), x = Math.round(((b - m) / c) * 1e6) / 1e6, xf = Math.round((b / c) * 1e6) / 1e6;
      const who = pk(["Un footballeur", "Une joueuse de rugby", "Un gardien de but"]);
      return { titre: "Le ballon et la colline", q: who + " tape dans le ballon au pied d'une colline. Sa trajectoire : " + M("y = " + (b === 1 ? "" : N(b)) + "x - " + N(c) + "x^2") + " ; la pente de la colline : " + M("y = " + N(m) + "x") + " (" + M("x") + " et " + M("y") + " en mètres).",
        bet: { q: "Par rapport à un terrain plat, le ballon retombe…", choices: ["plus près", "au même endroit", "plus loin"], good: 0 },
        calc: { label: "À quelle distance horizontale " + M("x") + " (en m) touche-t-il la colline ?", value: x },
        reveal: M((b === 1 ? "" : N(b)) + "x - " + N(c) + "x^2 = " + N(m) + "x") + " donne " + M("x(" + N(r6(b - m)) + " - " + N(c) + "x) = 0") + " : " + M("x = 0") + " (le départ) ou " + M("x = " + N(r6(b - m)) + " \\div " + N(c) + " = " + N(x)) + " m. Sur terrain plat (" + M("y = 0") + "), il irait jusqu'à " + M(N(xf)) + " m : la colline l'arrête plus tôt." };
    } });
  add({ key: "nuages", fam: "fermi", uses: ["trigo"], outil: "la trigonométrie du triangle rectangle : hauteur = distance × tan(angle).",
    make() {
      const d = pk([300, 400, 500, 600]), a = pk([55, 60, 65, 70]), h = d * Math.tan((a * Math.PI) / 180);
      return { titre: "La hauteur des nuages", q: "Avant les appareils laser, on mesurait la nuit la base des nuages sur les aérodromes avec un projecteur : il éclaire verticalement, et la tache de lumière se voit sur les nuages. Un observateur, à " + M(d + "\\ \\text{m}") + " du projecteur, voit la tache sous un angle de " + M(a + "°") + " au-dessus de l'horizontale.",
        bet: { q: "La base des nuages est…", choices: ["à moins de 500 m", "entre 500 m et 2 km", "à plus de 2 km"], good: h < 500 ? 0 : h <= 2000 ? 1 : 2 },
        calc: { label: "Hauteur de la base des nuages (en m)", value: Math.round(h), range: [h * 0.97, h * 1.03] },
        reveal: "Projecteur, observateur et tache forment un triangle rectangle : " + M("\\tan " + a + "° = \\frac{h}{" + d + "}") + ", donc " + M("h = " + d + " \\cdot \\tan " + a + "° \\approx " + N(Math.round(h))) + " m. Une seule distance et un seul angle suffisent." };
    } });
  add({ key: "taxis", fam: "quotidien", uses: ["modaff"], outil: "la modélisation par des fonctions du premier degré : prix = prise en charge + prix au km × distance ; les deux droites se coupent au prix égal.",
    make() {
      const [A0, pA, B0, pB] = pk([[10, 3, 4, 3.5], [9, 3.2, 5, 3.7], [13, 2.8, 6, 3.3], [8, 3, 5, 3.5], [11, 2.9, 5, 3.5]]), d = r6((A0 - B0) / (pB - pA));
      let D; do D = R.int(3, 20); while (Math.abs(D - d) < 2);
      return { titre: "Deux taxis", q: "Taxi Éclair : " + chf(A0) + " de prise en charge, puis " + chf(pA) + " par km. Taxi Express : " + chf(B0) + " de prise en charge, puis " + chf(pB) + " par km. Tu dois faire " + M(D + "\\ \\text{km}") + ".",
        bet: { q: "Lequel choisir pour ce trajet ?", choices: ["Éclair", "Express", "C'est le même prix"], good: D > d ? 0 : 1 },
        calc: { label: "À partir de quelle distance (en km) les deux taxis coûtent-ils le même prix ?", value: d },
        reveal: "Éclair : " + M("f(x) = " + N(A0) + " + " + N(pA) + "x") + " ; Express : " + M("g(x) = " + N(B0) + " + " + N(pB) + "x") + ". Égalité : " + M(N(A0 - B0) + " = " + N(r6(pB - pA)) + "x") + ", donc " + M("x = " + N(d)) + " km. En dessous, Express (prise en charge plus basse) gagne ; au-dessus, Éclair (km moins cher). Pour " + D + " km : Éclair " + chf(r6(A0 + pA * D)) + ", Express " + chf(r6(B0 + pB * D)) + "." };
    } });
  add({ key: "periode", fam: "enigme", uses: ["ensembles"], outil: "les nombres rationnels : un développement décimal périodique est une fraction ; avec x = 0,abab…, 100x − x = ab.",
    make() {
      const ab = pk([18, 27, 36, 45, 54, 63, 72, 12, 15, 21, 24, 42, 51, 57]), g = gcd(ab, 99), den = 99 / g, s = String(ab).padStart(2, "0");
      return { titre: "Le nombre qui se répète", q: "En divisant deux entiers, tu obtiens " + M("0{,}" + s + s + s + s + "\\ldots") + " : les chiffres " + s + " se répètent sans fin.",
        bet: { q: "Ce nombre est-il une fraction (un quotient de deux entiers) ?", choices: ["Non : il a une infinité de décimales", "Oui, c'est une fraction", "Seulement si on l'arrondit"], good: 1 },
        calc: { label: "Écris-le comme une fraction irréductible : quel est son dénominateur ?", value: den },
        reveal: "Avec " + M("x = 0{,}" + s + s + "\\ldots") + " : " + M("100x = " + ab + "{,}" + s + s + "\\ldots") + ". En soustrayant, les décimales s'annulent : " + M("99x = " + ab) + ", donc " + M("x = \\frac{" + ab + "}{99} = \\frac{" + ab / g + "}{" + den + "}") + ". Tout nombre décimal périodique est rationnel. La même astuce montre que " + M("0{,}999\\ldots = 1") + " !" };
    } });
  // --- 2e Collège ---
  add({ key: "chiffres2", fam: "enigme", uses: ["log"], outil: "le logarithme décimal : un entier N a ⌊log N⌋ + 1 chiffres, et log 2ⁿ = n × log 2 ≈ n × 0,30103.",
    make() {
      const [n, ctx] = pk([[64, "le nombre de clés possibles d'un code secret de 64 bits"], [128, "le nombre d'adresses IPv6 possibles sur Internet"], [256, "le nombre de clés d'un chiffrement AES-256"], [100, "le nombre de façons de répondre à un QCM de 100 questions vrai-faux"]]), L = n * Math.log10(2), dg = Math.floor(L) + 1;
      return { titre: "Combien de chiffres ?", q: M("2^{" + n + "}") + " : c'est " + ctx + ". Aucune calculatrice ordinaire ne l'affiche en entier.",
        bet: { q: "Écrit en entier, ce nombre a environ…", choices: [Math.round(n / 10) + " chiffres", Math.round(n / 3) + " chiffres", Math.round(n / 2) + " chiffres"], good: 1 },
        calc: { label: "Combien de chiffres a exactement " + M("2^{" + n + "}") + " ?", value: dg },
        reveal: M("\\log 2^{" + n + "} = " + n + " \\cdot \\log 2 \\approx " + n + " \\cdot 0{,}30103 \\approx " + N(L, 2)) + ". Donc " + M("10^{" + Math.floor(L) + "} \\leq 2^{" + n + "} < 10^{" + (Math.floor(L) + 1) + "}") + " : " + dg + " chiffres. Chaque doublement ajoute environ 0,3 chiffre : 10 doublements ajoutent 3 chiffres (" + M("2^{10} = 1\\text{'}024") + ")." };
    } });
  add({ key: "gps", fam: "quotidien", uses: ["cercle"], outil: "les équations de cercles : soustraire les équations de deux cercles fait disparaître x² et y², et il reste une équation du premier degré.",
    make() {
      let P, d, r2; for (let t = 0; t < 200; t++) { P = pk([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [9, 12], [12, 9], [8, 15], [15, 8]]); d = R.int(5, 30); const q = (d - P[0]) ** 2 + P[1] ** 2, s = Math.round(Math.sqrt(q)); if (s * s === q && d !== P[0]) { r2 = s; break; } }
      if (!r2) { P = [6, 8]; d = 12; r2 = 10; }
      const r1 = Math.hypot(...P);
      return { titre: "Se situer comme un GPS", q: "Deux antennes sont placées en A(0 ; 0) et B(" + d + " ; 0) (en km). Ton téléphone mesure qu'il est à " + M(r1 + "\\ \\text{km}") + " de A et à " + M(r2 + "\\ \\text{km}") + " de B. Tu es au nord de la route AB (y > 0).",
        bet: { q: "Avec deux distances seulement, sans « au nord », combien de positions seraient possibles ?", choices: ["une seule", "deux", "une infinité"], good: 1 },
        calc: { label: "Abscisse " + M("x") + " de ta position (en km)", value: P[0] },
        reveal: "Cercles : " + M("x^2 + y^2 = " + r1 * r1) + " et " + M("(x - " + d + ")^2 + y^2 = " + r2 * r2) + ". En soustrayant : " + M(2 * d + "x - " + d * d + " = " + (r1 * r1 - r2 * r2)) + ", donc " + M("x = " + P[0]) + ", puis " + M("y^2 = " + (r1 * r1 - P[0] * P[0])) + " et " + M("y = " + P[1]) + ". Deux cercles se coupent en deux points : il faut une troisième information. Le GPS fait de même avec des sphères autour des satellites (et un satellite de plus pour corriger l'horloge du récepteur)." };
    } });
  add({ key: "cafeine", fam: "quotidien", uses: ["expo"], outil: "la décroissance exponentielle : avec une demi-vie de 5 h, la quantité restante vaut m₀ × (1/2)^(t/5).",
    make() {
      const [D, what] = pk([[80, "un expresso"], [80, "une canette de boisson énergisante (25 cL)"], [160, "deux expressos"], [90, "une grande tasse de café filtre"]]), H = pk([15, 16, 17]), t = 22 - H, m = D * 0.5 ** (t / 5);
      return { titre: "Le café de l'après-midi", q: "À " + H + " h, un adulte boit " + what + ", soit environ " + M(D + "\\ \\text{mg}") + " de caféine. Le corps en élimine la moitié en 5 heures environ (la demi-vie varie de 3 à 7 heures selon les personnes). Il se couche à 22 h.",
        bet: { q: "Au coucher, il lui reste…", choices: ["presque rien (moins de 10 %)", "entre un tiers et la moitié", "presque tout"], good: 1 },
        calc: { label: "Quantité de caféine restante à 22 h (en mg, à l'unité)", value: Math.round(m), round: 1 },
        reveal: M("t = " + t) + " h : " + M(D + " \\cdot \\left(\\frac{1}{2}\\right)^{" + t + "/5} \\approx " + D + " \\cdot " + N(0.5 ** (t / 5), 3) + " \\approx " + Math.round(m)) + " mg, soit " + pc(100 * 0.5 ** (t / 5), 0) + " de la dose. Il faut environ 5 demi-vies (25 h) pour en éliminer 97 % : le café de 16 h est encore là à minuit." };
    } });
  // ===================== 06.12 (session principale) : lot de Trésors cachés vers l'objectif de 365 =====================
  // Faits sobres et vérifiables : vitesse du son ≈ 340 m/s ; Swiss Loto 6/42 + 1/6 = 31'474'716 grilles, Loto français 5/49 + 1/10
  // = 19'068'840 (calculés : C(42,6)·6, C(49,5)·10) ; rayon de l'orbite terrestre ≈ 150 millions de km ; bassin olympique 50 m × 25 m,
  // au moins 2 m de profondeur (World Aquatics) ; billet ≈ 0,1 mm ; Thalès et la pyramide = légende (Plutarque, Diogène Laërce).
  const sig2 = (v) => { const p = 10 ** (Math.floor(Math.log10(v)) - 1); return Math.round(v / p) * p; };
  add({ key: "orage", fam: "quotidien", uses: ["vitesse"], outil: "la vitesse : distance = vitesse × durée, avec une conversion (m → km).",
    make() {
      const t = pk([4, 5, 6, 7, 8, 9, 10, 12, 15]), d = r6(0.34 * t);
      return { titre: "Compter après l'éclair", q: "Pendant un orage, tu vois un éclair, puis tu comptes " + t + " secondes avant d'entendre le tonnerre. La lumière arrive presque instantanément ; le son parcourt environ " + M("340\\ \\text{m/s}") + " dans l'air.",
        bet: { q: "À quelle distance la foudre est-elle tombée, environ ?", choices: [T(t) + " km", "environ " + T(Math.round(t / 3)) + " km", T(3 * t) + " km"], good: 1 },
        calc: { label: "Distance de la foudre (en km, au centième)", value: d, round: 0.01 },
        reveal: "Distance = vitesse × durée : " + M("340 \\cdot " + t + " = " + N(340 * t)) + " m, soit " + T(d) + " km. À retenir : <b>3 secondes ≈ 1 km</b>. Si l'écart diminue d'un éclair à l'autre, l'orage se rapproche." };
    } });
  const loto = (key, sys, jeu, total, calcul) => add({ key, fam: "paradoxe", sys, uses: ["decdiv"], outil: "la division et les ordres de grandeur : une chance sur " + N(total).replace(/\\text\{'\}/g, "'") + ", c'est une grille gagnante parmi " + N(total).replace(/\\text\{'\}/g, "'") + " grilles possibles.",
    make() {
      const k = pk([1, 2, 3, 5]), y = Math.round(total / (52 * k)), p60 = (100 * 60 * 52 * k) / total;
      return { titre: "Le gros lot", q: jeu + " Il y a " + T(total) + " grilles possibles, et une seule gagne le gros lot. Une personne joue " + (k === 1 ? "une grille" : k + " grilles") + " par semaine, toute l'année.",
        bet: { q: "En jouant toute sa vie, a-t-elle de bonnes chances de gagner le gros lot ?", choices: ["Oui, si elle joue assez longtemps", "Environ une chance sur deux", "Presque aucune"], good: 2 },
        calc: { label: "Combien d'années lui faudrait-il pour jouer autant de grilles qu'il y a de possibilités ? (à l'unité)", value: y, round: 1 },
        reveal: "Grilles par an : " + M("52 \\cdot " + k + " = " + 52 * k) + ". Années : " + M(N(total) + " \\div " + 52 * k + " \\approx " + N(y)) + ". Même en jouant 60 ans, sa probabilité de gagner reste d'environ " + pc(p60, 2) + ". " + calcul };
    } });
  loto("lotoch", "CH", "Au Swiss Loto, on coche 6 numéros sur 42 et un numéro chance sur 6.", 31474716, "On compte : " + M("5\\text{'}245\\text{'}786") + " façons de choisir 6 numéros parmi 42, fois 6 numéros chance.");
  loto("lotofr", "FR", "Au Loto, on coche 5 numéros sur 49 et un numéro chance sur 10.", 19068840, "On compte : " + M("1\\text{'}906\\text{'}884") + " façons de choisir 5 numéros parmi 49, fois 10 numéros chance.");
  add({ key: "galette", fam: "enigme", uses: [], outil: "la recherche d'une régularité : la k-ième coupe ajoute k morceaux, et 1 + 2 + … + n = n(n + 1)/2.",
    make() {
      const n = R.int(4, 9), v = (n * (n + 1)) / 2 + 1;
      return { titre: "Couper la galette", q: "Tu coupes une grande galette ronde avec des coupes bien droites, d'un bord à l'autre, sans déplacer les morceaux. Avec 1 coupe : 2 morceaux. Avec 2 coupes : 4 morceaux. Avec 3 coupes : au mieux 7 morceaux.",
        bet: { q: "Quand on ajoute une coupe, le nombre de morceaux gagnés…", choices: ["reste toujours 2", "augmente à chaque coupe", "diminue à chaque coupe"], good: 1 },
        calc: { label: "Avec " + n + " coupes, combien de morceaux au plus ?", value: v },
        reveal: "La 2e coupe ajoute 2 morceaux, la 3e en ajoute 3 : la k-ième coupe peut croiser les k − 1 coupes précédentes, elle traverse alors k morceaux et coupe chacun en deux. Total : " + M("1 + (1 + 2 + \\ldots + " + n + ") = 1 + \\frac{" + n + " \\cdot " + (n + 1) + "}{2} = " + v) + " morceaux (à condition que trois coupes ne passent jamais par un même point)." };
    } });
  add({ key: "ombre", fam: "quotidien", uses: ["thales"], outil: "les triangles semblables (Thalès) : les rayons du soleil sont parallèles, donc hauteur et ombre sont proportionnelles.",
    make() {
      const H = pk([1.5, 1.6, 1.7, 1.8]), s1 = pk([0.8, 1.2, 2, 2.4, 3]), k = pk([4, 5, 6, 8, 12]), s2 = r6(s1 * k), h = r6(H * k);
      return { titre: "L'ombre de l'arbre", q: "Au soleil, tu mesures " + M(N(H) + "\\ \\text{m}") + " et ton ombre mesure " + M(N(s1) + "\\ \\text{m}") + ". Au même moment, l'ombre d'un arbre mesure " + M(N(s2) + "\\ \\text{m}") + ".",
        bet: { q: "Peut-on trouver la hauteur de l'arbre sans y grimper ?", choices: ["Non, il faut le mesurer", "Oui, avec une proportion", "Seulement à midi pile"], good: 1 },
        calc: { label: "Hauteur de l'arbre (en m, au dixième)", value: h, round: 0.1 },
        reveal: "Les rayons du soleil sont parallèles : toi et ton ombre, l'arbre et son ombre forment deux triangles semblables. L'ombre de l'arbre est " + M(N(s2) + " \\div " + N(s1) + " = " + k) + " fois plus longue, donc l'arbre est " + k + " fois plus haut : " + M(N(H) + " \\cdot " + k + " = " + N(h)) + " m. Selon une légende rapportée par des auteurs grecs, Thalès aurait mesuré ainsi la hauteur d'une pyramide d'Égypte." };
    } });
  add({ key: "sommeil", fam: "fermi", uses: ["decmul"], outil: "les fractions et la multiplication : dormir 8 h sur 24, c'est un tiers du temps.",
    make() {
      const h = pk([7, 8, 9]), A = pk([75, 80, 85]), y = r6((A * h) / 24);
      return { titre: "Une vie à dormir", q: "Une personne dort en moyenne " + h + " heures par nuit et vit " + A + " ans.",
        bet: { q: "Combien d'années de sa vie passe-t-elle à dormir ?", choices: ["environ 5 ans", "environ 15 ans", "plus de 20 ans"], good: 2 },
        calc: { label: "Années passées à dormir (au dixième)", value: y, round: 0.1 },
        reveal: "Part de la journée passée à dormir : " + M("\\frac{" + h + "}{24}") + ". Sur " + A + " ans : " + M(A + " \\cdot \\frac{" + h + "}{24} \\approx " + N(y, 1)) + " ans, entre un quart et un tiers de la vie. Ce n'est pas du temps perdu : pendant le sommeil, le cerveau consolide ce qu'on a appris dans la journée." };
    } });
  add({ key: "orbite", fam: "fermi", uses: ["disque"], outil: "le périmètre du cercle (2πr) et la vitesse (distance ÷ durée).",
    make() {
      const C = 2 * Math.PI * 150e6, hrs = 365.25 * 24, parS = R.rand() < 0.5;
      const v = parS ? Math.round((C / (hrs * 3600)) * 10) / 10 : Math.round(C / hrs / 100) * 100;
      return { titre: "Assis, mais très rapide", q: "La Terre tourne autour du Soleil sur une orbite presque circulaire d'un rayon d'environ 150 millions de km. Elle en fait le tour en une année, soit 365 jours et un quart.",
        bet: { q: "Assis sur ta chaise, tu files avec la Terre autour du Soleil à environ…", choices: ["100 km/h", "10'000 km/h", "100'000 km/h"], good: 2 },
        calc: parS ? { label: "Vitesse de la Terre autour du Soleil (en km par seconde, au dixième)", value: v, round: 0.1 } : { label: "Vitesse de la Terre autour du Soleil (en km/h, à la centaine)", value: v, round: 100 },
        reveal: "Longueur de l'orbite : " + M("2\\pi \\cdot 150 \\approx 942") + " millions de km. Durée : " + M("365{,}25 \\cdot 24 = 8\\text{'}766") + " h. Vitesse : " + M("942\\text{'}000\\text{'}000 \\div 8\\text{'}766 \\approx 107\\text{'}500") + " km/h, soit environ 30 km chaque seconde. On ne sent rien : notre corps ne ressent que les changements de vitesse, et celle-ci varie très peu." };
    } });
  add({ key: "pilebillets", fam: "fermi", uses: ["decmul"], outil: "la division et les conversions de longueurs (mm → m), et les ordres de grandeur.",
    make() {
      let A, b, h; do { A = pk([1e6, 1e7, 1e9]); b = pk([20, 50, 100, 200]); h = r6((A / b) * 0.0001); } while (h === 1);
      const nom = A === 1e6 ? "un million" : A === 1e7 ? "dix millions" : "un milliard";
      return { titre: "La pile de billets", q: "Un billet de banque a une épaisseur d'environ " + M("0{,}1\\ \\text{mm}") + ". On empile " + nom + " de CHF en billets de " + chf(b) + ".",
        bet: { q: "La pile est haute…", choices: ["de moins de 3 m", "de 3 m à 300 m", "de plus de 300 m"], good: h < 3 ? 0 : h < 300 ? 1 : 2 },
        calc: { label: "Hauteur de la pile (en m, au dixième)", value: h, round: 0.1 },
        reveal: "Nombre de billets : " + M(N(A) + " \\div " + b + " = " + N(A / b)) + ". Hauteur : " + M(N(A / b) + " \\cdot 0{,}1 = " + N(r6((A / b) * 0.1))) + " mm, soit " + T(h) + " m. Un million et un milliard se ressemblent à l'oreille, mais un milliard, c'est mille fois plus : mille piles d'un million." };
    } });
  add({ key: "echglisse", fam: "paradoxe", uses: ["pyth"], outil: "le théorème de Pythagore : la hauteur atteinte vaut √(L² − d²), et elle ne varie pas au même rythme que la distance au mur.",
    make() {
      let L, a, d, h0, h1, drop;
      for (let t = 0; t < 200; t++) { L = pk([5, 6, 8, 10, 13]); a = r6(pk([0.3, 0.4, 0.5, 0.6, 0.7]) * L); d = pk([0.5, 1, 1.5]); if (a + d >= 0.95 * L) continue;
        h0 = Math.sqrt(L * L - a * a); h1 = Math.sqrt(L * L - (a + d) ** 2); drop = Math.round((h0 - h1) * 100) / 100; if (Math.abs(drop - d) >= 0.05 && drop !== 1) break; }
      return { titre: "L'échelle qui glisse", q: "Une échelle de " + M(N(L) + "\\ \\text{m}") + " est appuyée contre un mur vertical, son pied à " + M(N(a) + "\\ \\text{m}") + " du mur. On tire le pied de " + M(N(d) + "\\ \\text{m}") + " en l'éloignant du mur : le haut glisse le long du mur.",
        bet: { q: "Le haut de l'échelle descend…", choices: ["de " + T(d) + " m, autant que le pied", "de moins de " + T(d) + " m", "de plus de " + T(d) + " m"], good: drop < d ? 1 : 2 },
        calc: { label: "De combien le haut descend-il ? (en m, au centième)", value: drop, round: 0.01 },
        reveal: "Avant : " + M("\\sqrt{" + N(L) + "^2 - " + N(a) + "^2} \\approx " + N(h0, 3)) + " m. Après : " + M("\\sqrt{" + N(L) + "^2 - " + N(r6(a + d)) + "^2} \\approx " + N(h1, 3)) + " m. Le haut descend d'environ " + T(drop) + " m. Quand le pied est près du mur, le haut bouge à peine ; quand il est loin, le haut dégringole. L'échelle garde sa longueur, mais les deux côtés de l'angle droit ne changent pas au même rythme." };
    } });
  add({ key: "croisement", fam: "enigme", uses: ["vitesse"], outil: "les vitesses relatives : en sens inverse, les vitesses s'additionnent ; on convertit les km/h en m/s (÷ 3,6).",
    make() {
      let L, v1, v2, t;
      for (let k = 0; k < 200; k++) { L = pk([150, 200, 300, 400]); v1 = pk([80, 100, 120, 160, 200]); v2 = pk([60, 80, 100, 120]); t = Math.round(((2 * L) / ((v1 + v2) / 3.6)) * 10) / 10; if (Math.min(Math.abs(t - 5), Math.abs(t - 15)) >= 1) break; }
      return { titre: "Deux trains se croisent", q: "Deux trains de " + M(L + "\\ \\text{m}") + " de long se croisent sur deux voies parallèles : l'un roule à " + M(v1 + "\\ \\text{km/h}") + ", l'autre à " + M(v2 + "\\ \\text{km/h}") + " en sens inverse.",
        bet: { q: "Entre le moment où les avants se rencontrent et celui où les arrières se quittent, il s'écoule…", choices: ["moins de 5 s", "entre 5 et 15 s", "plus de 15 s"], good: t < 5 ? 0 : t < 15 ? 1 : 2 },
        calc: { label: "Durée du croisement (en s, au dixième)", value: t, round: 0.1 },
        reveal: "En sens inverse, les vitesses s'additionnent : " + M(v1 + " + " + v2 + " = " + (v1 + v2)) + " km/h, soit " + M(N(v1 + v2) + " \\div 3{,}6 \\approx " + N((v1 + v2) / 3.6, 2)) + " m/s. Pour se quitter, les deux trains doivent « glisser » l'un contre l'autre de toute leur longueur : " + M("2 \\cdot " + L + " = " + 2 * L) + " m. Durée : " + M(2 * L + " \\div " + N((v1 + v2) / 3.6, 2) + " \\approx " + N(t)) + " s." };
    } });
  add({ key: "rouevelo", fam: "fermi", uses: ["disque"], outil: "le périmètre du cercle : à chaque tour, la roue avance de π × d.",
    make() {
      const D = pk([5, 10, 20, 42.195]), d = pk([0.66, 0.7, 0.73]), n = (D * 1000) / (Math.PI * d), v = Math.round(n / 10) * 10;
      return { titre: "La roue du vélo", q: "La roue d'un vélo de route mesure environ " + M(N(d) + "\\ \\text{m}") + " de diamètre, pneu compris. Tu parcours " + (D === 42.195 ? "la distance d'un marathon, " + M("42{,}195\\ \\text{km}") : M(D + "\\ \\text{km}")) + ".",
        bet: { q: "Combien de tours fait la roue avant ?", choices: ["environ " + T(sig2(n / 10)), "environ " + T(sig2(n)), "environ " + T(sig2(n * 10))], good: 1 },
        calc: { label: "Nombre de tours (à la dizaine près)", value: v, round: 10 },
        reveal: "Un tour fait avancer le vélo du périmètre de la roue : " + M("\\pi \\cdot " + N(d) + " \\approx " + N(Math.PI * d, 3)) + " m. Nombre de tours : " + M(N(D * 1000) + " \\div " + N(Math.PI * d, 3) + " \\approx " + N(Math.round(n))) + "." };
    } });
  add({ key: "piscine", fam: "fermi", uses: ["vol"], outil: "le volume d'un pavé (L × l × h), la conversion 1 m³ = 1'000 L et la division.",
    make() {
      const q = pk([15, 20, 25, 30]), V = 50 * 25 * 2, j = Math.round(((V * 1000) / q / 60 / 24) * 10) / 10;
      return { titre: "Remplir la piscine au tuyau", q: "Un bassin olympique mesure 50 m sur 25 m, avec au moins 2 m de profondeur : on compte 2 m. Tu le remplis avec un tuyau d'arrosage qui débite " + M(q + "\\ \\text{L}") + " par minute, jour et nuit.",
        bet: { q: "Combien de temps faut-il ?", choices: ["environ un jour", "environ une semaine", "plusieurs semaines, voire des mois"], good: 2 },
        calc: { label: "Durée du remplissage (en jours, au dixième)", value: j, round: 0.1 },
        reveal: "Volume : " + M("50 \\cdot 25 \\cdot 2 = " + N(V)) + " m³, soit " + M(N(V * 1000)) + " L. Minutes : " + M(N(V * 1000) + " \\div " + q + " \\approx " + N(Math.round((V * 1000) / q))) + ". Jours : on divise par 60 puis par 24, environ " + T(j) + " jours. Les piscines se remplissent avec de grosses conduites, bien plus rapides qu'un tuyau." };
    } });
  // ===================== 06.12 (session principale, lot 2) =====================
  // Faits : marathon 42,195 km ; format A (ISO 216 : rapport √2, A0 = 1 m²) ; règle d'auto-école « distance de freinage ≈ (v/10)² m »
  // sur route sèche (ordre de grandeur) ; °F = 1,8 · °C + 32.
  add({ key: "marathon", fam: "quotidien", uses: ["vitesse"], outil: "la vitesse et les conversions de durées : allure = durée ÷ distance, en minutes et secondes par km.",
    make() {
      const H = pk([3, 3.5, 4, 4.5, 5]), s = Math.round((H * 3600) / 42.195), m = Math.floor(s / 60), r = s % 60;
      const ht = H % 1 ? Math.floor(H) + " h 30" : H + " h";
      return { titre: "Courir un marathon", q: "Un marathon mesure " + M("42{,}195\\ \\text{km}") + ". Une coureuse veut le finir en " + ht + ", à vitesse constante.",
        bet: { q: "Elle doit courir chaque kilomètre en environ…", choices: [Math.max(2, m - 2) + " min", m + " min " + r + " s", m + 2 + " min"], good: 1 },
        calc: { label: "Durée d'un kilomètre, en secondes (à l'unité)", value: s, round: 1 },
        reveal: ht + " = " + M(N(H * 3600)) + " s. " + M(N(H * 3600) + " \\div 42{,}195 \\approx " + s) + " s par km, soit " + m + " min " + r + " s. Les coureurs appellent cela l'« allure ». Le record du monde masculin se court à moins de 3 min par km." };
    } });
  add({ key: "papiera4", fam: "enigme", uses: ["rac"], outil: "les racines carrées et les rapports : dans le format A, longueur ÷ largeur = √2, et chaque format est la moitié du précédent.",
    make() {
      const [a, b] = pk([[0, 4], [1, 4], [2, 5], [0, 6], [3, 6], [1, 5]]), v = 2 ** (b - a);
      return { titre: "Le secret de la feuille A4", q: "Une feuille A" + a + " pliée en deux donne deux feuilles A" + (a + 1) + ", de même forme : le rapport longueur ÷ largeur ne change pas. La feuille A0 a une aire de 1 m².",
        bet: { q: "Quel rapport longueur ÷ largeur permet ce miracle ?", choices: ["2", "√2 ≈ 1,414", "1,5"], good: 1 },
        calc: { label: "Combien de feuilles A" + b + " obtient-on en découpant une feuille A" + a + " ?", value: v },
        reveal: "Chaque pliage coupe l'aire en deux : de A" + a + " à A" + b + ", il y a " + (b - a) + " pliages, soit " + M("2^{" + (b - a) + "} = " + v) + " feuilles. Pour garder la même forme, il faut " + M("\\frac{L}{l} = \\frac{l}{L/2}") + ", donc " + M("L^2 = 2l^2") + " et " + M("\\frac{L}{l} = \\sqrt{2}") + ". C'est la norme ISO 216 : une feuille A4 mesure 21 cm sur 29,7 cm, et " + M("29{,}7 \\div 21 \\approx 1{,}414") + "." };
    } });
  add({ key: "baignoire", fam: "fermi", uses: ["decdiv"], outil: "la division et les conversions de volumes (1 L = 100 cL).",
    make() {
      const B = pk([120, 150, 180]), g = pk([20, 25, 33]), v = Math.round((B * 100) / g);
      return { titre: "La baignoire au verre", q: "Une baignoire pleine contient environ " + M(B + "\\ \\text{L}") + " d'eau. Tu la remplis avec un verre de " + M(g + "\\ \\text{cL}") + ".",
        bet: { q: "Combien de verres faut-il ?", choices: ["environ 60", "environ 600", "environ 6'000"], good: 1 },
        calc: { label: "Nombre de verres (à l'unité)", value: v, round: 1 },
        reveal: M(B + "\\ \\text{L} = " + N(B * 100) + "\\ \\text{cL}") + ", et " + M(N(B * 100) + " \\div " + g + " \\approx " + N(v)) + " verres. Un bain consomme autant d'eau que ce que boit une personne en deux à trois mois." };
    } });
  add({ key: "rampe", fam: "quotidien", uses: ["pct"], outil: "la pente en % : dénivelé = pente × longueur horizontale, donc longueur = dénivelé ÷ pente.",
    make() {
      const h = pk([12, 15, 18, 24, 30]), p = pk([6, 8]), L = Math.round(h / (p / 100)) / 100;
      return { titre: "Une rampe pour une marche", q: "Pour qu'une personne en fauteuil roulant puisse monter une marche de " + M(h + "\\ \\text{cm}") + ", on construit une rampe dont la pente ne dépasse pas " + pc(p) + ".",
        bet: { q: "Quelle longueur horizontale faut-il au moins ?", choices: ["moins de 1 m", "de 1 m à 2 m", "plus de 2 m"], good: L > 2 ? 2 : 1 },
        calc: { label: "Longueur horizontale minimale (en m, au centième)", value: L, round: 0.01 },
        reveal: "Une pente de " + p + " % : on monte de " + p + " cm pour 100 cm à l'horizontale. " + M(h + " \\div " + N(p / 100) + " = " + N(h / (p / 100))) + " cm, soit environ " + T(L) + " m. Une seule marche demande déjà une longue rampe : c'est pourquoi les entrées sans marche comptent tant." };
    } });
  add({ key: "monnaie", fam: "enigme", uses: [], outil: "la recherche systématique : avec deux valeurs a et b sans diviseur commun, le plus grand montant impossible vaut a × b − a − b.",
    make() {
      const [a, b] = pk([[3, 5], [3, 7], [4, 5], [4, 7], [5, 7], [5, 8], [3, 8]]), F = a * b - a - b;
      return { titre: "Le distributeur sans monnaie", q: "Un vieux distributeur n'accepte que des jetons de " + a + " et de " + b + " points, et ne rend jamais la monnaie : il faut payer le prix exact.",
        bet: { q: "À partir d'un certain prix, peut-on toujours payer exactement ?", choices: ["Non, il y aura toujours des trous", "Oui, à partir d'un certain prix, tout est possible", "Seulement les multiples de " + a], good: 1 },
        calc: { label: "Quel est le plus grand prix (en points) impossible à payer exactement ?", value: F },
        reveal: "En essayant : " + F + " est impossible, mais " + (F + 1) + ", " + (F + 2) + ", …, " + (F + a) + " sont tous possibles, et en ajoutant des jetons de " + a + ", on atteint ensuite tous les prix. La formule " + M("a \\cdot b - a - b = " + a + " \\cdot " + b + " - " + a + " - " + b + " = " + F) + " a été trouvée au XIX<sup>e</sup> siècle par l'Anglais James Joseph Sylvester." };
    } });
  add({ key: "freinage", fam: "paradoxe", uses: ["puiss"], outil: "les carrés : la distance de freinage est proportionnelle au carré de la vitesse ; deux fois plus vite, quatre fois plus loin.",
    make() {
      const v = pk([60, 70, 80, 90, 110, 120]), d = (v / 10) ** 2;
      return { titre: "Freiner deux fois plus vite ?", q: "Les auto-écoles donnent une règle simple : sur route sèche, la distance de freinage (en m) vaut environ le carré de la vitesse (en km/h) divisée par 10.",
        bet: { q: "En roulant à 100 km/h au lieu de 50 km/h, la distance de freinage est…", choices: ["deux fois plus longue", "trois fois plus longue", "quatre fois plus longue"], good: 2 },
        calc: { label: "Distance de freinage à " + v + " km/h (en m)", value: d },
        reveal: M("\\left(\\frac{" + v + "}{10}\\right)^2 = " + v / 10 + "^2 = " + d) + " m. À 50 km/h : " + M("5^2 = 25") + " m ; à 100 km/h : " + M("10^2 = 100") + " m, quatre fois plus. Et il faut encore ajouter la distance parcourue pendant le temps de réaction, avant même de toucher la pédale." };
    } });
  add({ key: "chocolat", fam: "arnaque", uses: ["pct"], outil: "les pourcentages et le prix au kilo : même prix pour moins de produit, c'est une hausse cachée, calculée sur la nouvelle masse.",
    make() {
      const [m0, m1] = pk([[100, 90], [200, 180], [250, 200], [150, 125], [500, 450], [400, 360]]), red = r6(100 - (100 * m1) / m0), hausse = r6((100 * m0) / m1 - 100);
      return { titre: "La tablette qui rétrécit", q: "Une tablette de chocolat passe de " + M(m0 + "\\ \\text{g}") + " à " + M(m1 + "\\ \\text{g}") + ", au même prix. L'emballage, lui, n'a presque pas changé.",
        bet: { q: "La masse baisse de " + pc(red, 1) + ". Le prix au kilo augmente…", choices: ["de " + pc(red, 1) + " aussi", "de plus de " + pc(red, 1), "de moins de " + pc(red, 1)], good: 1 },
        calc: { label: "Hausse du prix au kilo (en %, au dixième)", value: Math.round(hausse * 10) / 10, round: 0.1 },
        reveal: "Pour un prix P, le prix au gramme passe de " + M("\\frac{P}{" + m0 + "}") + " à " + M("\\frac{P}{" + m1 + "}") + " : il est multiplié par " + M("\\frac{" + m0 + "}{" + m1 + "} \\approx " + N(m0 / m1, 3)) + ", soit une hausse d'environ " + pc(hausse, 1) + ". On appelle cela la « réduflation » : la hausse se calcule sur la nouvelle masse, plus petite, donc elle dépasse la baisse." };
    } });
  add({ key: "fahrenheit", fam: "quotidien", uses: ["eq1"], outil: "les fonctions du premier degré : °F = 1,8 × °C + 32 ; une équation donne la température égale dans les deux échelles.",
    make() {
      const C = pk([20, 25, 30, 37, -10, 15]), F = r6(1.8 * C + 32);
      return { titre: "Celsius ou Fahrenheit ?", q: "Aux États-Unis, la météo annonce les températures en degrés Fahrenheit : " + M("°F = 1{,}8 \\cdot °C + 32") + ". Ici, il fait " + M(C + "\\ °C") + ".",
        bet: { q: "Existe-t-il une température qui s'écrit avec le même nombre dans les deux échelles ?", choices: ["Non, jamais", "Oui, une seule", "Oui, toutes les températures négatives"], good: 1 },
        calc: { label: "Combien de degrés Fahrenheit font " + C + " °C ?", value: F },
        reveal: M("1{,}8 \\cdot " + (C < 0 ? "(" + C + ")" : C) + " + 32 = " + N(F)) + " °F. Et le même nombre dans les deux échelles : " + M("x = 1{,}8x + 32") + " donne " + M("-0{,}8x = 32") + ", donc " + M("x = -40") + " : −40 °C = −40 °F." };
    } });
  // ===================== 06.12 (session principale, lot 3) =====================
  // Faits : eau de la Terre ≈ 96,5 % d'océans, ≈ 2,5 % d'eau douce (USGS) ; fourmis ≈ 2 · 10¹⁶ (Schultheiss et al., PNAS, 2022) ;
  // EAN-13 : poids 1 et 3 alternés, chiffre de contrôle = complément à la dizaine (GS1) ; « 10 000 pas » : podomètre japonais manpo-kei (1965).
  add({ key: "eaudouce", fam: "fermi", uses: ["pct"], outil: "les pourcentages et les conversions (1 L = 1'000 mL) : 2,5 % d'un volume, puis une comparaison avec des objets connus.",
    make() {
      const B = pk([1, 1.5, 2]), v = r6(B * 1000 * 0.025);
      return { titre: "Toute l'eau de la Terre dans une bouteille", q: "Imagine que toute l'eau de la Terre (océans, glaces, lacs, rivières, nappes souterraines) tienne dans une bouteille de " + M(N(B) + "\\ \\text{L}") + ". Environ " + pc(2.5, 1) + " de l'eau de la Terre est de l'eau douce ; le reste est salé.",
        bet: { q: "Dans la bouteille, l'eau douce occuperait environ…", choices: ["un demi-litre", "deux ou trois cuillères à soupe", "une seule goutte"], good: 1 },
        calc: { label: "Volume d'eau douce dans la bouteille (en mL)", value: v, round: 0.1 },
        reveal: M(N(B * 1000) + "\\ \\text{mL} \\cdot 0{,}025 = " + N(v)) + " mL, soit deux ou trois cuillères à soupe (15 mL chacune). Et l'essentiel de cette eau douce est gelé dans les glaciers ou caché sous terre : l'eau des lacs et des rivières n'en est qu'une toute petite partie." };
    } });
  add({ key: "fourmis", fam: "fermi", uses: ["sci"], outil: "la notation scientifique : diviser des puissances de 10, c'est soustraire les exposants.",
    make() {
      const H = pk([8, 8.2]), v = Math.round((2e16 / (H * 1e9)) / 1e5) / 10;
      return { titre: "Combien de fourmis pour toi ?", q: "En 2022, des chercheurs ont estimé le nombre de fourmis sur Terre à environ " + M("2 \\cdot 10^{16}") + ". Il y a environ " + M(N(H) + " \\cdot 10^{9}") + " êtres humains.",
        bet: { q: "Combien de fourmis par être humain, environ ?", choices: ["environ 2'500", "environ 2,5 millions", "environ 2,5 milliards"], good: 1 },
        calc: { label: "Fourmis par être humain, en millions (au dixième)", value: v, round: 0.1 },
        reveal: M("\\frac{2 \\cdot 10^{16}}{" + N(H) + " \\cdot 10^{9}} = \\frac{2}{" + N(H) + "} \\cdot 10^{7} \\approx " + N(v) + " \\cdot 10^{6}") + " : environ " + T(v) + " millions de fourmis pour chacun de nous. Leur masse totale dépasserait celle de tous les oiseaux et mammifères sauvages réunis." };
    } });
  add({ key: "rebond", fam: "paradoxe", uses: ["suitegeom"], outil: "les suites géométriques : la somme 1 + r + r² + … vaut 1/(1 − r) quand 0 < r < 1 ; une infinité de rebonds, une distance finie.",
    make() {
      const h = pk([1, 2, 3, 5]), [r, num, den] = pk([[0.5, 1, 2], [0.6, 3, 5], [0.75, 3, 4]]), D = r6((h * (1 + r)) / (1 - r));
      return { titre: "La balle qui rebondit sans fin", q: "On lâche une balle d'une hauteur de " + M(h + "\\ \\text{m}") + ". À chaque rebond, elle remonte aux " + M("\\frac{" + num + "}{" + den + "}") + " de la hauteur précédente. En théorie, elle rebondit une infinité de fois.",
        bet: { q: "La distance totale parcourue (montées et descentes) est…", choices: ["infinie, puisqu'il y a une infinité de rebonds", "finie", "impossible à savoir"], good: 1 },
        calc: { label: "Distance totale parcourue (en m)", value: D },
        reveal: "Descente : " + M(h) + " m. Puis chaque rebond fait une montée et une descente : " + M("2 \\cdot (" + N(h * r) + " + " + N(h * r * r) + " + \\ldots) = 2 \\cdot \\frac{" + N(h * r) + "}{1 - " + N(r) + "} = " + N(r6((2 * h * r) / (1 - r)))) + " m. Total : " + T(D) + " m. Une somme d'une infinité de nombres de plus en plus petits peut avoir une valeur finie : c'est ce qui répond au paradoxe d'Achille et de la tortue." };
    } });
  add({ key: "codebarre", fam: "quotidien", uses: ["arith"], outil: "le calcul modulo 10 : une somme pondérée (poids 1 et 3) et le complément à la dizaine supérieure.",
    make() {
      let d, s, c; do { d = [...Array(12)].map(() => R.int(0, 9)); s = d.reduce((a, x, i) => a + x * (i % 2 ? 3 : 1), 0); c = (10 - (s % 10)) % 10; } while (c < 2);
      return { titre: "Le dernier chiffre du code-barres", q: "Un code-barres de 13 chiffres commence par " + M(d.join("\\,")) + ". Le 13e chiffre est un chiffre de contrôle : on additionne les 12 premiers chiffres en multipliant ceux des rangs pairs (2e, 4e…) par 3, et le chiffre de contrôle complète cette somme jusqu'à la dizaine supérieure.",
        bet: { q: "À quoi sert ce dernier chiffre ?", choices: ["à identifier le magasin", "à détecter une erreur de lecture", "à indiquer le prix"], good: 1 },
        calc: { label: "Quel est le chiffre de contrôle ?", value: c },
        reveal: "Somme pondérée : " + M(d.map((x, i) => (i % 2 ? "3 \\cdot " + x : x)).join(" + ") + " = " + s) + ". La dizaine supérieure est " + (s + c) + ", donc le chiffre de contrôle est " + M(c) + ". Si la caisse lit mal un chiffre, la somme ne tombe plus juste : le lecteur bipe une erreur au lieu d'afficher un mauvais article." };
    } });
  add({ key: "aiguilles", fam: "enigme", uses: ["angles"], outil: "les angles : la grande aiguille tourne de 6° par minute, la petite de 0,5° par minute (30° par heure).",
    make() {
      let h, m, a; do { h = R.int(1, 11); m = pk([10, 15, 20, 30, 40, 45, 50]); a = Math.abs(30 * h - 5.5 * m); a = Math.min(a, 360 - a); } while (a < 5);
      return { titre: "L'angle des aiguilles", q: "Il est " + h + " h " + m + " à une horloge à aiguilles.",
        bet: { q: "À 3 h 15, les deux aiguilles sont-elles exactement l'une sur l'autre ?", choices: ["oui, exactement", "non : la petite a déjà avancé de 7,5°", "non : la petite a reculé"], good: 1 },
        calc: { label: "Angle (le plus petit) entre les deux aiguilles à " + h + " h " + m + ", en degrés", value: a },
        reveal: "Grande aiguille : " + M(m + " \\cdot 6° = " + 6 * m + "°") + " depuis le 12. Petite aiguille : " + M(h + " \\cdot 30° + " + m + " \\cdot 0{,}5° = " + N(30 * h + 0.5 * m) + "°") + ". Écart : " + M(N(Math.abs(30 * h - 5.5 * m)) + "°") + (Math.abs(30 * h - 5.5 * m) > 180 ? ", soit " + M(N(a) + "°") + " par l'autre côté" : "") + ". La petite aiguille avance pendant que les minutes passent : à 3 h 15, elle n'est plus pile sur le 3." };
    } });
  add({ key: "dixmillepas", fam: "quotidien", uses: ["decmul"], outil: "la multiplication et les conversions de longueurs (m → km).",
    make() {
      const n = pk([6000, 8000, 10000, 12000]), p = pk([0.6, 0.65, 0.7, 0.75]), v = Math.round((n * p) / 100) / 10;
      return { titre: "Les 10'000 pas", q: "On conseille souvent de marcher 10'000 pas par jour. Ce chiffre rond vient d'un podomètre japonais vendu en 1965 sous le nom de « compteur de 10'000 pas ». Aujourd'hui, ta montre en compte " + T(n) + ", avec des pas d'environ " + M(N(p) + "\\ \\text{m}") + ".",
        bet: { q: "Quelle distance as-tu parcourue, environ ?", choices: ["moins de 2 km", "entre 3 et 10 km", "plus de 15 km"], good: 1 },
        calc: { label: "Distance parcourue (en km, au dixième)", value: v, round: 0.1 },
        reveal: M(N(n) + " \\cdot " + N(p) + " = " + N(n * p)) + " m, soit environ " + T(v) + " km. Des études récentes montrent que les bienfaits de la marche commencent bien avant 10'000 pas : le chiffre rond était surtout un nom commercial." };
    } });
  // ===================== 06.12 (session principale, lot 4) =====================
  // Faits : pesanteur lunaire ≈ 1/6 de la terrestre (1,62 contre 9,81 m/s²) ; Full HD 1920 × 1080, 4K UHD 3840 × 2160 ; une goutte ≈ 0,05 mL (ordre de grandeur).
  add({ key: "pluieweekend", fam: "paradoxe", uses: ["proba"], outil: "les probabilités : « au moins un » se calcule par l'événement contraire, 1 − P(aucun) ; on n'additionne pas les pourcentages.",
    make() {
      const p = pk([40, 50, 60, 70]), v = r6(100 - (100 - p) ** 2 / 100);
      return { titre: "Pluie samedi ou dimanche ?", q: "La météo annonce " + pc(p) + " de risque de pluie samedi, et " + pc(p) + " dimanche. On suppose que la pluie d'un jour ne dépend pas de celle de l'autre.",
        bet: { q: "Le risque qu'il pleuve au moins un des deux jours est…", choices: [pc(2 * p), pc(p), "entre " + pc(p) + " et " + pc(100)], good: 2 },
        calc: { label: "Probabilité qu'il pleuve au moins un jour (en %)", value: v },
        reveal: "Pas de pluie samedi : " + pc(100 - p) + ", et pas de pluie dimanche non plus : " + M(N((100 - p) / 100) + " \\cdot " + N((100 - p) / 100) + " = " + N(r6(((100 - p) / 100) ** 2))) + ". Au moins un jour de pluie : " + M("1 - " + N(r6(((100 - p) / 100) ** 2)) + " = " + N(v / 100)) + ", soit " + pc(v) + ". Additionner donnerait " + pc(2 * p) + (2 * p > 100 ? ", plus que 100 % : impossible" : "") + "." };
    } });
  add({ key: "sautlune", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité inverse : une pesanteur 6 fois plus faible permet de sauter environ 6 fois plus haut.",
    make() {
      const h = pk([30, 40, 45, 50, 60]), v = 6 * h;
      return { titre: "Sauter sur la Lune", q: "Sur la Lune, la pesanteur est environ 6 fois plus faible que sur la Terre. Sur la Terre, tu sautes à " + M(h + "\\ \\text{cm}") + " de hauteur (sans combinaison spatiale !).",
        bet: { q: "Sur la Lune, ta masse (en kg)…", choices: ["est divisée par 6", "ne change pas", "augmente"], good: 1 },
        calc: { label: "Hauteur de ton saut sur la Lune, environ (en cm)", value: v },
        reveal: "Avec le même élan, on monte environ 6 fois plus haut : " + M("6 \\cdot " + h + " = " + v) + " cm. Ta masse (la quantité de matière) ne change pas ; c'est ton poids, la force qui t'attire vers le sol, qui est divisé par 6. Les astronautes d'Apollo, avec leurs lourdes combinaisons, sautaient beaucoup moins haut." };
    } });
  add({ key: "batons", fam: "enigme", uses: [], outil: "l'inégalité triangulaire : chaque côté d'un triangle est plus petit que la somme des deux autres, et plus grand que leur différence.",
    make() {
      let a, b; do { a = R.int(4, 12); b = R.int(4, 12); } while (a === b);
      const lo = Math.abs(a - b) + 1, hi = a + b - 1, v = hi - lo + 1;
      return { titre: "Le triangle impossible", q: "Tu as deux bâtons de " + M(a + "\\ \\text{cm}") + " et " + M(b + "\\ \\text{cm}") + ". Tu cherches un troisième bâton, de longueur entière en cm, pour former un triangle.",
        bet: { q: "Peut-on former un triangle avec des bâtons de 3 cm, 4 cm et 9 cm ?", choices: ["oui, toujours", "non", "oui, mais aplati"], good: 1 },
        calc: { label: "Combien de longueurs entières possibles pour le troisième bâton ?", value: v },
        reveal: "Le troisième côté doit être plus long que " + M(Math.abs(a - b)) + " cm (sinon les deux petits ne se rejoignent pas) et plus court que " + M(a + b) + " cm. Longueurs entières possibles : de " + lo + " à " + hi + ", soit " + v + ". Avec 3, 4 et 9 cm : " + M("3 + 4 < 9") + ", impossible." };
    } });
  add({ key: "pixels", fam: "fermi", uses: ["decmul"], outil: "la multiplication et l'aire d'un rectangle : doubler la largeur et la hauteur multiplie le nombre de pixels par 4.",
    make() {
      const [nom, w, h] = pk([["Full HD", 1920, 1080], ["4K", 3840, 2160], ["HD", 1280, 720], ["QHD", 2560, 1440]]), v = Math.round((w * h) / 1e4) / 100;
      return { titre: "Combien de pixels ?", q: "Un écran " + nom + " affiche " + T(w) + " pixels en largeur et " + T(h) + " en hauteur.",
        bet: { q: "Un écran 4K (3'840 × 2'160) a combien de fois plus de pixels qu'un écran Full HD (1'920 × 1'080) ?", choices: ["2 fois plus", "4 fois plus", "8 fois plus"], good: 1 },
        calc: { label: "Nombre de pixels de l'écran " + nom + ", en millions (au centième)", value: v, round: 0.01 },
        reveal: M(N(w) + " \\cdot " + N(h) + " = " + N(w * h)) + " pixels, soit environ " + T(v) + " millions. La 4K double la largeur ET la hauteur du Full HD : " + M("2 \\cdot 2 = 4") + " fois plus de pixels." };
    } });
  add({ key: "robinet", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions de durées et de volumes (1 L = 1'000 mL, 1 jour = 86'400 s).",
    make() {
      const k = pk([1, 2, 3]), v = Math.round(((86400 * k * 0.05) / 1000) * 365);
      return { titre: "Le robinet qui goutte", q: "Un robinet mal fermé laisse tomber " + (k === 1 ? "une goutte" : k + " gouttes") + " par seconde. Une goutte, c'est environ " + M("0{,}05\\ \\text{mL}") + ".",
        bet: { q: "En un an, ce robinet perd environ…", choices: ["un seau d'eau", "une baignoire", "plusieurs baignoires"], good: 2 },
        calc: { label: "Eau perdue en un an (en L, à l'unité)", value: v, round: 1 },
        reveal: "Par jour : " + M(N(86400 * k) + " \\cdot 0{,}05 = " + N(86400 * k * 0.05)) + " mL, soit " + M(N((86400 * k * 0.05) / 1000)) + " L. Par an : " + M(N((86400 * k * 0.05) / 1000) + " \\cdot 365 \\approx " + N(v)) + " L, " + (v > 300 ? "plusieurs" : "une ou deux") + " baignoires (environ 150 L chacune). Une goutte, ce n'est rien ; des millions de gouttes, c'est beaucoup." };
    } });
  // ===================== 06.12 (session principale, lot 5) =====================
  // Faits : rayon terrestre ≈ 6'371 km, horizon d ≈ √(2Rh) ; 1 mile = 1,609 km ; circonférences équatoriales Terre 40'075 km (jour 24 h),
  // Mars 21'344 km (24,6 h), Jupiter 439'264 km (9,9 h) ; règle grégorienne des années bissextiles ; 10! = 3'628'800.
  add({ key: "horizon", fam: "paradoxe", uses: ["pyth"], outil: "le théorème de Pythagore : la ligne de vue touche la Terre à angle droit, d'où d² + R² = (R + h)².",
    make() {
      const h = pk([2, 10, 50, 100, 300]), v = Math.round(Math.sqrt(2 * 6371000 * h) / 100) / 10;
      return { titre: "Jusqu'où voit-on ?", q: "Tes yeux sont à " + M(N(h) + "\\ \\text{m}") + " au-dessus de la mer calme. Le rayon de la Terre vaut environ " + M("6\\text{'}371\\ \\text{km}") + ".",
        bet: { q: "Depuis une hauteur 4 fois plus grande, on voit l'horizon…", choices: ["4 fois plus loin", "2 fois plus loin", "16 fois plus loin"], good: 1 },
        calc: { label: "Distance jusqu'à l'horizon (en km, au dixième)", value: v, round: 0.1 },
        reveal: "Le regard frôle la Terre à angle droit : " + M("d^2 + R^2 = (R + h)^2") + ", donc " + M("d^2 = 2Rh + h^2 \\approx 2Rh") + ". Avec R et h en mètres : " + M("d \\approx \\sqrt{2 \\cdot 6\\text{'}371\\text{'}000 \\cdot " + h + "}") + " m, soit environ " + T(v) + " km. La distance suit la racine de la hauteur : 4 fois plus haut, 2 fois plus loin." };
    } });
  add({ key: "miles", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité : convertir une unité, c'est multiplier par un coefficient fixe (1 mile ≈ 1,609 km).",
    make() {
      const m = pk([3, 5, 10, 13.1, 26.2]), v = Math.round(m * 16.09) / 10;
      const nom = m === 26.2 ? " (la distance d'un marathon)" : m === 13.1 ? " (un semi-marathon)" : "";
      return { titre: "Une course en miles", q: "Une course américaine fait " + M(N(m) + "\\ \\text{miles}") + nom + ". Un mile vaut environ " + M("1{,}609\\ \\text{km}") + ".",
        bet: { q: "Une vitesse limite de 60 miles à l'heure, c'est…", choices: ["moins de 60 km/h", "à peu près 100 km/h", "plus de 150 km/h"], good: 1 },
        calc: { label: "Longueur de la course (en km, au dixième)", value: v, round: 0.1 },
        reveal: M(N(m) + " \\cdot 1{,}609 \\approx " + N(v)) + " km. Et " + M("60 \\cdot 1{,}609 \\approx 96{,}5") + " : 60 miles à l'heure, c'est presque 100 km/h. Astuce rapide : multiplier par 1,6, ou ajouter 60 % du nombre de miles." };
    } });
  add({ key: "rotation", fam: "fermi", uses: ["vitesse"], outil: "la vitesse : distance divisée par durée ; ici la circonférence de la planète divisée par la durée d'un tour.",
    make() {
      const [nom, c, d] = pk([["la Terre", 40075, 24], ["Mars", 21344, 24.6], ["Jupiter", 439264, 9.9]]), v = Math.round(c / d);
      return { titre: "Assis, mais très rapide", q: (nom === "Jupiter" ? "Jupiter n'a pas de sol : ce sont ses nuages qui tournent. Un nuage de l'équateur de Jupiter" : "Un point de l'équateur de " + nom) + " fait un tour complet en " + M(N(d) + "\\ \\text{h}") + ". La circonférence à l'équateur vaut environ " + M(N(c) + "\\ \\text{km}") + ".",
        bet: { q: "Assis à l'équateur sur la Terre, tu tournes avec elle à environ…", choices: ["40 km/h", "1'670 km/h", "300'000 km/h"], good: 1 },
        calc: { label: "Vitesse de ce point (en km/h, à l'unité)", value: v, round: 1 },
        reveal: M("v = \\dfrac{" + N(c) + "}{" + N(d) + "} \\approx " + N(v)) + " km/h. On ne le sent pas : on ne perçoit pas une vitesse constante, seulement les changements de vitesse. Plus près des pôles, le cercle est plus petit, donc on tourne moins vite." };
    } });
  add({ key: "bissextile", fam: "enigme", uses: [], outil: "la divisibilité : une année est bissextile si elle est divisible par 4, sauf les fins de siècle non divisibles par 400.",
    make() {
      const a = pk([1890, 1901, 1950, 1980, 2001]), b = pk([2100, 2120, 2200]);
      const bis = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
      let v = 0; for (let y = a; y <= b; y++) if (bis(y)) v++;
      return { titre: "Les années à 366 jours", q: "Depuis 1582, une année est bissextile si elle est divisible par 4, sauf les années de fin de siècle (1900, 2100…) qui ne le sont que si elles sont divisibles par 400.",
        bet: { q: "L'an 2000 était-il bissextile ?", choices: ["oui", "non, c'est une fin de siècle", "on ne sait pas"], good: 0 },
        calc: { label: "Nombre d'années bissextiles de " + a + " à " + b + " (inclus)", value: v },
        reveal: "On compte les multiples de 4 entre " + a + " et " + b + ", puis on retire les fins de siècle non divisibles par 400 (1900, 2100, 2200 selon l'intervalle). Résultat : " + v + ". 2000 est divisible par 400 : elle était bissextile. La règle colle l'année du calendrier à celle du Soleil (environ 365,2425 jours)." };
    } });
  add({ key: "livres", fam: "enigme", uses: [], outil: "le dénombrement : n objets se rangent de n × (n − 1) × … × 2 × 1 façons (on note n!, « factorielle n »).",
    make() {
      const n = pk([4, 5, 6, 7]); let v = 1; for (let i = 2; i <= n; i++) v *= i;
      const prod = Array.from({ length: n }, (_, i) => n - i).join(" \\cdot ");
      return { titre: "Ranger ses livres", q: "Tu as " + n + " livres différents à aligner sur une étagère.",
        bet: { q: "Et avec 10 livres, combien d'ordres différents ?", choices: ["environ 100", "environ 1'000", "plus de 3 millions"], good: 2 },
        calc: { label: "Nombre d'ordres possibles pour " + n + " livres", value: v },
        reveal: "Premier livre : " + n + " choix ; deuxième : " + (n - 1) + " ; et ainsi de suite. " + M(prod + " = " + N(v)) + ". Avec 10 livres : " + M("10! = 3\\text{'}628\\text{'}800") + ". À un rangement par minute, il faudrait presque 7 ans pour tous les essayer." };
    } });
  add({ key: "change", fam: "arnaque", sys: "CH", uses: ["decdiv"], outil: "la division et la multiplication : l'écart entre le cours d'achat et le cours de vente est le bénéfice du bureau de change.",
    make() {
      const s = pk([100, 200, 300, 500]), [ach, ven] = pk([[1.02, 0.92], [1.0, 0.9], [0.98, 0.9]]);
      const e = Math.round((s / ach) * 100) / 100, v = Math.round(e * ven * 100) / 100;
      return { titre: "L'aller-retour au bureau de change", q: "Avant un voyage, tu changes " + chf(s) + " en euros : le bureau te vend " + "1 €" + " pour " + chf(ach) + ". Tu ne pars pas finalement, et tu revends tes euros : il te rachète " + "1 €" + " pour " + chf(ven) + ".",
        bet: { q: "Après cet aller-retour, tu as perdu environ…", choices: ["rien", "1 %", "10 % ou presque"], good: 2 },
        calc: { label: "Francs récupérés (au centime)", value: v, round: 0.01 },
        reveal: "Aller : " + M(N(s) + " \\div " + N(ach) + " \\approx " + N(e)) + " €. Retour : " + M(N(e) + " \\cdot " + N(ven) + " \\approx " + N(v)) + " CHF. Perte : " + chf(r6(s - v)) + ", sans avoir rien acheté. Comparer les cours avant de changer, et ne changer que ce qu'on dépensera." };
    } });
  add({ key: "pin", fam: "quotidien", uses: ["proba"], outil: "le dénombrement et les probabilités : avec 3 essais sur N codes équiprobables, la chance de deviner vaut 3 / N.",
    make() {
      const n = pk([4, 5, 6]), codes = 10 ** n, v = r6((3 / codes) * 100);
      return { titre: "Deviner un code", q: "Un téléphone se bloque après 3 essais faux. Son code a " + n + " chiffres (de 0 à 9, répétitions permises).",
        bet: { q: "Un code à 6 chiffres est combien de fois plus sûr qu'un code à 4 chiffres ?", choices: ["1,5 fois", "2 fois", "100 fois"], good: 2 },
        calc: { label: "Probabilité de deviner en 3 essais au hasard (en %)", value: v },
        reveal: "Codes possibles : " + M("10^{" + n + "} = " + N(codes)) + ". Trois essais au hasard : " + M("\\dfrac{3}{" + N(codes) + "}") + ", soit " + pc(v) + ". Deux chiffres de plus multiplient le nombre de codes par 100. Mais un code « 1234 » ou une date de naissance se devine bien plus vite : le hasard ne protège que si on l'utilise." };
    } });
  // ===================== 06.12 (agent /contenu, lot 2 de trésors : arnaques et paradoxes d'abord) =====================
  // Sources : réduflation (Office fédéral de
  // la consommation, Banque de France 2023) ; risque relatif / absolu (G. Gigerenzer, Calculated Risks, 2002) ; moyenne pondérée,
  // coût par page des imprimantes (Which?, 2023 ; tests de consommateurs) ; paradoxe de l'inspection (S. Feld, 1991 ; A. Downey, Probably Overthinking It, 2023) ;
  // paradoxe de la pièce qui roule (question du SAT de mai 1982, corrigée par le College Board) ; paradoxe de l'escalier ;
  // problème du chevalier de Méré (lettres Pascal–Fermat, 1654) ; pont qui se bombe (exercice classique de dilatation) ;
  // pente en % = tan de l'angle (signalisation routière) ; rue la plus raide (Ffordd Pen Llech, Guinness 2019, environ 37 %).
  add({ key: "reduflation", fam: "arnaque", uses: ["pct"], outil: "les pourcentages et le prix au kilo : quand la quantité baisse à prix égal, le prix au kilo monte de plus que la quantité perdue.",
    make() {
      const [obj, m0, m1] = pk([["paquet de biscuits", 250, 200], ["paquet de café", 500, 450], ["lot de yaourts", 600, 500], ["sachet de chips", 175, 150], ["paquet de céréales", 750, 600]]);
      const P = pk([2.5, 3.2, 3.9, 4.5, 5.8]), perte = Math.round((1000 * (m0 - m1)) / m0) / 10, v = Math.round(1000 * (m0 / m1 - 1)) / 10;
      return { titre: "Le paquet qui rétrécit", q: "Un " + obj + " coûte toujours " + chf(P) + ", mais il contient maintenant " + M(N(m1) + "\\ \\text{g}") + " au lieu de " + M(N(m0) + "\\ \\text{g}") + ". Le fabricant : « Nos prix n'ont pas bougé ! »",
        bet: { q: "La quantité baisse de " + N(perte).replace("{,}", ",") + " %. Le prix au kilo augmente…", choices: ["de moins de " + N(perte).replace("{,}", ",") + " %", "d'exactement " + N(perte).replace("{,}", ",") + " %", "de plus de " + N(perte).replace("{,}", ",") + " %"], good: 2 },
        calc: { label: "Hausse du prix au kilo (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Prix au kilo avant : " + M(N(P) + " \\div " + N(m0 / 1000) + " \\approx " + N(P / (m0 / 1000), 2)) + " ; après : " + M(N(P) + " \\div " + N(m1 / 1000) + " \\approx " + N(P / (m1 / 1000), 2)) + ". Rapport : " + M("\\frac{" + m0 + "}{" + m1 + "} \\approx " + N(m0 / m1, 3)) + ", soit " + pc(v) + " de plus. On appelle cela la « réduflation » : regarder le prix au kilo, toujours affiché en magasin." };
    } });
  add({ key: "inverse", fam: "arnaque", uses: ["pct"], outil: "les pourcentages : « p % de plus » et « p % de moins » ne se calculent pas sur la même base.",
    make() {
      const p = pk([20, 25, 50, 60, 100]), B = pk([8, 10, 12, 20]), A = (B * (100 + p)) / 100, v = Math.round((1000 * p) / (100 + p)) / 10;
      const obj = pk([["téléphone", "d'autonomie", "h"], ["trottinette", "d'autonomie", "km"], ["casque sans fil", "d'autonomie", "h"]]);
      return { titre: "Plus pour l'un, moins pour l'autre", q: "Le " + obj[0] + " A a " + pc(p) + " " + obj[1] + " de plus que le B : " + M(N(A) + "\\ \\text{" + obj[2] + "}") + " contre " + M(N(B) + "\\ \\text{" + obj[2] + "}") + ". Le vendeur : « Donc le B a " + p + " % de moins que le A. »",
        bet: { q: "Le vendeur a-t-il raison ?", choices: ["Oui, c'est symétrique", "Non : le B a moins de " + p + " % de moins", "Non : le B a plus de " + p + " % de moins"], good: 1 },
        calc: { label: "De combien de % le B est-il en dessous du A ? (au dixième)", value: v, round: 0.1 },
        reveal: "L'écart vaut " + M(N(A) + " - " + N(B) + " = " + N(A - B)) + ". Par rapport au B (la base du « de plus ») : " + M(N(A - B) + " \\div " + N(B)) + " = " + pc(p) + ". Par rapport au A (la base du « de moins ») : " + M(N(A - B) + " \\div " + N(A) + " \\approx " + N((A - B) / A, 3)) + ", soit " + pc(v) + ". Même écart, bases différentes." };
    } });
  add({ key: "moisofferts", fam: "arnaque", uses: ["pct"], outil: "les pourcentages : la réduction se calcule sur le total de l'année (12 mois), pas sur 10.",
    make() {
      const k = pk([1, 2, 3]), dit = 10 * k, v = Math.round((1000 * k) / 12) / 10, m = pk([9.9, 12.9, 15, 19.9]);
      return { titre: "Des mois offerts", q: "Un abonnement coûte " + chf(m) + " par mois. La publicité : « Abonnement annuel : " + (k === 1 ? "1 mois offert" : k + " mois offerts") + ", soit " + dit + " % de réduction ! »",
        bet: { q: "Cette publicité dit-elle vrai ?", choices: ["Oui, c'est bien " + dit + " %", "Arnaque : la réduction est plus petite", "Arnaque : la réduction est plus grande"], good: 1 },
        calc: { label: "Réduction réelle (en %, au dixième)", value: v, round: 0.1 },
        reveal: "On paie " + (12 - k) + " mois sur 12 : on économise " + M("\\frac{" + k + "}{12} \\approx " + N(k / 12, 3)) + " du prix, soit " + pc(v) + ", pas " + dit + " %. Concrètement : " + M(N(k) + " \\cdot " + N(m)) + " = " + chf(r6(k * m)) + " économisés sur " + chf(r6(12 * m)) + "." };
    } });
  add({ key: "risque", fam: "arnaque", uses: ["pct", "proba"], outil: "les probabilités : un risque « doublé » peut rester minuscule ; on compare toujours les nombres de cas (risque absolu).",
    make() {
      const a = pk([2, 3, 5, 8]), n = pk([20000, 50000, 100000]), v = (n * a) / 10000;
      return { titre: "Risque doublé !", q: "Un article titre : « Ce médicament DOUBLE le risque d'un effet secondaire ! » L'étude dit : cet effet touche " + a + " personnes sur " + M("10\\text{'}000") + " sans le médicament, et " + 2 * a + " sur " + M("10\\text{'}000") + " avec.",
        bet: { q: "« Risque doublé » veut dire ici…", choices: ["qu'une personne sur deux sera touchée", "que le risque passe de " + N(a / 100).replace("{,}", ",") + " % à " + N(a / 50).replace("{,}", ",") + " %", "que le médicament est dangereux pour tout le monde"], good: 1 },
        calc: { label: "Si " + T(n) + " personnes prennent le médicament, combien de cas en plus qu'avant ?", value: v },
        reveal: "Avant : " + M(N(n) + " \\cdot \\frac{" + a + "}{10\\text{'}000} = " + N(v)) + " cas ; après : " + M(N(2 * v)) + " cas. Il y a " + M(N(v)) + " cas de plus sur " + T(n) + " personnes. Le risque relatif double (+100 %), mais le risque absolu passe de " + N(a / 100).replace("{,}", ",") + " % à " + N(a / 50).replace("{,}", ",") + " % : il faut les deux chiffres pour juger." };
    } });
  add({ key: "testeurs", fam: "arnaque", uses: ["pct"], outil: "les pourcentages : un pourcentage calculé sur très peu de personnes change beaucoup dès qu'une seule personne change d'avis.",
    make() {
      const [n, p] = pk([[5, 80], [5, 60], [10, 70], [10, 90], [20, 85], [25, 92]]), v = (n * p) / 100, s = Math.round(1000 / n) / 10;
      return { titre: "Recommandé par " + p + " % des testeurs", q: "Sur la boîte : « " + p + " % des testeurs recommandent ce produit ! » En tout petit : « étude menée auprès de " + n + " personnes ».",
        bet: { q: "Ce chiffre prouve-t-il que le produit est bon ?", choices: ["Oui, " + p + " %, c'est beaucoup", "Non : avec si peu de testeurs, le hasard pèse lourd", "Non : " + p + " %, c'est trop peu"], good: 1 },
        calc: { label: "Combien de testeurs recommandent le produit ?", value: v },
        reveal: M(N(n) + " \\cdot " + N(p / 100) + " = " + N(v)) + " personnes. Si une seule personne avait changé d'avis, le pourcentage aurait bougé de " + M("100 \\div " + n + " = " + N(s)) + " points. Un sondage sérieux interroge en général plus de " + M("1\\text{'}000") + " personnes, choisies au hasard." };
    } });
  add({ key: "tapis", fam: "arnaque", uses: ["simil"], outil: "l'agrandissement : quand les longueurs sont multipliées par 2, l'aire est multipliée par 4.",
    make() {
      const [a, b] = pk([[1, 1.5], [1.2, 1.8], [0.8, 1.2], [1.4, 2]]), P = pk([60, 80, 90, 120]), v = Math.round((3 * P * 100) / (4 * a * b)) / 100;
      return { titre: "Deux fois plus grand, trois fois plus cher", q: "Un tapis de " + M(N(a) + "\\ \\text{m} \\times " + N(b) + "\\ \\text{m}") + " coûte " + chf(P) + ". Le modèle « deux fois plus grand », de " + M(N(2 * a) + "\\ \\text{m} \\times " + N(2 * b) + "\\ \\text{m}") + ", coûte " + chf(3 * P) + ". Un client râle : « 3 fois plus cher pour 2 fois plus grand, c'est du vol ! »",
        bet: { q: "Le grand tapis est-il trop cher ?", choices: ["Oui : il coûte 3 fois plus pour 2 fois plus de tapis", "Non : il a 4 fois plus de surface, son m² est moins cher", "C'est exactement le même prix au m²"], good: 1 },
        calc: { label: "Prix d'un m² du grand tapis (en CHF, au centime)", value: v, round: 0.01 },
        reveal: "Petit : " + M(N(a) + " \\cdot " + N(b) + " = " + N(a * b)) + " m². Grand : " + M(N(2 * a) + " \\cdot " + N(2 * b) + " = " + N(4 * a * b)) + " m², 4 fois plus. Prix du m² : " + M(N(3 * P) + " \\div " + N(4 * a * b) + " \\approx " + N(v)) + " CHF pour le grand, contre " + M(N(P) + " \\div " + N(a * b) + " \\approx " + N(P / (a * b), 2)) + " CHF pour le petit." };
    } });
  add({ key: "moyclasses", fam: "arnaque", uses: ["diagr"], outil: "la moyenne pondérée : la moyenne de deux groupes de tailles différentes n'est pas la moyenne des deux moyennes.",
    make() {
      const nA = pk([24, 22, 20]), nB = pk([8, 10, 12]), mA = pk([28, 31, 34]), mB = pk([38, 41, 44]), v = Math.round((100 * (nA * mA + nB * mB)) / (nA + nB)) / 100, fausse = (mA + mB) / 2;
      return { titre: "La moyenne de l'école", q: "À un concours noté sur 50 points, les " + nA + " élèves de la classe A ont une moyenne de " + M(N(mA)) + ", les " + nB + " élèves de la classe B une moyenne de " + M(N(mB)) + ". Le journal de l'école annonce : « Moyenne générale : " + N(fausse).replace("{,}", ",") + " ! »",
        bet: { q: "La vraie moyenne de tous les élèves est…", choices: ["bien " + N(fausse).replace("{,}", ",") + ", la moyenne des deux moyennes", "plus proche de la moyenne de la classe A (la plus nombreuse)", "plus proche de la moyenne de la classe B"], good: 1 },
        calc: { label: "Vraie moyenne de tous les élèves (au centième)", value: v, round: 0.01 },
        reveal: "Total des points : " + M(nA + " \\cdot " + mA + " + " + nB + " \\cdot " + mB + " = " + N(nA * mA + nB * mB)) + " ; nombre d'élèves : " + (nA + nB) + ". Moyenne : " + M(N(nA * mA + nB * mB) + " \\div " + (nA + nB) + " \\approx " + N(v)) + ". La grande classe pèse plus : chaque élève compte autant, pas chaque classe." };
    } });
  add({ key: "encre", fam: "arnaque", uses: ["prop"], outil: "la proportionnalité : le vrai coût d'une imprimante, c'est le coût par page, cartouches comprises, sur toute sa durée de vie.",
    make() {
      const [Pi, C, n] = pk([[49, 25, 200], [59, 32, 250], [39, 28, 160], [79, 35, 400]]), pages = pk([1000, 1500, 2000]), v = Math.round(Pi + (pages / n) * C);
      return { titre: "L'imprimante bon marché", q: "Une imprimante coûte seulement " + chf(Pi) + ". Une cartouche d'encre coûte " + chf(C) + " et imprime environ " + M(N(n)) + " pages. Tu comptes imprimer " + T(pages) + " pages pendant sa vie.",
        bet: { q: "Sur toute la durée, ce qui coûte le plus cher, c'est…", choices: ["l'imprimante", "l'encre", "les deux à peu près autant"], good: 1 },
        calc: { label: "Coût total : imprimante et cartouches (en CHF)", value: v },
        reveal: "Cartouches : " + M(N(pages) + " \\div " + n + " = " + N(pages / n)) + ", soit " + M(N(pages / n) + " \\cdot " + C + " = " + N((pages / n) * C)) + " CHF. Total : " + M(Pi + " + " + N((pages / n) * C) + " = " + N(v)) + " CHF, soit environ " + M(N((100 * v) / pages, 1)) + " centimes par page. L'imprimante est presque donnée : le fabricant se rattrape sur l'encre." };
    } });
  add({ key: "assurance", fam: "arnaque", uses: ["pct", "proba"], outil: "les probabilités : comparer ce que coûte l'assurance au coût moyen du risque (probabilité × coût de la réparation).",
    make() {
      const m = pk([7, 8, 9, 10]), mois = 24, R0 = pk([200, 250, 300]), p = pk([10, 15, 20]), v = m * mois, moy = (R0 * p) / 100;
      return { titre: "L'assurance du téléphone", q: "Pour ton nouveau téléphone, le vendeur propose une assurance casse à " + chf(m) + " par mois pendant 2 ans. Une réparation d'écran coûte environ " + chf(R0) + ", et environ " + pc(p) + " des téléphones ont l'écran cassé en 2 ans.",
        bet: { q: "En moyenne, cette assurance est…", choices: ["une bonne affaire pour toi", "une bonne affaire pour l'assureur", "sans gagnant ni perdant"], good: 1 },
        calc: { label: "Prix total de l'assurance sur 2 ans (en CHF)", value: v },
        reveal: "Assurance : " + M(m + " \\cdot 24 = " + N(v)) + " CHF. Coût moyen d'une casse : " + M(N(p / 100) + " \\cdot " + R0 + " = " + N(moy)) + " CHF par téléphone. En moyenne, on paie " + M(N(v / moy, 1)) + " fois plus que le risque : c'est ainsi que les assureurs gagnent de l'argent. Une assurance protège d'une perte trop lourde, pas d'une petite réparation." };
    } });
  add({ key: "bus", fam: "paradoxe", uses: ["proba"], outil: "la moyenne pondérée par la durée : en arrivant au hasard, on tombe plus souvent dans les longs intervalles (paradoxe de l'inspection).",
    make() {
      const a = pk([4, 5, 6, 8]), b = 20 - a, v = Math.round((100 * (a * a + b * b)) / (2 * (a + b))) / 100;
      return { titre: "Le bus en retard", q: "À ton arrêt, il passe un bus toutes les 10 minutes en moyenne, mais irrégulièrement : les écarts entre deux bus valent tour à tour " + M(a + "\\ \\text{min}") + " et " + M(b + "\\ \\text{min}") + ". Tu arrives à l'arrêt au hasard.",
        bet: { q: "En moyenne, tu attends…", choices: ["5 minutes, la moitié de 10", "plus de 5 minutes", "moins de 5 minutes"], good: 1 },
        calc: { label: "Attente moyenne (en min, au centième)", value: v, round: 0.01 },
        reveal: "Sur 20 minutes, tu tombes dans l'écart de " + b + " min avec la probabilité " + M("\\frac{" + b + "}{20}") + " (attente moyenne " + M(N(b / 2)) + " min), et dans celui de " + a + " min avec la probabilité " + M("\\frac{" + a + "}{20}") + " (attente moyenne " + M(N(a / 2)) + " min). " + M("\\frac{" + b + "}{20} \\cdot " + N(b / 2) + " + \\frac{" + a + "}{20} \\cdot " + N(a / 2) + " \\approx " + N(v)) + " min. On arrive plus souvent pendant les longs trous : c'est pourquoi on a l'impression que le bus est toujours en retard." };
    } });
  add({ key: "pieceroule", fam: "paradoxe", uses: ["disque"], outil: "le périmètre du cercle : le centre de la pièce qui roule parcourt un cercle de rayon (R + r), pas de rayon R.",
    make() {
      const k = pk([2, 3, 4, 5]), v = k + 1;
      return { titre: "La pièce qui roule", q: "On fait rouler, sans glisser, une pièce de monnaie tout autour d'une autre pièce identique, posée à plat, jusqu'à revenir au départ.",
        bet: { q: "Combien de tours sur elle-même la pièce qui roule a-t-elle faits ?", choices: ["1 tour", "2 tours", "un demi-tour"], good: 1 },
        calc: { label: "Et autour d'un disque de rayon " + k + " fois plus grand que la pièce : combien de tours ?", value: v },
        reveal: "Le centre de la pièce (rayon r) tourne autour du disque (rayon " + k + "r) sur un cercle de rayon " + M(k + "r + r = " + v + "r") + ". Il parcourt " + M("2\\pi \\cdot " + v + "r") + ", et chaque tour de la pièce correspond à " + M("2\\pi r") + " : " + M(v) + " tours, un de plus qu'on ne le croit. En 1982, une question de ce type dans l'examen américain SAT n'avait pas la bonne réponse parmi les choix proposés : un élève l'a remarqué." };
    } });
  add({ key: "escalier", fam: "paradoxe", uses: ["pyth"], outil: "le théorème de Pythagore, et une mise en garde : une ligne en escalier, même très fine, garde sa longueur ; elle ne tend pas vers la diagonale.",
    make() {
      const [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), n = pk([10, 100, 1000]);
      return { titre: "L'escalier infini", q: "Un chemin descend d'un coin à l'autre d'un pré rectangulaire de " + M(a + "\\ \\text{m} \\times " + b + "\\ \\text{m}") + " en " + M(N(n)) + " petites marches (un bout horizontal, un bout vertical, et ainsi de suite).",
        bet: { q: "Avec des marches de plus en plus petites, la longueur du chemin…", choices: ["se rapproche de la diagonale", "reste toujours égale à " + (a + b) + " m", "devient infinie"], good: 1 },
        calc: { label: "Longueur de la diagonale du pré (en m)", value: c },
        reveal: "Tous les bouts horizontaux ensemble font " + a + " m, tous les bouts verticaux " + b + " m : le chemin mesure " + M(a + " + " + b + " = " + (a + b)) + " m, quel que soit le nombre de marches. La diagonale mesure " + M("\\sqrt{" + a + "^2 + " + b + "^2} = " + c) + " m. L'escalier ressemble de plus en plus à la diagonale, mais sa longueur ne change pas : « ressembler » ne suffit pas en maths." };
    } });
  add({ key: "mere", fam: "paradoxe", uses: ["proba", "puiss"], outil: "les probabilités : « au moins une fois » se calcule par l'événement contraire, 1 − (probabilité de ne jamais réussir).",
    make() {
      const two = R.rand() < 0.5, v = two ? Math.round(1000 * (1 - (35 / 36) ** 24)) / 10 : Math.round(1000 * (1 - (5 / 6) ** 4)) / 10;
      return { titre: "Le pari du chevalier de Méré", q: "Au XVII<sup>e</sup> siècle, le chevalier de Méré, joueur passionné, pose deux paris : obtenir au moins un 6 en lançant 4 fois un dé, ou obtenir au moins un double 6 en lançant 24 fois deux dés. Il pense que c'est la même chose. Pascal et Fermat lui répondent en 1654.",
        /* 12.12 (commentaire cur-mere-pfh, Tle FR : « proposer plutôt environ une chance sur deux car c'est très proche ») : 49,1 % et 51,8 %
           sont tous deux « environ une chance sur deux » ; le calcul dit ensuite de quel côté on tombe. */
        bet: { q: two ? "Obtenir au moins un double 6 en 24 lancers de deux dés : quelle chance a-t-il ?" : "Obtenir au moins un 6 en 4 lancers d'un dé : quelle chance a-t-il ?", choices: ["nettement plus d'une chance sur deux", "environ une chance sur deux", "nettement moins d'une chance sur deux"], good: 1 },
        calc: { label: (two ? "Probabilité d'au moins un double 6 en 24 lancers" : "Probabilité d'au moins un 6 en 4 lancers") + " (en %, au dixième)", value: v, round: 0.1 },
        reveal: two ? "Pas de double 6 en un lancer : " + M("\\frac{35}{36}") + " ; en 24 lancers : " + M("\\left(\\frac{35}{36}\\right)^{24} \\approx 0{,}509") + ". Au moins un double 6 : " + M("1 - 0{,}509 \\approx 0{,}491") + ", soit " + pc(v) + " : un peu moins d'une chance sur deux, alors que l'autre pari (un 6 en 4 lancers) gagne dans 51,8 % des cas." : "Pas de 6 en un lancer : " + M("\\frac{5}{6}") + " ; en 4 lancers : " + M("\\left(\\frac{5}{6}\\right)^{4} \\approx 0{,}482") + ". Au moins un 6 : " + M("1 - 0{,}482 \\approx 0{,}518") + ", soit " + pc(v) + " : un peu plus d'une chance sur deux, alors que l'autre pari (un double 6 en 24 lancers) ne gagne que dans 49,1 % des cas." };
    } });
  add({ key: "trainlong", fam: "paradoxe", uses: ["vitesse"], outil: "la vitesse : pour sortir entièrement, l'arrière du train doit parcourir la longueur du tunnel PLUS la longueur du train.",
    make() {
      const L = pk([200, 300, 400]), Tu = pk([1000, 1500, 2000]), v = pk([72, 90, 108]), ms = v / 3.6, t = Math.round((10 * (L + Tu)) / ms) / 10;
      return { titre: "Le train dans le tunnel", q: "Un train de " + M(L + "\\ \\text{m}") + " roule à " + M(v + "\\ \\text{km/h}") + " (soit " + M(N(ms) + "\\ \\text{m/s}") + ") et traverse un tunnel de " + M(N(Tu) + "\\ \\text{m}") + ".",
        bet: { q: "Entre l'entrée de la locomotive dans le tunnel et la sortie du dernier wagon, le train parcourt…", choices: [N(Tu).replace("\\text{'}", "'") + " m", N(Tu + L).replace("\\text{'}", "'") + " m", N(Tu - L).replace("\\text{'}", "'") + " m"], good: 1 },
        calc: { label: "Durée de la traversée complète (en s, au dixième)", value: t, round: 0.1 },
        reveal: "La locomotive parcourt le tunnel (" + T(Tu) + " m), puis le train doit encore en sortir entièrement (" + L + " m) : " + M(N(Tu) + " + " + L + " = " + N(Tu + L)) + " m. Durée : " + M(N(Tu + L) + " \\div " + N(ms) + " \\approx " + N(t)) + " s." };
    } });
  add({ key: "pontbombe", fam: "paradoxe", uses: ["pyth"], outil: "le théorème de Pythagore : un tout petit allongement de l'hypoténuse peut produire une grande hauteur.",
    make() {
      const d = pk([0.5, 1, 2]), h = Math.round(10 * Math.sqrt((500 + d / 2) ** 2 - 500 ** 2)) / 10;
      return { titre: "Le rail qui se bombe", q: "Un rail de " + M("1\\ \\text{km}") + ", fixé à ses deux bouts, s'allonge de " + M(N(d * 100) + "\\ \\text{cm}") + " sous l'effet de la chaleur. On imagine qu'il se soulève en son milieu en formant deux segments droits.",
        bet: { q: "De combien le milieu du rail se soulève-t-il ?", choices: ["de quelques centimètres", "d'environ un mètre", "de plus de 10 mètres"], good: 2 },
        calc: { label: "Hauteur du milieu (en m, au dixième)", value: h, round: 0.1 },
        reveal: "Chaque moitié est l'hypoténuse d'un triangle rectangle : base " + M("500\\ \\text{m}") + ", hypoténuse " + M(N(500 + d / 2) + "\\ \\text{m}") + ". " + M("h = \\sqrt{" + N(500 + d / 2) + "^2 - 500^2} \\approx " + N(h)) + " m ! C'est pourquoi on laisse des joints de dilatation entre les rails et dans les ponts." };
    } });
  add({ key: "pente100", fam: "paradoxe", uses: ["trigo"], outil: "la trigonométrie : une pente en % est la tangente de l'angle (montée ÷ distance horizontale), pas une fraction d'angle droit.",
    make() {
      const p = pk([10, 15, 25, 35, 50, 100]), v = Math.round((10 * Math.atan(p / 100) * 180) / Math.PI) / 10;
      return { titre: "Une pente à 100 %", q: "Sur les panneaux routiers, une pente de " + pc(p) + " veut dire qu'on monte de " + M(p + "\\ \\text{m}") + " pour " + M("100\\ \\text{m}") + " parcourus à l'horizontale.",
        bet: { q: "Une pente de 100 %, c'est…", choices: ["un mur vertical (90°)", "un angle de 45°", "un angle de 60°"], good: 1 },
        calc: { label: "Angle d'une pente de " + p + " % avec l'horizontale (en degrés, au dixième)", value: v, round: 0.1 },
        reveal: M("\\tan \\alpha = \\frac{" + p + "}{100}") + ", donc " + M("\\alpha \\approx " + N(v)) + "°. Une pente de 100 % monte de 100 m pour 100 m : c'est 45°, pas un mur. La rue la plus raide du monde, au pays de Galles, fait environ 37 %, soit à peine plus de 20°." };
    } });
  add({ key: "cuilleres", fam: "paradoxe", uses: ["prop"], outil: "la proportionnalité et un raisonnement de conservation : chaque verre garde son volume, donc ce qui est parti est remplacé par autant de l'autre liquide.",
    make() {
      const V = pk([200, 250, 300]), s = pk([10, 20, 25, 50]), v = Math.round((100 * s * V) / (V + s)) / 100;
      return { titre: "L'eau et le sirop", q: "Un verre contient " + M(V + "\\ \\text{mL}") + " d'eau, un autre " + M(V + "\\ \\text{mL}") + " de sirop pur. On verse une cuillère de " + M(s + "\\ \\text{mL}") + " de sirop dans l'eau, on mélange bien, puis on reverse une cuillère de " + M(s + "\\ \\text{mL}") + " de ce mélange dans le sirop.",
        bet: { q: "À la fin, y a-t-il plus de sirop dans l'eau ou plus d'eau dans le sirop ?", choices: ["plus de sirop dans l'eau", "plus d'eau dans le sirop", "exactement autant"], good: 2 },
        calc: { label: "Quantité d'eau dans le verre de sirop à la fin (en mL, au centième)", value: v, round: 0.01 },
        reveal: "La cuillère reprise contient de l'eau dans la proportion " + M("\\frac{" + V + "}{" + (V + s) + "}") + " : " + M(s + " \\cdot \\frac{" + V + "}{" + (V + s) + "} \\approx " + N(v)) + " mL d'eau. Le verre d'eau a retrouvé " + M(V + "\\ \\text{mL}") + " : il lui manque donc exactement " + M(N(v)) + " mL d'eau, remplacés par autant de sirop. Pas besoin de calcul : chaque verre a gardé son volume." };
    } });
  add({ key: "capital", fam: "paradoxe", uses: ["puiss"], outil: "les exponentielles : (1 + 1/n)^n grandit quand n augmente, mais ne dépasse jamais e ≈ 2,718.",
    make() {
      const [n, lab] = pk([[2, "tous les six mois"], [4, "tous les trois mois"], [12, "tous les mois"], [52, "toutes les semaines"], [365, "tous les jours"]]), v = Math.round(10000 * (1 + 1 / n) ** n) / 100;
      return { titre: "Des intérêts de plus en plus souvent", q: "Une banque imaginaire offre 100 % d'intérêts par an : " + chf(100) + " deviennent " + chf(200) + ". Une autre propose de verser les intérêts " + lab + " (" + M("\\frac{100}{" + n + "}\\ \\%") + " à chaque fois), en les ajoutant au capital.",
        bet: { q: "Si l'on versait les intérêts chaque seconde, au bout d'un an on aurait…", choices: ["une somme infinie", "moins de 272 CHF", "plus de 1 million de CHF"], good: 1 },
        calc: { label: "Capital au bout d'un an avec ce versement (en CHF, au centime)", value: v, round: 0.01 },
        reveal: M("100 \\cdot \\left(1 + \\frac{1}{" + n + "}\\right)^{" + n + "} \\approx " + N(v)) + " CHF. Plus les versements sont fréquents, plus on gagne… mais de moins en moins : on ne dépasse jamais " + M("100 \\cdot e \\approx 271{,}83") + " CHF. C'est ainsi que Jacques Bernoulli a découvert le nombre e en 1683." };
    } });
  // Sources (suite) : M. Mehl et al., « Are women really more talkative than men? », Science 317 (2007), environ 16'000 mots par
  // jour ; fréquence de clignement au repos 15 à 20 par minute (manuels d'ophtalmologie) ; pousse des ongles des mains environ
  // 3,5 mm par mois (S. Yaemsiri et al., J. Am. Acad. Dermatol. 63, 2010) ; masse volumique de l'air ≈ 1,2 kg/m³ à 20 °C ;
  // grain de sable moyen ≈ 1 mm³ (ordre de grandeur) ; pointure européenne (point de Paris = 2/3 cm) ; canette standard
  // 33 cl ≈ 6,6 cm × 11,5 cm.
  add({ key: "sable", fam: "fermi", uses: ["vol", "sci"], outil: "le volume d'un pavé et les puissances de 10 : 1 m³ contient un milliard de mm³.",
    make() {
      const L = pk([500, 1000, 2000]), l = pk([20, 40, 50]), p = 2, V = L * l * p;
      return { titre: "Les grains d'une plage", q: "Une plage mesure " + M(N(L) + "\\ \\text{m}") + " de long et " + M(l + "\\ \\text{m}") + " de large, avec du sable sur " + M("2\\ \\text{m}") + " de profondeur. Un grain de sable occupe environ " + M("1\\ \\text{mm}^3") + ".",
        bet: { q: "Combien de grains de sable sur cette plage ?", choices: ["environ un million", "environ un milliard", "environ cent mille milliards", "plus qu'il n'y a d'atomes dans l'Univers"], good: 2 },
        calc: { label: "Volume de sable (en m³)", value: V, range: [V * 0.95, V * 1.05] },
        reveal: M(N(L) + " \\cdot " + l + " \\cdot 2 = " + N(V)) + " m³. Un mètre cube, c'est " + M("1\\text{'}000 \\cdot 1\\text{'}000 \\cdot 1\\text{'}000 = 10^9") + " mm³ : la plage contient environ " + M(N(V / 10 ** Math.floor(Math.log10(V))) + " \\cdot 10^{" + (Math.floor(Math.log10(V)) + 9) + "}") + " grains, des centaines de milliers de milliards. Mais il y a environ " + M("10^{80}") + " atomes dans l'Univers : beaucoup plus que tous les grains de sable de la Terre." };
    } });
  add({ key: "mots", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les ordres de grandeur (mots par jour → par an → sur une vie).",
    make() {
      const Y = pk([10, 20, 50, 80]), v = Math.round((16000 * 365 * Y) / 1e6);
      return { titre: "Les mots d'une vie", q: "Une étude a enregistré des étudiants pendant plusieurs jours : chacun prononce en moyenne environ " + M("16\\text{'}000") + " mots par jour.",
        bet: { q: "En 80 ans à ce rythme, combien de mots une personne prononce-t-elle ?", choices: ["environ 5 millions", "environ 50 millions", "environ 500 millions", "environ 5 milliards"], good: 2 },
        calc: { label: "Mots prononcés en " + Y + " ans (en millions, à l'unité)", value: v, range: [v * 0.95, v * 1.05] },
        reveal: M("16\\text{'}000 \\cdot 365 \\cdot " + Y + " = " + N(16000 * 365 * Y)) + ", environ " + T(v) + " millions de mots. Un roman compte environ " + M("100\\text{'}000") + " mots : en " + Y + " ans, on en « dit » plus de " + T(Math.floor((16000 * 365 * Y) / 100000)) + "." };
    } });
  add({ key: "clignements", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions de durées (minutes → heures → jours → années).",
    make() {
      const b = pk([15, 18, 20]), v = b * 60 * 16 * 365;
      return { titre: "Un clin d'œil", q: "Au repos, on cligne des yeux environ " + M(b) + " fois par minute, et on est éveillé environ " + M("16\\ \\text{h}") + " par jour. Chaque clignement dure environ " + M("0{,}1\\ \\text{s}") + ".",
        bet: { q: "Pendant une journée éveillée, tes yeux restent fermés à cause des clignements environ…", choices: ["quelques secondes", "quelques minutes", "plus de 20 minutes"], good: 2 },
        calc: { label: "Nombre de clignements en un an (16 h par jour, 365 jours)", value: v, range: [v * 0.95, v * 1.05] },
        reveal: M(b + " \\cdot 60 \\cdot 16 \\cdot 365 = " + N(v)) + " clignements par an. Par jour : " + M(b + " \\cdot 60 \\cdot 16 = " + N(b * 960)) + " clignements de " + M("0{,}1") + " s, soit " + M(N(b * 96)) + " s, environ " + M(N(b * 1.6)) + " minutes les yeux fermés sans t'en rendre compte." };
    } });
  add({ key: "ongles", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions de longueurs (mm → m).",
    make() {
      const Y = pk([10, 30, 50, 80]), v = r6((3.5 * 12 * Y) / 1000);
      return { titre: "Si on ne les coupait jamais", q: "Un ongle de la main pousse d'environ " + M("3{,}5\\ \\text{mm}") + " par mois.",
        bet: { q: "En 80 ans, s'il n'était jamais coupé ni cassé, un ongle aurait poussé d'environ…", choices: ["30 cm", "3 m", "30 m"], good: 1 },
        calc: { label: "Longueur poussée en " + Y + " ans (en m)", value: v, range: [v * 0.95, v * 1.05] },
        reveal: M("3{,}5 \\cdot 12 \\cdot " + Y + " = " + N(3.5 * 12 * Y)) + " mm, soit " + M(N(v)) + " m. En vrai, un ongle très long se casse ou s'enroule bien avant : les records du monde dépassent rarement un mètre par ongle." };
    } });
  add({ key: "airclasse", fam: "fermi", uses: ["vol"], outil: "le volume d'un pavé et la masse volumique : masse = volume × masse volumique (air : environ 1,2 kg par m³).",
    make() {
      const [L, l] = pk([[8, 7], [9, 6], [10, 8], [7, 6]]), h = 3, V = L * l * h, v = r6(1.2 * V);
      return { titre: "Le poids de l'air", q: "Ta salle de classe mesure " + M(L + "\\ \\text{m} \\times " + l + "\\ \\text{m}") + ", avec " + M("3\\ \\text{m}") + " de hauteur. Un mètre cube d'air a une masse d'environ " + M("1{,}2\\ \\text{kg}") + ".",
        bet: { q: "L'air de la classe a une masse d'environ…", choices: ["moins de 1 kg", "à peu près celle d'un élève", "celle de trois élèves ou plus"], good: 2 },
        calc: { label: "Masse de l'air de la classe (en kg)", value: v, range: [v * 0.95, v * 1.05] },
        reveal: "Volume : " + M(L + " \\cdot " + l + " \\cdot 3 = " + V) + " m³. Masse : " + M(N(V) + " \\cdot 1{,}2 = " + N(v)) + " kg, autant que trois ou quatre élèves ! On ne la sent pas, car l'air pousse de tous les côtés à la fois." };
    } });
  add({ key: "sirop", fam: "quotidien", uses: ["prop"], outil: "les proportions : « 1 volume pour k volumes » fait 1 part sur (k + 1) parts au total.",
    make() {
      const k = pk([5, 6, 7, 9]), V = pk([1.5, 2, 3]), v = Math.round((1000 * V) / (k + 1)) / 10;
      return { titre: "Le sirop bien dosé", q: "Sur la bouteille de sirop : « 1 volume de sirop pour " + k + " volumes d'eau ». Tu prépares une carafe de " + M(N(V) + "\\ \\text{L}") + " de boisson.",
        bet: { q: "Quelle fraction de la carafe est du sirop ?", choices: ["un " + ["", "", "", "", "", "cinquième", "sixième", "septième", "", "neuvième"][k], "un " + ["", "", "", "", "", "", "sixième", "septième", "huitième", "", "dixième"][k + 1], "on ne peut pas savoir"], good: 1 },
        calc: { label: "Sirop à verser (en cl, au dixième)", value: v, round: 0.1 },
        reveal: "1 part de sirop et " + k + " parts d'eau : " + (k + 1) + " parts en tout. Une part : " + M(N(V * 100) + " \\div " + (k + 1) + " \\approx " + N(v)) + " cl de sirop, et le reste d'eau. Le piège : diviser par " + k + " au lieu de " + (k + 1) + "." };
    } });
  add({ key: "pointure", fam: "quotidien", uses: ["affine"], outil: "les fonctions affines : pointure = 1,5 × (longueur du pied + 1,5) ; quand le pied grandit de 1 cm, la pointure augmente de 1,5.",
    make() {
      const L = pk([22, 23, 24, 25, 26, 27, 28]), v = 1.5 * (L + 1.5);
      return { titre: "D'où vient la pointure ?", q: "En Europe, la pointure se compte en « points de Paris » de " + M("\\frac{2}{3}\\ \\text{cm}") + ". Une formule courante : pointure " + M("= 1{,}5 \\cdot (L + 1{,}5)") + ", où " + M("L") + " est la longueur du pied en cm (on ajoute un peu de place pour les orteils).",
        bet: { q: "Si ton pied s'allonge de 2 cm, ta pointure augmente de…", choices: ["2", "3", "4"], good: 1 },
        calc: { label: "Pointure calculée pour un pied de " + L + " cm (au centième)", value: v, round: 0.01 },
        reveal: M("1{,}5 \\cdot (" + L + " + 1{,}5) = 1{,}5 \\cdot " + N(L + 1.5) + " = " + N(v)) + ", soit une pointure d'environ " + Math.round(v) + ". C'est une fonction affine de pente 1,5 : 2 cm de plus donnent " + M("2 \\cdot 1{,}5 = 3") + " pointures de plus (un point de Paris vaut 2/3 cm, donc 3 points pour 2 cm)." };
    } });
  add({ key: "canette", fam: "quotidien", uses: ["vol"], outil: "le volume du cylindre, V = π × r² × h (1 cm³ = 1 mL).",
    make() {
      const [d, h, c] = pk([[6.6, 11.5, 330], [5.8, 14.6, 330], [6.6, 16.8, 500]]), v = Math.round(Math.PI * (d / 2) ** 2 * h);
      return { titre: "Que contient vraiment une canette ?", q: "Une canette de " + M(c + "\\ \\text{mL}") + " a la forme d'un cylindre d'environ " + M(N(d) + "\\ \\text{cm}") + " de diamètre et " + M(N(h) + "\\ \\text{cm}") + " de hauteur.",
        bet: { q: "Le cylindre de ces dimensions peut contenir…", choices: ["exactement " + c + " mL", "nettement plus que " + c + " mL", "moins de " + c + " mL"], good: 1 },
        calc: { label: "Volume du cylindre (en cm³, à l'unité)", value: v, round: 1 },
        reveal: "Rayon : " + M(N(d / 2)) + " cm. " + M("V = \\pi \\cdot " + N(d / 2) + "^2 \\cdot " + N(h) + " \\approx " + N(v)) + " cm³, soit " + M(N(v)) + " mL. La vraie canette contient moins : ses bords sont arrondis et rétrécis en haut et en bas, et on laisse un peu d'air pour la mousse." };
    } });
  add({ key: "entrees", fam: "quotidien", uses: ["sys2"], outil: "un système de deux équations : une pour le nombre de personnes, une pour le montant payé.",
    make() {
      const [a, b] = pk([[16, 10], [15, 9], [18, 12], [14, 8]]); let x, y; do { x = R.int(2, 12); y = R.int(2, 12); } while (x === y);
      const n = x + y, S = a * x + b * y;
      return { titre: "Combien d'adultes au cinéma ?", q: "Au cinéma, une place adulte coûte " + chf(a) + " et une place enfant " + chf(b) + ". Un groupe de " + n + " personnes paie " + chf(S) + " en tout.",
        bet: { q: "Dans ce groupe, il y a…", choices: ["plus d'adultes que d'enfants", "plus d'enfants que d'adultes"], good: x > y ? 0 : 1 },
        calc: { label: "Nombre d'adultes dans le groupe", value: x },
        reveal: M("\\begin{cases} x + y = " + n + " \\\\ " + a + "x + " + b + "y = " + N(S) + " \\end{cases}") + ". On remplace " + M("y = " + n + " - x") + " : " + M(a + "x + " + b + "(" + n + " - x) = " + N(S)) + ", donc " + M((a - b) + "x = " + N(S - b * n)) + " et " + M("x = " + x) + " adultes, " + y + " enfants. Astuce : si tous étaient des enfants, on paierait " + chf(b * n) + " ; chaque adulte ajoute " + chf(a - b) + "." };
    } });
  add({ key: "riviere", fam: "quotidien", uses: ["thales"], outil: "le théorème de Thalès : deux triangles emboîtés ont des côtés proportionnels.",
    make() {
      const a = pk([30, 40, 60, 80]), b = pk([5, 10]), c = pk([4, 6, 8]), v = (a * c) / b;
      return { titre: "Mesurer une rivière sans la traverser", q: "En face de toi, un arbre A sur l'autre rive. Tu plantes un piquet B au bord de l'eau, juste en face de l'arbre, puis tu longes la rive sur " + M(a + "\\ \\text{m}") + " jusqu'à un piquet C, et encore " + M(b + "\\ \\text{m}") + " jusqu'à un point D. De D, tu t'éloignes de la rivière perpendiculairement, jusqu'au point E où le piquet C cache l'arbre : " + M("DE = " + c + "\\ \\text{m}") + ".",
        bet: { q: "Peut-on calculer la largeur AB de la rivière avec ces seules mesures ?", choices: ["Non, il faut traverser", "Oui, avec des triangles semblables", "Seulement avec un GPS"], good: 1 },
        calc: { label: "Largeur AB de la rivière (en m)", value: v },
        reveal: "Les triangles ABC et EDC sont semblables (angles droits en B et D, angles opposés en C) : " + M("\\frac{AB}{DE} = \\frac{BC}{DC}") + ", donc " + M("AB = " + c + " \\cdot \\frac{" + a + "}{" + b + "} = " + N(v)) + " m. Les arpenteurs utilisaient ce genre de méthode bien avant les instruments modernes." };
    } });
  add({ key: "cerfvolant", fam: "quotidien", uses: ["trigo"], outil: "la trigonométrie : hauteur = longueur de la ficelle × sinus de l'angle avec le sol.",
    make() {
      const L = pk([30, 50, 80, 100]), a = pk([35, 40, 50, 55, 65]), v = Math.round(10 * L * Math.sin((a * Math.PI) / 180)) / 10;
      return { titre: "À quelle hauteur vole le cerf-volant ?", q: "La ficelle de ton cerf-volant, bien tendue, mesure " + M(L + "\\ \\text{m}") + " et fait un angle de " + M(a + "°") + " avec le sol.",
        bet: { q: "Avec 50 m de ficelle tendue à 30°, le cerf-volant est à combien de mètres au-dessus de ta main ?", choices: ["50 m", "25 m", "40 m"], good: 1 },
        calc: { label: "Hauteur au-dessus de ta main (en m, au dixième)", value: v, round: 0.1 },
        reveal: "La ficelle est l'hypoténuse : " + M("h = " + L + " \\cdot \\sin " + a + "° \\approx " + N(v)) + " m. Et à 30° : " + M("\\sin 30° = 0{,}5") + ", donc exactement la moitié de la ficelle, 25 m. (En vrai, la ficelle s'incurve un peu : le cerf-volant est un peu plus bas.)" };
    } });
  add({ key: "location", fam: "quotidien", uses: ["eq1"], outil: "une équation du 1er degré : on cherche la durée pour laquelle les deux tarifs coûtent autant, puis on compare.",
    make() {
      let f, p, q; do { f = pk([10, 12, 15, 20, 24]); p = pk([2, 3]); q = p + pk([2, 3, 4, 5]); } while (f % (q - p) !== 0 || f / (q - p) < 2);
      const h = f / (q - p), d = pk([2, 8]), good = d < h ? 1 : 0;
      return { titre: "Louer un vélo", q: "Deux loueurs de vélos : le A demande " + chf(f) + " de frais fixes, puis " + chf(p) + " par heure ; le B ne demande pas de frais fixes, mais " + chf(q) + " par heure.",
        bet: { q: "Pour une balade de " + d + " heures, lequel est le moins cher ?", choices: ["le loueur A", "le loueur B"], good },
        calc: { label: "Pour combien d'heures les deux tarifs coûtent-ils autant ?", value: h },
        reveal: M(f + " + " + p + "x = " + q + "x") + ", donc " + M((q - p) + "x = " + f) + " et " + M("x = " + h) + " heures. En dessous de " + h + " h, le B est moins cher ; au-delà, le A gagne. Pour " + d + " h : A coûte " + chf(f + p * d) + ", B coûte " + chf(q * d) + "." };
    } });
  add({ key: "ages", fam: "enigme", uses: ["eq1"], outil: "une équation du 1er degré : on écrit les deux âges dans n années et on traduit la phrase.",
    make() {
      const [k, m] = pk([[4, 3], [3, 2], [5, 3]]); let c; do { c = pk([4, 6, 8, 10, 12]); } while (((k - m) * c) % (m - 1) !== 0);
      const n = ((k - m) * c) / (m - 1);
      return { titre: "L'âge de l'enfant", q: "Aujourd'hui, une mère a " + k + " fois l'âge de son enfant. Dans " + n + " ans, elle n'aura plus que " + m + " fois son âge.",
        bet: { q: "Avec les années, le rapport « âge de la mère ÷ âge de l'enfant »…", choices: ["augmente", "diminue", "reste le même"], good: 1 },
        calc: { label: "Quel âge a l'enfant aujourd'hui ?", value: c },
        reveal: "Enfant : x ans, mère : " + k + "x. Dans " + n + " ans : " + M(k + "x + " + n + " = " + m + "(x + " + n + ")") + ", donc " + M(k + "x + " + n + " = " + m + "x + " + m * n) + " et " + M("x = " + c) + ". La mère a " + k * c + " ans. L'écart d'âge reste fixe (" + (k - 1) * c + " ans), donc le rapport des âges diminue et se rapproche de 1." };
    } });
  add({ key: "chemins", fam: "enigme", uses: [], outil: "le dénombrement : le nombre de chemins vers un carrefour est la somme des chemins vers les deux carrefours d'avant (comme dans le triangle de Pascal).",
    make() {
      let m, n; do { m = R.int(2, 5); n = R.int(2, 5); } while (m === 3 && n === 3);
      const C = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = (r * (a - b + i)) / i; return r; }, v = C(m + n, m);
      return { titre: "Les plus courts chemins", q: "Un quartier forme un quadrillage de " + m + " pâtés de maisons vers l'est et " + n + " vers le nord. Tu vas du coin sud-ouest au coin nord-est en n'allant que vers l'est ou vers le nord.",
        bet: { q: "Dans un quadrillage de 3 × 3 pâtés, combien de chemins les plus courts ?", choices: ["9", "20", "27"], good: 1 },
        calc: { label: "Nombre de plus courts chemins pour " + m + " × " + n + " pâtés", value: v },
        reveal: "Chaque chemin compte " + (m + n) + " déplacements, dont " + m + " vers l'est : il suffit de choisir lesquels. En écrivant à chaque carrefour la somme des nombres du carrefour au sud et de celui à l'ouest, on obtient " + M(N(v)) + ". Pour 3 × 3, on trouve 20." };
    } });
  add({ key: "dernierchiffre", fam: "enigme", uses: ["puiss"], outil: "les puissances : les derniers chiffres des puissances successives se répètent en cycle (ici de longueur 4 au plus).",
    make() {
      let a, n, v; do { a = pk([2, 3, 7, 8]); n = R.int(20, 2026); const cyc = [1, 2, 3, 4].map((e) => a ** e % 10); v = cyc[(n - 1) % 4]; } while (v === 1);
      const cyc = [1, 2, 3, 4].map((e) => a ** e % 10);
      return { titre: "Le dernier chiffre", q: "Le nombre " + M(a + "^{" + n + "}") + " a des centaines de chiffres. On cherche seulement son dernier chiffre.",
        bet: { q: "Pour le trouver, faut-il calculer tout le nombre ?", choices: ["Oui, c'est obligatoire", "Non : les derniers chiffres se répètent"], good: 1 },
        calc: { label: "Dernier chiffre de " + a + "^" + n, value: v },
        reveal: "Derniers chiffres de " + M(a + "^1, " + a + "^2, " + a + "^3, " + a + "^4") + " : " + cyc.join(", ") + ", puis le cycle recommence. " + M(n + " = 4 \\cdot " + Math.floor((n - 1) / 4) + " + " + (((n - 1) % 4) + 1)) + " : le dernier chiffre est le " + (((n - 1) % 4) + 1) + "<sup>e</sup> du cycle, " + v + "." };
    } });
  add({ key: "diagonales", fam: "enigme", uses: [], outil: "le dénombrement : chaque sommet est relié à n − 3 autres par une diagonale, et chaque diagonale est comptée deux fois.",
    make() {
      const n = pk([6, 7, 8, 9, 10, 12, 15]), v = (n * (n - 3)) / 2;
      return { titre: "Combien de diagonales ?", q: "Un polygone convexe a " + n + " côtés. Une diagonale relie deux sommets qui ne sont pas voisins.",
        bet: { q: "Un polygone à 20 côtés a combien de diagonales ?", choices: ["40", "170", "400"], good: 1 },
        calc: { label: "Nombre de diagonales du polygone à " + n + " côtés", value: v },
        reveal: "Depuis chaque sommet, on peut tracer une diagonale vers tous les sommets sauf lui-même et ses deux voisins : " + (n - 3) + " diagonales. " + M("\\frac{" + n + " \\cdot " + (n - 3) + "}{2} = " + v) + " (on divise par 2, car chaque diagonale a deux bouts). Pour 20 côtés : " + M("\\frac{20 \\cdot 17}{2} = 170") + "." };
    } });
  // ===================== 06.12 soir (agent /contenu, lot 3 de trésors : arnaques, paradoxes, estimations, énigmes) =====================
  // Sources : Swiss Loto (Loterie Romande : 6 numéros sur 42 + numéro chance sur 6, 1 chance sur 31'474'716) ; systèmes pyramidaux
  // (SEC, Investor Alert « Beware of Pyramid Schemes », 2013) ; eau du robinet en Suisse ≈ 2 CHF le m³ (SSIGE, statistiques de
  // l'eau) ; perte de poids raisonnable 0,5 à 1 kg par semaine (Société suisse de nutrition) ; camembert à 193 % (Fox News,
  // novembre 2009, intentions de vote 2012) ; paradoxe des boîtes (J. Bertrand, Calcul des probabilités, 1889) ; dés non
  // transitifs (B. Efron, M. Gardner, Scientific American, décembre 1970) ; « l'autre file avance plus vite » (R. Matthews,
  // Scientific American, avril 1997) ; Lune : diamètre 3'474 km, distance moyenne 384'400 km ; Soleil : diamètre 1'392'700 km,
  // distance 149'600'000 km (NASA, fiches planétaires) ; ancêtres et effondrement des lignées (pedigree collapse ; population
  // mondiale vers l'an 1200 ≈ 400 millions, ONU) ; carré manquant (P. Curry, 1953 ; M. Gardner, Mathematics, Magic and Mystery,
  // 1956) ; échelles des modèles réduits H0 1:87, N 1:160, 0 1:45 (normes NEM 010) ; Re 460 CFF : 18,5 m, 84 t ; Everest
  // 8'848,86 m (mesure Chine–Népal 2020), diamètre terrestre 12'742 km, boule de billard 57,15 mm (WPA) ; bactéries et cellules
  // humaines 3,8·10^13 et 3,0·10^13 (R. Sender, S. Fuchs, R. Milo, PLoS Biology, 2016 ; l'ancien « 10 pour 1 » vient de
  // T. Luckey, 1972) ; tour de Pise 56 m, 5,5° en 1990 et 3,97° après les travaux de 1990–2001 (Opera della Primaziale Pisana) ;
  // église de Suurhusen 27,37 m, 5,19° (Guinness, 2007) ; méthode du pouce (rapport bras / écart des yeux ≈ 10, manuels
  // d'orientation) ; population mondiale 8,1 milliards (ONU, 2024) ; canton de Vaud 3'212 km², Suisse 41'285 km² (OFS) ;
  // précipitations moyennes en Suisse ≈ 1'400 mm par an (OFEV / MétéoSuisse) ; Wikipédia en français ≈ 2,6 millions d'articles
  // (2024) ; masse volumique de la neige 100 (fraîche) à 400 kg/m³ (mouillée) (SLF) ; noyau ≈ 100'000 fois plus petit que
  // l'atome (CERN, ordres de grandeur) ; loup, chèvre et chou (Alcuin d'York, Propositiones ad acuendos juvenes, vers 800) ;
  // jeu des bâtonnets (Fort Boyard ; C. Bouton, Nim, 1901) ; casiers (problème classique des 100 casiers) ; poisson (énigme
  // classique de Sam Loyd, Cyclopedia of Puzzles, 1914).

  // ---- Vrai ou arnaque ? ----
  add({ key: "pyramide", sys: "CH", fam: "arnaque", uses: ["puiss"], outil: "les puissances : à chaque niveau, le nombre de recrues est multiplié par le même nombre.",
    make() {
      const k = pk([3, 4, 5, 6]); let n = 1; while (k ** n <= 8.1e9) n++;
      return { titre: "Gagne de l'argent en recrutant", q: "Un message promet : « Paie 100 CHF pour entrer, puis recrute " + k + " personnes qui paient aussi : tu récupères leur argent. Elles en recrutent " + k + " chacune, et ainsi de suite. Tout le monde gagne ! » Le fondateur recrute les " + k + " premières (niveau 1), qui en recrutent " + k * k + " (niveau 2)…",
        bet: { q: "Ce système peut-il durer longtemps ?", choices: ["Oui, s'il y a assez de motivés", "Non : il manque très vite de monde", "Oui, c'est le principe d'une entreprise"], good: 1 },
        calc: { label: "À quel niveau faudrait-il plus de nouveaux membres qu'il n'y a d'humains sur Terre (8,1 milliards) ?", value: n },
        reveal: "Le niveau " + M("n") + " compte " + M(k + "^n") + " nouveaux membres. " + M(k + "^{" + (n - 1) + "} \\approx " + N(+(k ** (n - 1) / 1e9).toFixed(1)) + "\\ \\text{milliards}") + ", mais " + M(k + "^{" + n + "} \\approx " + N(+(k ** n / 1e9).toFixed(1)) + "\\ \\text{milliards}") + " : au niveau " + n + ", il faudrait plus que l'humanité entière. Bien avant, plus personne ne peut être recruté, et les derniers entrés (la grande majorité) perdent leur argent. C'est pour cela que ces systèmes « pyramidaux » sont interdits en Suisse." };
    } });
  add({ key: "lotto", fam: "arnaque", sys: "CH", uses: ["proba", "sci"], outil: "les probabilités : une chance sur 31'474'716, même jouée chaque semaine, reste minuscule.",
    make() {
      const t = pk([1, 2, 4, 10]), v = Math.round(31474716 / (104 * t) / 1000) * 1000;
      return { titre: "Le système pour gagner au loto", q: "Au Swiss Loto, on coche 6 numéros sur 42 et un numéro chance sur 6. Le gros lot : une chance sur " + M("31\\text{'}474\\text{'}716") + " par grille. Un site vend une « méthode » : jouer " + (t === 1 ? "une grille" : t + " grilles") + " à chaque tirage, sans jamais abandonner. Il y a deux tirages par semaine (mercredi et samedi), donc 104 par an.",
        bet: { q: "En jouant ainsi, combien de temps faut-il attendre en moyenne pour gagner le gros lot une fois ?", choices: ["Quelques années", "Quelques siècles", "Des dizaines de milliers d'années, ou plus"], good: 2 },
        calc: { label: "Nombre moyen d'années (au millier près)", value: v, round: 1000 },
        reveal: "Par an : " + M("104 \\cdot " + t + " = " + 104 * t) + " grilles. En moyenne, il faut jouer " + M("31\\text{'}474\\text{'}716") + " grilles, donc " + M("31\\text{'}474\\text{'}716 \\div " + 104 * t + " \\approx " + N(v)) + " ans. Aucune méthode ne change la probabilité d'un tirage au hasard : chaque grille a exactement la même chance." };
    } });
  add({ key: "eaurobinet", sys: "CH", fam: "arnaque", uses: ["prop"], outil: "la proportionnalité : ramener deux prix à la même quantité (le mètre cube) pour les comparer.",
    make() {
      const P = pk([0.6, 0.8, 0.95, 1.2]), vol = pk([1.5, 0.5]), perM3 = (P / vol) * 1000, v = Math.round(perM3 / 2 / 10) * 10;
      return { titre: "L'eau « bon marché »", q: "Une bouteille d'eau de " + M(N(vol) + "\\ \\text{L}") + " coûte " + chf(P) + " au magasin. En Suisse, l'eau du robinet, contrôlée et potable, coûte environ " + chf(2) + " le mètre cube (" + M("1\\text{'}000\\ \\text{L}") + ").",
        bet: { q: "L'eau en bouteille est plus chère que celle du robinet…", choices: ["d'environ 2 fois", "d'environ 20 fois", "de plusieurs centaines de fois"], good: 2 },
        calc: { label: "Combien de fois plus chère ? (à la dizaine près)", value: v, round: 10 },
        reveal: "Pour " + M("1\\text{'}000\\ \\text{L}") + ", il faut " + M("1\\text{'}000 \\div " + N(vol) + " = " + N(1000 / vol)) + " bouteilles, soit " + M(N(1000 / vol) + " \\cdot " + N(P, 2) + " = " + N(perM3, 0)) + " CHF. " + M(N(perM3, 0) + " \\div 2 \\approx " + N(v)) + " : la bouteille coûte des centaines de fois plus cher, pour une eau du même ordre de qualité." };
    } });
  add({ key: "regime", fam: "arnaque", uses: ["prop"], outil: "la proportionnalité… qui ne marche pas toujours : prolonger un résultat d'une semaine sur toute une année donne une absurdité.",
    make() {
      const x = pk([2, 3, 4, 5]), v = 52 * x;
      return { titre: "Le régime miracle", q: "Une publicité : « Avec notre tisane, Léo a perdu " + M(x + "\\ \\text{kg}") + " la première semaine ! Imaginez sur un an ! »",
        bet: { q: "Si Léo continuait au même rythme pendant un an, que se passerait-il ?", choices: ["Il serait mince", "Il aurait perdu plus que son propre poids", "Il aurait perdu une dizaine de kilos"], good: 1 },
        calc: { label: "Kilos perdus en 52 semaines au même rythme", value: v },
        reveal: M("52 \\cdot " + x + " = " + v) + " kg : plus que le poids d'un adulte (environ 70 kg). Le rythme de la première semaine ne se prolonge pas : on perd surtout de l'eau au début. Une perte raisonnable, c'est 0,5 à 1 kg par semaine. Prolonger une tendance courte sur une longue durée, c'est un piège classique des publicités." };
    } });
  add({ key: "annonce", fam: "arnaque", uses: ["echelle"], outil: "l'échelle : les longueurs sont multipliées par le facteur d'échelle, l'aire par son carré.",
    make() {
      let a, b, s, A; do { s = pk([50, 100]); const Lr = R.int(30, 50) / 10, lr = R.int(25, 40) / 10; a = (Lr * 100) / s; b = (lr * 100) / s; A = r6(Lr * lr); } while (A < 8 || A > 15);
      const ann = pk([20, 22, 25]);
      return { titre: "La chambre de l'annonce", q: "Annonce d'appartement : « Grande chambre de " + M(ann + "\\ \\text{m}^2") + " ». Sur le plan joint, à l'échelle " + M("1\\,:\\," + s) + ", la chambre est un rectangle de " + M(N(a) + "\\ \\text{cm}") + " sur " + M(N(b) + "\\ \\text{cm}") + ".",
        bet: { q: "L'annonce dit-elle vrai ?", choices: ["Oui, à peu près", "Non : la chambre est bien plus petite", "Non : elle est plus grande"], good: 1 },
        calc: { label: "Aire réelle de la chambre (en m²)", value: r6(A), round: 0.01 },
        reveal: "Échelle " + M("1\\,:\\," + s) + " : " + M("1\\ \\text{cm}") + " sur le plan = " + M(s + "\\ \\text{cm}") + " en vrai. Dimensions : " + M(N(a * s / 100) + "\\ \\text{m}") + " sur " + M(N(b * s / 100) + "\\ \\text{m}") + ", aire " + M(N(a * s / 100) + " \\cdot " + N(b * s / 100) + " = " + N(A)) + " m², loin des " + ann + " m² annoncés. Le plan à l'échelle est le meilleur moyen de vérifier une annonce." };
    } });
  add({ key: "portion", fam: "arnaque", uses: ["prop"], outil: "la proportionnalité : une valeur « par portion » dépend de la taille de la portion choisie par le fabricant.",
    make() {
      const s = pk([22, 25, 28, 32, 35]), por = pk([25, 30]), bol = pk([60, 75, 90]), v = r6((s * bol) / 100);
      const obj = pk(["céréales du petit-déjeuner", "granola", "flocons au chocolat"]);
      return { titre: "Le sucre « par portion »", q: "Sur un paquet de " + obj + " : « Seulement " + M(N((s * por) / 100) + "\\ \\text{g}") + " de sucre par portion ! » En petit : portion de " + M(por + "\\ \\text{g}") + ", " + M(s + "\\ \\text{g}") + " de sucre pour " + M("100\\ \\text{g}") + ". Ton bol du matin en contient " + M(bol + "\\ \\text{g}") + ".",
        bet: { q: "Dans ton bol, il y a…", choices: ["autant de sucre que l'étiquette", "deux à quatre fois plus", "moins, car tu ajoutes du lait"], good: 1 },
        calc: { label: "Sucre dans ton bol (en g)", value: v, round: 0.1 },
        reveal: M(s + "\\ \\text{g}") + " pour " + M("100\\ \\text{g}") + ", donc " + M(N(s / 100) + "\\ \\text{g}") + " par gramme : " + M(bol + " \\cdot " + N(s / 100) + " = " + N(v)) + " g, soit " + N(bol / por, 1).replace("{,}", ",") + " fois la « portion ». Une portion petite rend les chiffres rassurants ; compare toujours les valeurs pour 100 g." };
    } });
  add({ key: "menu", fam: "arnaque", uses: ["sys2"], outil: "un système de deux équations : additionner les deux tickets donne directement le prix d'un burger et d'une boisson.",
    make() {
      const b = pk([8.5, 9, 9.5, 10, 11.5, 12]), d = pk([3.5, 4, 4.5, 5]);
      const P1 = 2 * b + d, P2 = b + 2 * d, menu = r6(b + d + pk([0.5, 1, 1.5])), v = r6(b + d);
      return { titre: "Le menu « avantageux »", q: "Au snack, Ana paie " + chf(P1) + " pour 2 burgers et 1 boisson ; Malik paie " + chf(P2) + " pour 1 burger et 2 boissons. Le panneau dit : « Menu burger + boisson : " + chf(menu) + ", profitez-en ! »",
        bet: { q: "Le menu est-il une bonne affaire ?", choices: ["Oui, un menu est toujours moins cher", "Non, il coûte plus que les deux à part", "On ne peut pas savoir"], good: 1 },
        calc: { label: "Prix d'un burger et d'une boisson achetés séparément (en CHF)", value: v, round: 0.01 },
        reveal: "Avec " + M("b") + " le burger et " + M("d") + " la boisson : " + M("\\begin{cases} 2b + d = " + N(P1) + " \\\\ b + 2d = " + N(P2) + " \\end{cases}") + ". On additionne : " + M("3b + 3d = " + N(P1 + P2)) + ", donc " + M("b + d = " + N(v)) + " CHF (burger " + chf(b) + ", boisson " + chf(d) + "). Le « menu » coûte " + chf(r6(menu - v)) + " de plus !" };
    } });
  add({ key: "camembert", fam: "arnaque", uses: ["diagr"], outil: "les diagrammes circulaires : les parts d'un camembert représentent un tout, elles totalisent 100 %.",
    make() {
      const p = [R.int(55, 72), R.int(50, 68), R.int(45, 63)], v = p[0] + p[1] + p[2], th = pk([["candidats", "Qui voteriez-vous ?"], ["sports préférés", "Ton sport préféré"], ["destinations", "Où partir en vacances ?"]]);
      return { titre: "Le camembert de la télé", q: "Une chaîne de télévision montre un diagramme circulaire « " + th[1] + " » avec trois parts : " + pc(p[0]) + ", " + pc(p[1]) + " et " + pc(p[2]) + ". (En 2009, une chaîne américaine a vraiment diffusé un camembert de ce genre.)",
        bet: { q: "Ce diagramme est-il possible ?", choices: ["Oui", "Non", "Oui, si les gens votent plusieurs fois"], good: 1 },
        calc: { label: "Total des parts du camembert (en %)", value: v },
        reveal: M(p[0] + " + " + p[1] + " + " + p[2] + " = " + v) + " % : un camembert représente un tout, ses parts font " + pc(100) + ". Ici, les personnes interrogées pouvaient sans doute donner plusieurs réponses : il fallait un diagramme en barres, pas un camembert." };
    } });

  // ---- Ton intuition te trompe ? ----
  add({ key: "tiroirs", fam: "paradoxe", uses: ["proba"], outil: "les probabilités conditionnelles : on compte les faces dorées possibles, pas les boîtes.",
    make() {
      const k = pk([1, 2, 3]), num = 2 * k, den = 2 * k + 1, v = Math.round((1000 * num) / den) / 10;
      return { titre: "Les boîtes à pièces", q: "Il y a " + (k + 2) + " boîtes fermées : " + (k === 1 ? "une contient deux pièces d'or" : k + " contiennent chacune deux pièces d'or") + ", une contient deux pièces d'argent, une contient une pièce d'or et une d'argent. Tu choisis une boîte au hasard et tu en tires une pièce au hasard : elle est en or.",
        bet: { q: "Quelle est la probabilité que l'autre pièce de la boîte soit aussi en or ?", choices: ["Une chance sur deux", "Plus d'une chance sur deux", "Moins d'une chance sur deux"], good: 1 },
        calc: { label: "Probabilité que l'autre pièce soit en or (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Il y a " + den + " pièces d'or en tout, chacune aussi probable d'être tirée. " + num + " d'entre elles sont dans une boîte « or-or » : " + M("\\frac{" + num + "}{" + den + "} \\approx " + N(v)) + " %. L'intuition « une chance sur deux » compte les boîtes, alors qu'il faut compter les pièces (J. Bertrand, 1889)." };
    } });
  add({ key: "efron", fam: "paradoxe", uses: ["proba"], outil: "les probabilités : on compte les cas favorables dans le tableau de toutes les paires de faces.",
    make() {
      const D = { A: [4, 4, 4, 4, 0, 0], B: [3, 3, 3, 3, 3, 3], C: [6, 6, 2, 2, 2, 2], D: [5, 5, 5, 1, 1, 1] };
      const [x, y] = pk([["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]]);
      let w = 0; for (const a of D[x]) for (const b of D[y]) if (a > b) w++;
      const v = Math.round((1000 * w) / 36) / 10, f = (s) => s.join(", ");
      return { titre: "Les dés de Bradley Efron", q: "Quatre dés spéciaux : A (" + f(D.A) + "), B (" + f(D.B) + "), C (" + f(D.C) + "), D (" + f(D.D) + "). Deux joueurs lancent chacun un dé, le plus grand nombre gagne. A bat B, B bat C, C bat D…",
        bet: { q: "Alors le dé D perd-il forcément contre le dé A ?", choices: ["Oui : A est le meilleur", "Non : D bat A le plus souvent", "Ils sont à égalité"], good: 1 },
        calc: { label: "Probabilité que le dé " + x + " batte le dé " + y + " (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Sur les " + M("6 \\cdot 6 = 36") + " paires de faces, " + x + " gagne dans " + w + " cas : " + M("\\frac{" + w + "}{36} \\approx " + N(v)) + " %. Chaque dé bat le suivant avec une probabilité de 2 sur 3, et D bat A : il n'y a pas de « meilleur dé ». Choisis toujours ton dé après ton adversaire !" };
    } });
  add({ key: "fileacote", fam: "paradoxe", uses: ["proba"], outil: "les probabilités : une file parmi n est la plus rapide avec une probabilité de 1 sur n.",
    make() {
      const n = pk([3, 4, 5, 6]), v = Math.round((1000 * (n - 1)) / n) / 10, lieu = pk(["à la caisse du supermarché", "au péage de l'autoroute", "au guichet de la gare", "au contrôle de l'aéroport"]);
      return { titre: "L'autre file avance toujours plus vite", q: "Tu attends " + lieu + " : il y a " + n + " files à peu près pareilles, et tu en choisis une. Tu as l'impression que c'est toujours une autre file qui avance le plus vite.",
        bet: { q: "Est-ce de la malchance ?", choices: ["Oui, la loi de l'embêtement maximum", "Non : c'est le plus probable", "Non : ta file est la plus rapide une fois sur deux"], good: 1 },
        calc: { label: "Probabilité qu'une AUTRE file soit la plus rapide (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Chaque file a la même chance d'être la plus rapide : la tienne l'est avec une probabilité " + M("\\frac{1}{" + n + "}") + ". Une autre l'est donc avec " + M("\\frac{" + (n - 1) + "}{" + n + "} \\approx " + N(v)) + " %. Ce n'est pas de la malchance : c'est le plus probable (R. Matthews, 1997)." };
    } });
  add({ key: "lunepois", fam: "paradoxe", uses: ["thales"], outil: "le théorème de Thalès : l'objet qui cache la Lune et la Lune elle-même sont dans le même rapport que leurs distances à ton œil.",
    make() {
      const L = pk([55, 60, 65, 70]), v = Math.round((L * 10 * 3474) / 384400 * 10) / 10;
      return { titre: "Cacher la pleine lune", q: "La Lune a un diamètre de " + M("3\\text{'}474\\ \\text{km}") + " et se trouve à environ " + M("384\\text{'}400\\ \\text{km}") + ". Tu tends le bras : un objet tenu à " + M(L + "\\ \\text{cm}") + " de ton œil peut la cacher exactement.",
        bet: { q: "Que faut-il tenir au bout de ton bras pour cacher la pleine lune ?", choices: ["Une assiette", "Une grosse pièce de monnaie", "Un petit pois"], good: 2 },
        calc: { label: "Diamètre de l'objet (en mm, au dixième)", value: v, round: 0.1 },
        reveal: "Les rayons qui partent de ton œil forment deux triangles emboîtés : " + M("\\frac{d}{3\\text{'}474\\ \\text{km}} = \\frac{" + L * 10 + "\\ \\text{mm}}{384\\text{'}400\\ \\text{km}}") + ". " + M("d = " + L * 10 + " \\cdot \\frac{3\\text{'}474}{384\\text{'}400} \\approx " + N(v)) + " mm : un petit pois suffit. La Lune paraît énorme à l'horizon, mais c'est une illusion du cerveau." };
    } });
  add({ key: "eclipse", fam: "paradoxe", uses: ["thales"], outil: "le théorème de Thalès : deux objets de même taille apparente ont un rapport de tailles égal au rapport de leurs distances.",
    make() {
      const which = pk(["d", "D"]), v = which === "d" ? Math.round(1392700 / 3474) : Math.round(149600000 / 384400);
      return { titre: "La coïncidence de l'éclipse", q: "Lors d'une éclipse totale, la Lune cache juste le Soleil. Lune : diamètre " + M("3\\text{'}474\\ \\text{km}") + ", distance " + M("384\\text{'}400\\ \\text{km}") + ". Soleil : diamètre " + M("1\\text{'}392\\text{'}700\\ \\text{km}") + ", distance " + M("149\\text{'}600\\text{'}000\\ \\text{km}") + ".",
        bet: { q: "Le Soleil est combien de fois plus grand que la Lune ?", choices: ["environ 4 fois", "environ 40 fois", "environ 400 fois"], good: 2 },
        calc: { label: which === "d" ? "Rapport des diamètres Soleil / Lune (à l'unité)" : "Rapport des distances Soleil / Lune (à l'unité)", value: v, round: 1 },
        reveal: "Diamètres : " + M("1\\text{'}392\\text{'}700 \\div 3\\text{'}474 \\approx 401") + ". Distances : " + M("149\\text{'}600\\text{'}000 \\div 384\\text{'}400 \\approx 389") + ". Le Soleil est environ 400 fois plus grand, mais aussi environ 400 fois plus loin : par Thalès, ils paraissent de la même taille. Une coïncidence : la Lune s'éloigne de 3,8 cm par an, et dans quelques centaines de millions d'années, plus d'éclipse totale." };
    } });
  add({ key: "ancetres", fam: "paradoxe", uses: ["puiss"], outil: "les puissances de 2 : 2 parents, 4 grands-parents, 8 arrière-grands-parents… le nombre double à chaque génération.",
    make() {
      const g = pk([25, 30, 32, 33]), v = Math.round(2 ** g / 1e6), an = 2026 - 25 * g;
      return { titre: "Plus d'ancêtres que d'humains", q: "Tu as 2 parents, 4 grands-parents, 8 arrière-grands-parents… En comptant 25 ans par génération, remonter de " + g + " générations ramène vers l'an " + an + ". La population mondiale était alors d'environ 300 à 400 millions de personnes.",
        bet: { q: "Combien d'ancêtres avais-tu à cette génération ?", choices: ["quelques milliers", "des dizaines de millions", "plus que la population de la Terre"], good: g >= 30 ? 2 : 1 },
        calc: { label: "Nombre d'ancêtres à la " + g + "e génération (en millions, à l'unité)", value: v, round: 1 },
        reveal: M("2^{" + g + "} = " + N(2 ** g)) + ", soit environ " + T(v) + " millions de « places » d'ancêtres. " + (g >= 30 ? "C'est plus que tous les humains de l'époque ! " : "") + "L'explication : les mêmes personnes apparaissent de nombreuses fois dans ton arbre (des cousins éloignés se sont mariés entre eux). Tous les Européens d'aujourd'hui ont en grande partie les mêmes ancêtres." };
    } });
  add({ key: "carremanquant", fam: "paradoxe", uses: ["echelle"], outil: "la pente : 2/5 et 3/8 ne sont pas égales, donc l'« hypoténuse » n'est pas une droite.",
    make() {
      const c = pk(["du papier quadrillé", "du carton quadrillé", "une feuille de papier millimétré"]);
      return { titre: "Le carreau qui disparaît", q: "Sur " + c + ", on assemble 4 pièces (deux triangles rectangles, de côtés 8 et 3 puis 5 et 2, et deux pièces en L de 7 et 8 carreaux) en un grand « triangle » de 13 carreaux de base sur 5 de haut. En réarrangeant les mêmes pièces, il apparaît un trou d'un carreau !",
        bet: { q: "D'où vient le trou ?", choices: ["Les pièces se déforment", "Le grand « triangle » n'en est pas un", "Un carreau est caché sous une pièce"], good: 1 },
        calc: { label: "Aire d'un vrai triangle de 13 sur 5 (en carreaux)", value: 32.5, round: 0.1 },
        reveal: "Les pièces font " + M("12 + 5 + 7 + 8 = 32") + " carreaux, mais un vrai triangle de 13 sur 5 aurait " + M("\\frac{13 \\cdot 5}{2} = 32{,}5") + " carreaux. Les pentes des deux petits triangles diffèrent : " + M("\\frac{3}{8} = 0{,}375") + " et " + M("\\frac{2}{5} = 0{,}4") + ". Le « grand côté » est légèrement cassé, vers l'intérieur dans une figure, vers l'extérieur dans l'autre : la différence est le carreau manquant (P. Curry, 1953)." };
    } });
  add({ key: "maquetteh0", sys: "CH", fam: "paradoxe", uses: ["simil", "vol"], outil: "les similitudes : réduire les longueurs d'un rapport k divise les volumes (et les masses) par k au cube.",
    make() {
      const [nom, s] = pk([["H0", 87], ["N", 160], ["0", 45]]), Lm = Math.round((18500 / s) * 10) / 10, v = Math.round(84e6 / s ** 3);
      return { titre: "La locomotive miniature", q: "Une locomotive Re 460 des CFF mesure " + M("18{,}5\\ \\text{m}") + " et pèse " + M("84\\ \\text{t}") + ". Sa maquette à l'échelle « " + nom + " » (" + M("1\\,:\\," + s) + ") mesure " + M(N(Lm) + "\\ \\text{mm}") + ". On imagine la maquette en métal plein, comme la vraie.",
        bet: { q: "Combien pèserait-elle ?", choices: ["environ " + M(N(Math.round(84000 / s))) + " kg (84 t divisé par " + s + ")", "quelques dizaines de kilos", "moins d'un kilo"], good: 2 },
        calc: { label: "Masse de la maquette en métal plein (en g, à l'unité)", value: v, round: 1 },
        reveal: "Les longueurs sont divisées par " + s + ", le volume par " + M(s + "^3 = " + N(s ** 3)) + ". " + M("84\\text{'}000\\text{'}000\\ \\text{g} \\div " + N(s ** 3) + " \\approx " + N(v)) + " g. Diviser par " + s + " seulement donnerait " + T(Math.round(84000 / s)) + " kg : c'est l'erreur la plus fréquente avec les agrandissements et les réductions." };
    } });
  add({ key: "terrelisse", fam: "paradoxe", uses: ["echelle"], outil: "l'échelle : on divise toutes les longueurs par le même nombre, les montagnes comme le diamètre de la Terre.",
    make() {
      const [obj, D] = pk([["une boule de billard", 57.15], ["une balle de tennis", 67], ["une balle de ping-pong", 40]]), v = Math.round(((D * 8.849) / 12742) * 1000) / 1000;
      return { titre: "La Terre est-elle lisse ?", q: "On réduit la Terre (diamètre " + M("12\\text{'}742\\ \\text{km}") + ") à la taille d'" + obj + " de " + M(N(D) + "\\ \\text{mm}") + " de diamètre. L'Everest culmine à " + M("8\\text{'}849\\ \\text{m}") + ".",
        bet: { q: "Sur cette Terre réduite, sentirait-on l'Everest avec le doigt ?", choices: ["Oui, comme une petite bosse", "Non, c'est plus fin qu'un cheveu", "Oui, comme un grain de sable"], good: 1 },
        calc: { label: "Hauteur de l'Everest réduit (en mm, au millième)", value: v, round: 0.001 },
        reveal: "Rapport de réduction : " + M("12\\text{'}742\\ \\text{km} \\to " + N(D) + "\\ \\text{mm}") + ". Everest : " + M(N(D) + " \\cdot \\frac{8{,}849}{12\\text{'}742} \\approx " + N(v)) + " mm. Un cheveu fait environ 0,07 mm d'épaisseur : à cette échelle, l'Everest serait plus fin qu'un cheveu, et la Terre aussi lisse qu'une balle. Les montagnes, vues de l'espace, ne sont qu'un très léger relief." };
    } });
  add({ key: "bacteries", fam: "paradoxe", uses: ["sci"], outil: "la notation scientifique : pour comparer deux grands nombres, on divise les mantisses et on soustrait les exposants.",
    make() {
      const [b, c] = pk([[3.8, 3.0], [3.9, 3.0], [3.8, 3.1]]), v = Math.round((b / c) * 10) / 10;
      return { titre: "Plus de bactéries que de cellules ?", q: "Une étude de 2016 estime qu'un adulte compte environ " + M(N(b) + " \\cdot 10^{13}") + " bactéries (surtout dans l'intestin) et " + M(N(c) + " \\cdot 10^{13}") + " cellules humaines. Longtemps, les livres ont affirmé qu'il y avait 10 bactéries pour une cellule.",
        bet: { q: "Combien y a-t-il de bactéries pour une cellule humaine ?", choices: ["environ 10", "à peu près autant", "environ 1'000"], good: 1 },
        calc: { label: "Nombre de bactéries par cellule humaine (au dixième)", value: v, round: 0.1 },
        reveal: M("\\frac{" + N(b) + " \\cdot 10^{13}}{" + N(c) + " \\cdot 10^{13}} = \\frac{" + N(b) + "}{" + N(c) + "} \\approx " + N(v)) + " : les puissances de 10 s'annulent. À peu près autant de bactéries que de cellules, et non 10 fois plus : le « 10 pour 1 » venait d'une estimation rapide de 1972, recopiée pendant 40 ans." };
    } });
  add({ key: "majorite", fam: "paradoxe", uses: ["diagr"], outil: "la moyenne : une seule valeur très basse tire la moyenne vers le bas, sans changer la médiane.",
    make() {
      const n = pk([8, 10, 12]); let notes, m, v;
      let t = 0; do { notes = Array.from({ length: n - 1 }, () => pk([5, 5.5, 5.5, 6])); notes.push(pk([1, 1.5])); m = notes.reduce((a, b) => a + b, 0) / n; v = notes.filter((x) => x > m).length; } while (v < n - 3 && ++t < 300);
      const L = notes.slice().sort((a, b) => a - b);
      return { titre: "Tous au-dessus de la moyenne ?", q: "Notes d'un groupe de " + n + " élèves : " + L.map((x) => N(x).replace("{,}", ",")).join(" ; ") + ". Le prof dit : « Bravo, presque tout le monde est au-dessus de la moyenne du groupe ! »",
        bet: { q: "Est-ce possible ?", choices: ["Non : la moitié est toujours au-dessous", "Oui, c'est possible"], good: 1 },
        calc: { label: "Nombre d'élèves au-dessus de la moyenne du groupe", value: v },
        reveal: "Moyenne : " + M("\\frac{" + N(notes.reduce((a, b) => a + b, 0)) + "}{" + n + "} \\approx " + N(m, 2)) + ". " + v + " élèves sur " + n + " font mieux. La note très basse tire la moyenne vers le bas. C'est la <b>médiane</b> qui partage le groupe en deux moitiés, pas la moyenne." };
    } });

  // ---- Estime ! ----
  add({ key: "cubehumains", fam: "fermi", uses: ["vol", "sci"], outil: "le volume : total = nombre de personnes × volume d'une personne ; l'arête du cube est la racine cubique.",
    make() {
      const m = pk([60, 62, 65]), V = (8.1e9 * m) / 1000, c = Math.cbrt(V);
      return { titre: "Toute l'humanité dans un cube", q: "Il y a 8,1 milliards d'humains, de " + M(m + "\\ \\text{kg}") + " en moyenne (enfants compris). Le corps humain a à peu près la masse volumique de l'eau : " + M("1\\ \\text{t}") + " par " + M("\\text{m}^3") + ". On imagine tous les humains « fondus » dans un cube.",
        bet: { q: "Quelle serait l'arête de ce cube ?", choices: ["environ 8 m", "environ 800 m", "environ 80 km"], good: 1 },
        calc: { label: "Arête du cube (en m)", value: Math.round(c), range: [Math.round(c * 0.85), Math.round(c * 1.15)] },
        reveal: "Masse : " + M("8{,}1 \\cdot 10^9 \\cdot " + m + " \\approx " + N(+(8.1 * m / 100).toFixed(2)) + " \\cdot 10^{11}\\ \\text{kg}") + ", soit environ " + M(N(Math.round(V / 1e6)) + "\\ \\text{millions de m}^3") + ". Arête : " + M("\\sqrt[3]{" + N(Math.round(V / 1e6)) + " \\cdot 10^6} \\approx " + N(Math.round(c))) + " m. Toute l'humanité tiendrait dans un cube moins haut que le Burj Khalifa (828 m)." };
    } });
  add({ key: "pluiesuisse", sys: "CH", fam: "fermi", uses: ["vol", "sci"], outil: "le volume d'une « couche » : surface × hauteur, avec des unités converties en mètres.",
    make() {
      const h = pk([1.3, 1.4, 1.5]), V = 41285e6 * h, v = Math.round(V / 1e9);
      return { titre: "Toute la pluie d'une année", q: "La Suisse a une surface de " + M("41\\text{'}285\\ \\text{km}^2") + ". En moyenne, il y tombe chaque année environ " + M(N(h * 1000) + "\\ \\text{mm}") + " de pluie et de neige (fondue).",
        bet: { q: "Ce volume d'eau, c'est…", choices: ["environ un lac de montagne (0,1 km³)", "des dizaines de km³", "des milliers de km³"], good: 1 },
        calc: { label: "Volume d'eau tombé en un an (en km³)", value: v, range: [Math.round(v * 0.85), Math.round(v * 1.15)] },
        reveal: M(N(h * 1000) + "\\ \\text{mm} = " + N(h) + "\\ \\text{m}") + " et " + M("41\\text{'}285\\ \\text{km}^2 = 4{,}1285 \\cdot 10^{10}\\ \\text{m}^2") + ". Volume : " + M("4{,}1285 \\cdot 10^{10} \\cdot " + N(h) + " \\approx " + N(+(V / 1e10).toFixed(2)) + " \\cdot 10^{10}\\ \\text{m}^3") + ", soit environ " + v + " km³ (" + M("1\\ \\text{km}^3 = 10^9\\ \\text{m}^3") + "). Une bonne partie s'évapore ; le reste part dans le Rhin, le Rhône, le Pô et le Danube : la Suisse est le château d'eau de l'Europe." };
    } });
  add({ key: "riz", fam: "fermi", uses: ["decdiv"], outil: "la division par un décimal : nombre de grains = masse totale ÷ masse d'un grain.",
    make() {
      const g = pk([0.02, 0.025, 0.03]), M0 = pk([500, 1000]), v = Math.round(M0 / g), obj = pk(["riz", "riz basmati", "riz pour risotto"]);
      return { titre: "Les grains du paquet", q: "Un paquet de " + obj + " pèse " + M(N(M0) + "\\ \\text{g}") + ". Sur une balance de précision, 100 grains pèsent " + M(N(100 * g) + "\\ \\text{g}") + ".",
        bet: { q: "Combien de grains contient le paquet ?", choices: ["quelques milliers", "des dizaines de milliers", "des millions"], good: 1 },
        calc: { label: "Nombre de grains dans le paquet", value: v, range: [Math.round(v * 0.9), Math.round(v * 1.1)] },
        reveal: "Un grain : " + M(N(100 * g) + " \\div 100 = " + N(g)) + " g. Grains : " + M(N(M0) + " \\div " + N(g) + " = " + N(v)) + ". Diviser par un nombre plus petit que 1 donne un résultat plus grand que la masse : il faut beaucoup de grains très légers pour faire un paquet." };
    } });
  add({ key: "balles", fam: "fermi", uses: ["volcone"], outil: "le volume de la boule (4/3 × π × r³) et la compacité : des boules empilées ne remplissent qu'environ 64 % de l'espace.",
    make() {
      const [Lr, lr, hr] = pk([[8, 7, 3], [9, 7, 3], [10, 8, 3]]), Vs = Lr * lr * hr, r = 0.0335, Vb = (4 / 3) * Math.PI * r ** 3, v = Math.round((Vs * 0.64) / Vb / 1000) * 1000;
      return { titre: "La classe pleine de balles", q: "Ta salle de classe mesure " + M(Lr + "\\ \\text{m}") + " sur " + M(lr + "\\ \\text{m}") + ", " + M(hr + "\\ \\text{m}") + " de haut. On la remplit de balles de tennis (diamètre " + M("6{,}7\\ \\text{cm}") + "). Des balles entassées au hasard n'occupent qu'environ " + pc(64) + " de l'espace.",
        bet: { q: "Combien de balles faut-il ?", choices: ["des dizaines de milliers", "des centaines de milliers", "des dizaines de millions"], good: 1 },
        calc: { label: "Nombre de balles (estimation)", value: v, range: [Math.round(v * 0.8 / 1000) * 1000, Math.round(v * 1.2 / 1000) * 1000] },
        reveal: "Salle : " + M(Lr + " \\cdot " + lr + " \\cdot " + hr + " = " + Vs) + " m³. Une balle : " + M("\\frac{4}{3} \\pi \\cdot 0{,}0335^3 \\approx 0{,}000157") + " m³. Balles : " + M(Vs + " \\cdot 0{,}64 \\div 0{,}000157 \\approx " + N(v)) + ". La compacité de 64 % est celle d'un empilement au hasard ; bien rangées (comme les oranges au marché), on atteint 74 %." };
    } });
  add({ key: "humanitedebout", sys: "CH", fam: "fermi", uses: ["sci"], outil: "la notation scientifique et la conversion des aires : 1 km² = 1'000'000 m².",
    make() {
      const d = pk([2, 3, 4]), A = 8.1e9 / d / 1e6, v = Math.round(A / 10) * 10;
      return { titre: "Toute l'humanité debout", q: "On réunit les 8,1 milliards d'humains debout, serrés comme dans un concert : " + d + " personnes par mètre carré. Le canton de Vaud mesure " + M("3\\text{'}212\\ \\text{km}^2") + ", celui de Genève " + M("282\\ \\text{km}^2") + ".",
        bet: { q: "Quelle surface faut-il ?", choices: ["toute l'Europe", "un ou deux cantons suisses", "toute la Suisse"], good: 1 },
        calc: { label: "Surface nécessaire (en km², à la dizaine)", value: v, round: 10 },
        reveal: M("8{,}1 \\cdot 10^9 \\div " + d + " \\approx " + N(+(8.1 / d).toFixed(2)) + " \\cdot 10^9\\ \\text{m}^2") + ", et " + M("1\\ \\text{km}^2 = 10^6\\ \\text{m}^2") + " : environ " + M(N(v)) + " km². " + (v <= 3212 ? "Toute l'humanité tiendrait dans le canton de Vaud !" : "Un peu plus que le canton de Vaud, bien moins que la Suisse (41'285 km²).") + " La Terre n'est pas « pleine » de monde : c'est l'eau, la nourriture et l'énergie qui comptent." };
    } });
  add({ key: "wikipedia", fam: "fermi", uses: ["sci"], outil: "la notation scientifique et les conversions de durée : minutes → heures → jours → années.",
    make() {
      const mo = pk([500, 600, 700]), vit = pk([200, 250]), min = (2.6e6 * mo) / vit, an = min / 60 / 24 / 365, v = Math.round(an * 10) / 10;
      return { titre: "Lire tout Wikipédia", q: "Wikipédia en français compte environ 2,6 millions d'articles. Hypothèse : " + mo + " mots par article en moyenne. Tu lis " + vit + " mots par minute, jour et nuit, sans pause.",
        bet: { q: "Combien de temps te faudrait-il ?", choices: ["quelques mois", "une dizaine d'années", "un millénaire"], good: 1 },
        calc: { label: "Durée de lecture (en années)", value: v, range: [Math.round(v * 0.85 * 10) / 10, Math.round(v * 1.15 * 10) / 10] },
        reveal: "Mots : " + M("2{,}6 \\cdot 10^6 \\cdot " + mo + " \\approx " + N(+(2.6 * mo / 1000).toFixed(2)) + " \\cdot 10^9") + ". Minutes : " + M("\\div " + vit) + ", environ " + M(N(Math.round(min / 1e5) / 10) + "\\ \\text{millions}") + ". En années : " + M("\\div 60 \\div 24 \\div 365 \\approx " + N(v)) + ". Et pendant ce temps, des milliers d'articles nouveaux s'écrivent chaque semaine…" };
    } });
  add({ key: "eauvie", sys: "CH", fam: "fermi", uses: ["vol"], outil: "les conversions de volume : 1 m³ = 1'000 L.",
    make() {
      const b = pk([1.5, 2]), y = pk([80, 85]), Lt = b * 365 * y, v = Math.round(Lt / 1000);
      return { titre: "Toute l'eau que tu boiras", q: "On boit environ " + M(N(b) + "\\ \\text{L}") + " par jour (boissons et soupes comprises). Une vie dure environ " + y + " ans.",
        bet: { q: "Toute cette eau remplirait…", choices: ["une baignoire", "un camion-citerne", "le lac Léman"], good: 1 },
        calc: { label: "Volume bu en une vie (en m³)", value: v, range: [Math.round(v * 0.85), Math.round(v * 1.15)] },
        reveal: M(N(b) + " \\cdot 365 \\cdot " + y + " = " + N(Lt)) + " L, soit environ " + M(N(v)) + " m³ (" + M("1\\ \\text{m}^3 = 1\\text{'}000\\ \\text{L}") + "). Un grand camion-citerne transporte environ 30 m³ : une vie de boissons tient dans un ou deux camions. Une baignoire, c'est environ " + M("0{,}2") + " m³." };
    } });
  add({ key: "neigetoit", sys: "CH", fam: "fermi", uses: ["vol"], outil: "le volume d'une couche (surface × épaisseur) et la masse volumique : masse = volume × masse volumique.",
    make() {
      const A = pk([80, 100, 120, 150]), h = pk([0.3, 0.5, 0.8]), [q, rho] = pk([["fraîche et légère", 100], ["tassée", 250], ["mouillée", 400]]), v = Math.round((A * h * rho) / 100) / 10;
      return { titre: "Le poids de la neige sur le toit", q: "Un toit de chalet a une surface de " + M(A + "\\ \\text{m}^2") + ". Il porte " + M(N(h * 100) + "\\ \\text{cm}") + " de neige " + q + ", dont un mètre cube pèse environ " + M(rho + "\\ \\text{kg}") + ".",
        bet: { q: "Quelle masse de neige le toit supporte-t-il ?", choices: ["quelques dizaines de kilos", "de quelques tonnes à quelques dizaines de tonnes", "des milliers de tonnes"], good: 1 },
        calc: { label: "Masse de la neige (en tonnes, au dixième)", value: v, range: [Math.round(v * 0.9 * 10) / 10, Math.round(v * 1.1 * 10) / 10] },
        reveal: "Volume : " + M(A + " \\cdot " + N(h) + " = " + N(A * h)) + " m³. Masse : " + M(N(A * h) + " \\cdot " + rho + " = " + N(A * h * rho)) + " kg, soit " + M(N(v)) + " t. C'est pour cela que les normes de construction en Suisse (SIA) imposent des charges de neige plus fortes en montagne, et qu'on déneige certains toits après de grosses chutes." };
    } });
  add({ key: "atome", fam: "fermi", uses: ["sci"], outil: "la notation scientifique et l'échelle : le noyau est environ 100'000 fois plus petit que l'atome (10^-15 m contre 10^-10 m).",
    make() {
      const [obj, d] = pk([["d'un petit pois", 0.008], ["d'une balle de tennis", 0.067], ["d'un ballon de football", 0.22], ["d'une pièce de 1 CHF", 0.0232]]), v = Math.round(d * 1e5 / 100) / 10;
      return { titre: "Un atome agrandi", q: "Un atome mesure environ " + M("10^{-10}\\ \\text{m}") + ", son noyau environ " + M("10^{-15}\\ \\text{m}") + ". On agrandit l'atome jusqu'à ce que son noyau ait la taille " + obj + " (" + M(N(d * 100) + "\\ \\text{cm}") + ").",
        bet: { q: "Quelle serait alors la taille de l'atome ?", choices: ["celle d'une salle de classe", "celle d'un stade", "celle d'une ville, voire plus"], good: d >= 0.02 ? 2 : 1 },
        calc: { label: "Diamètre de l'atome agrandi (en km, au dixième)", value: v, range: [Math.round(v * 0.9 * 10) / 10, Math.round(v * 1.1 * 10) / 10] },
        reveal: "Rapport : " + M("\\frac{10^{-10}}{10^{-15}} = 10^5 = 100\\text{'}000") + ". Atome : " + M(N(d) + "\\ \\text{m} \\cdot 10^5 = " + N(d * 1e5) + "\\ \\text{m}") + ", soit " + N(v).replace("{,}", ",") + " km. Entre le noyau et les électrons : du vide. La matière « pleine » est presque entièrement vide." };
    } });

  // ---- Énigmes ----
  add({ key: "loupchevre", fam: "enigme", uses: [], outil: "la logique : on liste les états possibles et on évite les situations interdites.",
    make() {
      const [[a, A], [b, B], [c, C]] = pk([[["un loup", "le loup"], ["une chèvre", "la chèvre"], ["un chou", "le chou"]], [["un renard", "le renard"], ["une poule", "la poule"], ["un sac de grains", "les grains"]], [["un chat", "le chat"], ["une souris", "la souris"], ["un fromage", "le fromage"]]]);
      return { titre: "Le passeur et sa barque", q: "Un passeur doit faire traverser une rivière à " + a + ", " + b + " et " + c + ". Sa barque ne peut porter que lui et un seul passager. S'ils restent seuls sans lui, " + A + " mange " + B + ", et " + B + " mange " + C + ".",
        bet: { q: "Est-ce possible ?", choices: ["Non, impossible", "Oui, en ramenant parfois un passager", "Oui, en 3 traversées"], good: 1 },
        calc: { label: "Nombre minimal de traversées (aller ou retour comptent chacun pour une)", value: 7 },
        reveal: "1) " + B + " à l'aller ; 2) retour à vide ; 3) " + A + " à l'aller ; 4) retour <b>avec " + B + "</b> ; 5) " + C + " à l'aller ; 6) retour à vide ; 7) " + B + " à l'aller. 7 traversées. L'idée : ramener un passager en arrière. Cette énigme a plus de 1'200 ans (Alcuin d'York, vers 800)." };
    } });
  const gcd2 = (a, b) => (b ? gcd2(b, a % b) : a);
  add({ key: "carrelage", fam: "enigme", uses: ["arith"], outil: "le PGDC : le plus grand carreau carré qui pave exactement un rectangle a pour côté le PGDC des deux dimensions.",
    make() {
      let a, b, g; do { g = pk([15, 20, 25, 30, 40]); a = g * R.int(4, 12); b = g * R.int(3, 9); } while (a === b || gcd2(a, b) !== g || a > 500 || b > 400);
      const v = (a / g) * (b / g);
      return { titre: "Le plus grand carreau", q: "Le sol d'une salle de bains est un rectangle de " + M(a + "\\ \\text{cm}") + " sur " + M(b + "\\ \\text{cm}") + ". On veut le couvrir de carreaux carrés tous pareils, sans en couper aucun, et les plus grands possible.",
        bet: { q: "Le côté du carreau, c'est…", choices: ["le PPMC des deux dimensions", "le PGDC des deux dimensions", "la différence des deux dimensions"], good: 1 },
        calc: { label: "Nombre de carreaux nécessaires", value: v },
        reveal: "Le côté doit diviser " + a + " et " + b + " : le plus grand est " + M("\\text{PGDC}(" + a + " ; " + b + ") = " + g) + " cm. Carreaux : " + M((a / g) + " \\cdot " + (b / g) + " = " + v) + "." };
    } });
  add({ key: "nim", fam: "enigme", uses: [], outil: "la stratégie gagnante : se ramener à un multiple de 4, plus 1, à chaque tour.",
    make() {
      let n; do n = R.int(13, 25); while (![2, 3].includes((n - 1) % 4));
      const v = (n - 1) % 4;
      return { titre: "Les bâtonnets", q: "Jeu des bâtonnets (comme à Fort Boyard) : il y a " + n + " bâtonnets. Chacun à son tour, on en retire 1, 2 ou 3. Celui qui prend le dernier bâtonnet a perdu. Tu commences.",
        bet: { q: "Existe-t-il un coup gagnant à coup sûr dès le départ ?", choices: ["Non, c'est de la chance", "Oui, si on joue bien ensuite"], good: 1 },
        calc: { label: "Combien de bâtonnets dois-tu retirer au premier coup ?", value: v },
        reveal: "Il faut laisser à l'adversaire 1 bâtonnet à la fin, donc 5, 9, 13, 17, 21… (un multiple de 4, plus 1). " + M(n + " - " + v + " = " + (n - v)) + " : retire " + v + ". Ensuite, s'il en prend " + M("k") + ", prends " + M("4 - k") + " : il restera toujours un multiple de 4, plus 1, jusqu'au dernier, pour lui." };
    } });
  add({ key: "cubepeint", fam: "enigme", uses: [], outil: "le dénombrement dans l'espace : sommets (8), arêtes (12), faces (6) et intérieur d'un cube.",
    make() {
      const n = R.int(3, 8), k = n === 3 ? pk([1, 2, 3]) : pk([0, 1, 2, 3]), v = [(n - 2) ** 3, 6 * (n - 2) ** 2, 12 * (n - 2), 8][k];
      const lab = ["aucune face peinte", "exactement une face peinte", "exactement deux faces peintes", "trois faces peintes"][k];
      return { titre: "Le cube peint", q: "On peint en rouge toute la surface d'un grand cube, puis on le découpe en " + M(n + " \\cdot " + n + " \\cdot " + n + " = " + n ** 3) + " petits cubes identiques.",
        bet: { q: "Les petits cubes avec trois faces peintes se trouvent…", choices: ["aux sommets", "au milieu des arêtes", "au centre des faces"], good: 0 },
        calc: { label: "Nombre de petits cubes avec " + lab, value: v },
        reveal: "Sommets : 8 cubes à trois faces. Arêtes : " + M("12 \\cdot (" + n + " - 2) = " + 12 * (n - 2)) + " cubes à deux faces. Faces : " + M("6 \\cdot (" + n + " - 2)^2 = " + 6 * (n - 2) ** 2) + " cubes à une face. Intérieur : " + M("(" + n + " - 2)^3 = " + (n - 2) ** 3) + " cubes sans peinture. Vérification : " + M("8 + " + 12 * (n - 2) + " + " + 6 * (n - 2) ** 2 + " + " + (n - 2) ** 3 + " = " + n ** 3) + "." };
    } });
  add({ key: "palindromes", fam: "enigme", uses: [], outil: "le dénombrement : un palindrome est fixé par sa première moitié ; on multiplie les choix de chaque chiffre.",
    make() {
      const d = pk([3, 4, 5, 6]), h = Math.ceil(d / 2), v = 9 * 10 ** (h - 1), ex = { 3: "353", 4: "2112", 5: "12321", 6: "456654" }[d];
      return { titre: "Les nombres palindromes", q: "Un palindrome se lit pareil dans les deux sens, comme " + ex + " ou « kayak ». On cherche tous les nombres palindromes de " + d + " chiffres (le premier chiffre n'est pas 0).",
        bet: { q: "Il y a plus de palindromes à 4 chiffres qu'à 3 chiffres…", choices: ["Vrai", "Faux : il y en a autant"], good: 1 },
        calc: { label: "Nombre de palindromes à " + d + " chiffres", value: v },
        reveal: "Il suffit de choisir les " + h + " premiers chiffres, les autres sont imposés (miroir). Premier chiffre : 9 choix (1 à 9) ; " + (h > 1 ? "les " + (h - 1) + " suivants : 10 choix chacun. " : "") + M("9" + " \\cdot 10".repeat(h - 1) + " = " + N(v)) + ". Pour 3 et 4 chiffres, c'est 90 dans les deux cas : le chiffre du milieu « double » ne donne pas de choix supplémentaire." };
    } });
  add({ key: "horlogefausse", fam: "enigme", uses: ["prop"], outil: "la proportionnalité : le retard grandit de façon régulière ; une horloge à aiguilles redevient juste avec 12 h de retard.",
    make() {
      const m = pk([2, 3, 4, 5, 6]), v = r6(720 / m / 24);
      return { titre: "L'horloge qui retarde", q: "Une horloge à aiguilles prend " + m + " minutes de retard chaque heure. On la règle à l'heure exacte, puis on ne la touche plus.",
        bet: { q: "Montrera-t-elle de nouveau l'heure exacte un jour ?", choices: ["Jamais", "Oui, quand le retard atteindra 12 heures", "Oui, quand le retard atteindra 24 heures"], good: 1 },
        calc: { label: "Au bout de combien de jours ? (au dixième)", value: v, round: 0.1 },
        reveal: "Les aiguilles font le tour du cadran en 12 h : un retard de " + M("12\\ \\text{h} = 720\\ \\text{min}") + " ne se voit pas. " + M("720 \\div " + m + " = " + 720 / m) + " heures, soit " + M(720 / m + " \\div 24 = " + N(v)) + " jours. Une horloge arrêtée, elle, est juste deux fois par jour !" };
    } });
  add({ key: "casiers", fam: "enigme", uses: [], outil: "les diviseurs : un nombre a un nombre impair de diviseurs seulement s'il est un carré parfait.",
    make() {
      const n = pk([100, 200, 300, 500, 1000]), v = Math.floor(Math.sqrt(n));
      return { titre: "Les casiers de l'école", q: "Un couloir compte " + n + " casiers fermés, numérotés de 1 à " + n + ". L'élève 1 ouvre tous les casiers. L'élève 2 change l'état (ouvre ou ferme) des casiers 2, 4, 6… L'élève 3 change l'état des casiers 3, 6, 9… et ainsi de suite jusqu'à l'élève " + n + ".",
        bet: { q: "À la fin, les casiers ouverts sont…", choices: ["environ la moitié", "les nombres premiers", "les carrés parfaits"], good: 2 },
        calc: { label: "Nombre de casiers ouverts à la fin", value: v },
        reveal: "Le casier " + M("k") + " change d'état une fois par diviseur de " + M("k") + ". Les diviseurs vont par paires " + M("(d ; k \\div d)") + ", sauf pour un carré parfait (" + M("6 \\cdot 6 = 36") + ") : seuls les carrés ont un nombre impair de diviseurs et restent ouverts. Carrés jusqu'à " + n + " : " + M("1^2, 2^2, \\ldots, " + v + "^2") + ", donc " + v + " casiers." };
    } });
  add({ key: "joursemaine", fam: "enigme", uses: [], outil: "la division euclidienne : tous les 7 jours, on retrouve le même jour de la semaine ; seul le reste compte.",
    make() {
      const J = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]; let d0, n, v;
      do { d0 = R.int(0, 6); n = R.int(100, 999); v = ((d0 + n) % 7) + 1; } while (v === 1 || n % 7 === 0);
      return { titre: "Quel jour dans " + n + " jours ?", q: "Aujourd'hui, c'est " + J[d0] + ". Ton correspondant au Japon t'écrit : « Je viens te voir dans exactement " + n + " jours ! »",
        bet: { q: "Faut-il un calendrier pour trouver le jour de la semaine ?", choices: ["Oui, c'est trop loin", "Non, une division suffit"], good: 1 },
        calc: { label: "Jour de son arrivée (1 = lundi, 2 = mardi, …, 7 = dimanche)", value: v },
        reveal: M(n + " = 7 \\cdot " + Math.floor(n / 7) + " + " + (n % 7)) + " : " + Math.floor(n / 7) + " semaines entières (on retombe sur un " + J[d0] + "), puis " + (n % 7) + " jour" + (n % 7 > 1 ? "s" : "") + " de plus : ce sera un " + J[v - 1] + " (" + v + ")." };
    } });
  add({ key: "poisson", fam: "enigme", uses: ["eq1"], outil: "une équation du premier degré : on nomme l'inconnue (le corps), on traduit chaque phrase, on résout.",
    make() {
      const h = pk([6, 8, 9, 10, 12]), c = 4 * h, qu = 3 * h, v = 8 * h, an = pk(["poisson", "lézard", "serpent de mer"]);
      return { titre: "La longueur du " + an, q: "La tête d'un " + an + " mesure " + M(h + "\\ \\text{cm}") + ". Sa queue mesure autant que la tête plus la moitié du corps. Son corps mesure autant que la tête et la queue réunies.",
        bet: { q: "Le " + an + " mesure…", choices: ["environ 3 fois la tête", "environ 5 fois la tête", "8 fois la tête"], good: 2 },
        calc: { label: "Longueur totale (en cm)", value: v },
        reveal: "Corps " + M("x") + " : queue " + M("= " + h + " + \\frac{x}{2}") + ", et " + M("x = " + h + " + " + h + " + \\frac{x}{2}") + ", donc " + M("\\frac{x}{2} = " + 2 * h) + " et " + M("x = " + c) + " cm. Queue : " + M(h + " + " + 2 * h + " = " + qu) + " cm. Total : " + M(h + " + " + c + " + " + qu + " = " + v) + " cm (énigme de Sam Loyd, 1914)." };
    } });
  add({ key: "fruits", fam: "enigme", uses: ["sys2"], outil: "un système de deux équations : en additionnant et en soustrayant les pesées, on isole chaque fruit.",
    make() {
      let x, y; do { x = pk([150, 160, 180, 200]); y = pk([120, 140, 220, 240, 250]); } while (x === y);
      const fem = (f) => ["poire", "orange", "mangue", "pomme"].includes(f), A = 2 * x + y, B = x + 2 * y, [f1, f2] = pk([["pomme", "poire"], ["orange", "kiwi"], ["mangue", "avocat"]]);
      return { titre: "Les fruits sur la balance", q: "Sur une balance de cuisine : 2 " + f1 + "s et 1 " + f2 + " pèsent " + M(A + "\\ \\text{g}") + " ; 1 " + f1 + " et 2 " + f2 + "s pèsent " + M(B + "\\ \\text{g}") + ". " + (fem(f1) ? "Toutes les " : "Tous les ") + f1 + "s ont la même masse, " + (fem(f2) ? "toutes les " : "tous les ") + f2 + "s aussi.",
        bet: { q: "Peut-on trouver la masse d'un seul fruit ?", choices: ["Non, il manque une pesée", "Oui, avec ces deux pesées"], good: 1 },
        calc: { label: "Masse d'un" + (["poire", "orange", "mangue", "pomme"].includes(f2) ? "e " : " ") + f2 + " (en g)", value: y },
        reveal: "Les deux pesées ensemble : 3 " + f1 + "s et 3 " + f2 + "s = " + M(A + B) + " g, donc un de chaque : " + M(N((A + B) / 3)) + " g. Pesée 2 moins ce couple : " + M(B + " - " + (A + B) / 3 + " = " + y) + " g pour un" + (["poire", "orange", "mangue", "pomme"].includes(f2) ? "e " : " ") + f2 + ", et " + M(N((A + B) / 3) + " - " + y + " = " + x) + " g pour " + (["poire", "orange", "mangue", "pomme"].includes(f1) ? "une " : "un ") + f1 + "." };
    } });

  // ---- Maths de tous les jours ----
  add({ key: "pise", fam: "quotidien", uses: ["trigo"], outil: "la trigonométrie : décalage du sommet = hauteur × sinus de l'angle d'inclinaison.",
    make() {
      const [t, H, a] = pk([["la tour de Pise en 1990", 56, 5.5], ["la tour de Pise aujourd'hui", 56, 3.97], ["l'église de Suurhusen (Allemagne)", 27.37, 5.19]]), v = Math.round(H * Math.sin((a * Math.PI) / 180) * 100) / 100;
      return { titre: "La tour qui penche", q: "Pour " + t + " : hauteur " + M(N(H) + "\\ \\text{m}") + ", inclinaison de " + M(N(a) + "°") + " par rapport à la verticale.",
        bet: { q: "Le sommet est décalé de combien par rapport à la base ?", choices: ["quelques centimètres", "quelques mètres", "une dizaine de mètres"], good: 1 },
        calc: { label: "Décalage horizontal du sommet (en m, au centième)", value: v, round: 0.01 },
        reveal: "Dans le triangle rectangle formé par la tour, la verticale et le sol : " + M("d = " + N(H) + " \\cdot \\sin(" + N(a) + "°) \\approx " + N(v)) + " m. Entre 1990 et 2001, des ingénieurs ont retiré de la terre sous le côté haut de la tour de Pise : elle s'est redressée d'environ 40 cm au sommet, et elle penche toujours." };
    } });
  add({ key: "pouce", fam: "quotidien", uses: ["thales"], outil: "le théorème de Thalès : bras tendu et écart des yeux forment un triangle semblable à celui formé par la distance et le « saut » du pouce.",
    make() {
      const bras = pk([60, 65, 70]), yeux = pk([6, 6.5, 7]), [obj, w, f] = pk([["voitures", 4.5, 1], ["bus", 12, 0], ["maisons", 10, 1]]), k = pk([2, 3, 4]), v = Math.round(((k * w * bras) / yeux) * 10) / 10;
      return { titre: "Mesurer une distance avec le pouce", q: "Bras tendu, pouce levé, tu fermes un œil puis l'autre : ton pouce « saute » de " + k + " " + obj + (f ? " alignées" : " alignés") + " au loin (environ " + M(N(w) + "\\ \\text{m}") + (f ? " chacune). " : " chacun). ") + "Ton bras mesure " + M(bras + "\\ \\text{cm}") + " de l'œil au pouce, et tes yeux sont écartés de " + M(N(yeux) + "\\ \\text{cm}") + ".",
        bet: { q: "Cette méthode permet-elle d'estimer la distance ?", choices: ["Non, il faut un télémètre", "Oui : distance ≈ 10 fois le saut", "Oui : distance ≈ 2 fois le saut"], good: 1 },
        calc: { label: "Distance jusqu'aux " + obj + " (en m, au dixième)", value: v, round: 0.1 },
        reveal: "Saut : " + M(k + " \\cdot " + N(w) + " = " + N(k * w)) + " m. Les deux triangles (yeux–pouce et pouce–" + obj + ") sont semblables : " + M("\\frac{D}{" + N(k * w) + "} = \\frac{" + bras + "}{" + N(yeux) + "}") + ", donc " + M("D \\approx " + N(v)) + " m. Le rapport bras / écart des yeux vaut environ 10 chez presque tout le monde : distance ≈ 10 fois le saut." };
    } });
  // ===================== 06.12 soir (session principale, lot 6 : surtout « Maths de tous les jours ») =====================
  add({ key: "moule", fam: "quotidien", uses: ["disque"], outil: "l'aire du disque : la quantité suit l'aire, donc le carré du diamètre, pas le diamètre lui-même.",
    make() {
      const a = pk([18, 20, 22]), b = a + pk([4, 6, 8]), f = r6((b / a) ** 2), v = Math.round((f - 1) * 100), d = Math.round(((b - a) / a) * 100);
      return { titre: "Le grand moule", q: "Une recette de gâteau est prévue pour un moule rond de " + M(N(a) + "\\ \\text{cm}") + " de diamètre. Tu n'as qu'un moule de " + M(N(b) + "\\ \\text{cm}") + ", et tu veux la même épaisseur de gâteau.",
        bet: { q: "Le diamètre augmente d'environ " + pc(d) + ". Les ingrédients doivent augmenter…", choices: ["d'environ " + pc(d) + " aussi", "de nettement plus que " + pc(d), "de nettement moins que " + pc(d)], good: 1 },
        calc: { label: "Augmentation des ingrédients (en %, à l'unité)", value: v, round: 1 },
        reveal: "La quantité de pâte suit l'aire du disque, " + M("\\pi r^2") + " : elle est multipliée par " + M("\\left(\\frac{" + b + "}{" + a + "}\\right)^2 \\approx " + N(f, 2)) + ", soit environ " + pc(v) + " de plus. Quand les longueurs augmentent d'un facteur k, les aires augmentent de k²." };
    } });
  add({ key: "echelle4", fam: "quotidien", uses: ["pyth"], outil: "le théorème de Pythagore : l'échelle est l'hypoténuse, le mur et le sol les deux autres côtés.",
    make() {
      const L = pk([3, 4, 5, 6, 8]), d = L / 4, h = Math.round(Math.sqrt(L * L - d * d) * 100) / 100;
      return { titre: "La règle du quart", q: "Règle de sécurité : le pied d'une échelle doit être à environ un quart de sa longueur du mur. Ton échelle mesure " + M(N(L) + "\\ \\text{m}") + " ; tu poses donc son pied à " + M(N(d) + "\\ \\text{m}") + " du mur.",
        bet: { q: "Jusqu'où l'échelle monte-t-elle sur le mur ?", choices: ["Environ les trois quarts de sa longueur", "Presque toute sa longueur", "À peu près la moitié de sa longueur"], good: 1 },
        calc: { label: "Hauteur atteinte sur le mur (en m, au centième)", value: h, round: 0.01 },
        reveal: "Pythagore : " + M("h = \\sqrt{" + N(L) + "^2 - " + N(d) + "^2} = \\sqrt{" + N(L * L - d * d) + "} \\approx " + N(h)) + " m, soit environ " + pc(Math.round((h / L) * 100)) + " de la longueur de l'échelle. Écarter le pied d'un quart ne fait presque rien perdre en hauteur." };
    } });
  add({ key: "autoroute", fam: "quotidien", uses: ["vitesse"], outil: "la vitesse : durée = distance ÷ vitesse ; rouler un peu plus vite fait gagner bien peu de temps sur un trajet court.",
    make() {
      const d = pk([30, 40, 45, 60]), t1 = (d / 110) * 60, t2 = (d / 120) * 60, v = Math.round((t1 - t2) * 10) / 10;
      return { titre: "Rouler plus vite", q: "Sur un trajet de " + M(N(d) + "\\ \\text{km}") + ", une conductrice hésite entre rouler à " + M("110\\ \\text{km/h}") + " ou à " + M("120\\ \\text{km/h}") + " (vitesses constantes).",
        bet: { q: "En roulant à 120 au lieu de 110, elle gagne environ…", choices: ["10 minutes", "5 minutes", "moins de 3 minutes"], good: 2 },
        calc: { label: "Temps gagné (en minutes, au dixième)", value: v, round: 0.1 },
        reveal: "À 110 : " + M("\\frac{" + d + "}{110} \\cdot 60 \\approx " + N(t1, 1)) + " min. À 120 : " + M("\\frac{" + d + "}{120} \\cdot 60 = " + N(t2, 1)) + " min. Gain : environ " + T(v) + " min, alors que la consommation d'essence et le risque d'accident, eux, augmentent nettement." };
    } });
  add({ key: "bougies", fam: "enigme", uses: [], outil: "la somme 1 + 2 + … + n = n(n + 1) ÷ 2, l'astuce du petit Gauss : on associe le premier et le dernier, le deuxième et l'avant-dernier…",
    make() {
      const n = pk([11, 12, 13, 14, 15, 16]), v = (n * (n + 1)) / 2;
      return { titre: "Toutes les bougies", q: "À chaque anniversaire, depuis le premier, on souffle autant de bougies que son âge. Le jour de tes " + n + " ans, tu te demandes combien de bougies tu as soufflées en tout.",
        bet: { q: "En tout, depuis tes 1 an, tu as soufflé…", choices: ["moins de 100 bougies", "entre 100 et 130 bougies", "plus de 130 bougies"], good: v < 100 ? 0 : v <= 130 ? 1 : 2 },
        calc: { label: "Nombre total de bougies", value: v },
        reveal: M("1 + 2 + \\dots + " + n) + " : on associe 1 et " + n + ", 2 et " + (n - 1) + "… chaque paire vaut " + (n + 1) + ". Les " + n + " nombres forment " + T(n / 2) + " paires de ce genre : " + M("\\frac{" + n + " \\cdot " + (n + 1) + "}{2} = " + N(v)) + " bougies." };
    } });
  add({ key: "batterie", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité par morceaux : la charge est régulière jusqu'à 80 %, puis bien plus lente.",
    make() {
      const a = pk([40, 48, 60]), b = pk([30, 40, 45]), m1 = (50 * a) / 80, m2 = (30 * a) / 80 + b, v = Math.round(m2 * 10) / 10;
      return { titre: "Les derniers 20 %", q: "Un téléphone charge régulièrement de 0 % à 80 % en " + M(N(a) + "\\ \\text{min}") + ". Pour protéger la batterie, il ralentit ensuite : de 80 % à 100 %, il met " + M(N(b) + "\\ \\text{min}") + ".",
        bet: { q: "Passer de 50 % à 100 % prend…", choices: ["autant de temps que de 0 % à 50 %", "plus de temps que de 0 % à 50 %", "moins de temps que de 0 % à 50 %"], good: 1 },
        calc: { label: "Durée de la charge de 50 % à 100 % (en minutes, au dixième)", value: v, round: 0.1 },
        reveal: "Jusqu'à 80 %, chaque % prend " + M("\\frac{" + a + "}{80}") + " min : de 0 % à 50 %, " + M("50 \\cdot \\frac{" + a + "}{80} = " + N(m1, 1)) + " min. De 50 % à 100 % : " + M("30 \\cdot \\frac{" + a + "}{80} + " + b + " = " + N(v, 1)) + " min, bien plus. D'où le conseil : un téléphone se recharge vite… jusqu'à 80 %." };
    } });
  add({ key: "film24", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité : nombre d'images = images par seconde × durée en secondes (on convertit d'abord les heures).",
    make() {
      const [f, lab] = pk([[24, "un film de cinéma, à 24 images par seconde"], [25, "un film à la télévision européenne, à 25 images par seconde"], [30, "une vidéo de téléphone, à 30 images par seconde"]]), m = pk([90, 100, 110, 120]), v = f * m * 60;
      return { titre: "Toutes ces images", q: "Une vidéo n'est qu'une suite d'images fixes qui défilent très vite. Tu regardes " + lab + ", qui dure " + M(N(m) + "\\ \\text{min}") + ".",
        bet: { q: "Combien d'images fixes as-tu vues ?", choices: ["Environ " + T(Math.round(v / 10000) * 1000), "Environ " + T(Math.round(v / 1000) * 1000), "Environ " + T(Math.round(v / 100) * 1000)], good: 1 },
        calc: { label: "Nombre d'images", value: v },
        reveal: M(N(m) + "\\ \\text{min} = " + N(m * 60) + "\\ \\text{s}") + ", donc " + M(N(f) + " \\cdot " + N(m * 60) + " = " + N(v)) + " images. Ton cerveau les fond en un mouvement continu." };
    } });
  add({ key: "mp3", fam: "quotidien", uses: ["decmul"], outil: "les unités du numérique : 1 octet = 8 bits, et un débit en kilobits par seconde se multiplie par la durée.",
    make() {
      const k = pk([128, 160, 192, 256, 320]), s = pk([150, 180, 210, 240]), v = Math.round((k * 1000 * s) / 8 / 1e6 * 100) / 100;
      return { titre: "Le poids d'une chanson", q: "Une chanson de " + M(N(Math.floor(s / 60)) + "\\ \\text{min}\\ " + (s % 60 ? N(s % 60) + "\\ \\text{s}" : "")) + " est enregistrée en MP3 à " + M(N(k) + "\\ \\text{kbit/s}") + " (kilobits par seconde). 1 octet = 8 bits ; 1 Mo = " + M("1\\text{'}000\\text{'}000") + " octets.",
        bet: { q: "Quelle place prend-elle environ ?", choices: ["Quelques dixièmes de Mo", "Quelques Mo", "Quelques dizaines de Mo"], good: 1 },
        calc: { label: "Taille du fichier (en Mo, au centième)", value: v, round: 0.01 },
        reveal: M(N(k) + "\\ \\text{kbit/s} \\cdot " + N(s) + "\\ \\text{s} = " + N(k * s) + "\\ \\text{kbit}") + ", soit " + M(N(k * s * 1000) + " \\div 8 = " + N(k * s * 125)) + " octets, environ " + T(v) + " Mo. Le piège : les bits et les octets, qui diffèrent d'un facteur 8." };
    } });
  add({ key: "montre", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité : un petit écart régulier, multiplié par un grand nombre de jours, devient grand.",
    make() {
      let s, j; do { s = pk([2, 3, 5, 8, 10]); j = pk([30, 90, 365]); } while (s * j < 120); const v = Math.round(((s * j) / 60) * 10) / 10;
      return { titre: "La montre qui retarde", q: "Une montre mécanique retarde de " + M(N(s) + "\\ \\text{s}") + " par jour. Personne ne la remet à l'heure pendant " + (j === 365 ? "un an (365 jours)" : M(N(j)) + " jours") + ".",
        bet: { q: "À la fin, quel est son retard ?", choices: ["Moins d'une minute", "Quelques minutes, voire plus", "Plus d'une heure"], good: s * j > 3600 ? 2 : 1 },
        calc: { label: "Retard total (en minutes, au dixième)", value: v, round: 0.1 },
        reveal: M(N(s) + " \\cdot " + N(j) + " = " + N(s * j)) + " s, soit " + M(N(s * j) + " \\div 60 \\approx " + N(v)) + " min. Les montres certifiées « chronomètre » ne doivent pas s'écarter de plus de quelques secondes par jour." };
    } });
  // ===================== 06.12 soir (session principale, lot 7) =====================
  add({ key: "deuxenfants", fam: "paradoxe", uses: ["proba"], outil: "les probabilités : on liste toutes les issues également probables, puis on ne garde que celles qui respectent l'information donnée.",
    make() {
      const n = pk([2, 3]), tot = 2 ** n - 1, v = Math.round((1000 / tot)) / 10;
      return { titre: "Au moins une fille", q: "Une famille a " + n + " enfants. On sait seulement qu'il y a <b>au moins une fille</b> parmi eux. On suppose que chaque enfant est une fille ou un garçon avec la même probabilité, indépendamment des autres.",
        bet: { q: "Quelle est la probabilité que " + (n === 2 ? "les deux soient des filles" : "les trois soient des filles") + " ?", choices: [n === 2 ? "Une chance sur deux" : "Une chance sur quatre", n === 2 ? "Une chance sur trois" : "Une chance sur sept", n === 2 ? "Une chance sur quatre" : "Une chance sur huit"], good: 1 },
        calc: { label: "Probabilité (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Il y a " + M("2^{" + n + "} = " + (2 ** n)) + " issues également probables (" + (n === 2 ? "FF, FG, GF, GG" : "FFF, FFG, FGF, GFF, FGG, GFG, GGF, GGG") + "). « Au moins une fille » élimine seulement " + (n === 2 ? "GG" : "GGG") + " : il en reste " + tot + ", dont une seule avec que des filles. Probabilité : " + M("\\frac{1}{" + tot + "} \\approx " + N(v / 100, 3)) + ", soit " + pc(v) + ". L'information « au moins une » change tout." };
    } });
  add({ key: "sangjour", fam: "fermi", uses: ["decmul"], outil: "la multiplication : volume par battement × battements par minute × minutes par jour.",
    make() {
      const ml = pk([60, 70, 80]), b = pk([60, 70, 80]), v = Math.round((ml * b * 1440) / 1000);
      return { titre: "La pompe infatigable", q: "À chaque battement, ton cœur envoie environ " + M(N(ml) + "\\ \\text{mL}") + " de sang dans ton corps. Au repos, il bat environ " + b + " fois par minute.",
        bet: { q: "Combien de sang ton cœur pompe-t-il en une journée ?", choices: ["Environ une baignoire (quelques centaines de litres)", "Plusieurs milliers de litres", "Quelques dizaines de litres"], good: 1 },
        calc: { label: "Volume pompé en 24 h (en litres)", value: v, range: [Math.round(v * 0.9), Math.round(v * 1.1)] },
        reveal: "Par minute : " + M(N(ml) + " \\cdot " + b + " = " + N(ml * b)) + " mL. Par jour (1'440 minutes) : " + M(N(ml * b) + " \\cdot 1\\text{'}440 = " + N(ml * b * 1440)) + " mL, soit environ " + T(v) + " L. Pourtant, ton corps ne contient que 5 litres de sang environ : c'est toujours le même qui tourne, plus de mille fois par jour !" };
    } });
  add({ key: "rectangles", fam: "enigme", uses: [], outil: "le dénombrement : un rectangle est choisi par 2 lignes verticales et 2 lignes horizontales du quadrillage.",
    make() {
      const [c, l] = pk([[2, 2], [3, 2], [3, 3], [4, 2], [4, 3]]), C = ((c + 1) * c) / 2, L = ((l + 1) * l) / 2, v = C * L;
      return { titre: "Combien de rectangles ?", q: "On dessine un quadrillage de " + c + " cases de large et " + l + " cases de haut. On compte <b>tous</b> les rectangles qu'on peut voir, petits et grands (une case seule, deux cases côte à côte, le grand rectangle entier…).",
        bet: { q: "Combien y en a-t-il ?", choices: ["Autant que de cases : " + c * l, "Un peu plus que de cases", "Bien plus que le double du nombre de cases"], good: 2 },
        calc: { label: "Nombre total de rectangles", value: v },
        reveal: "Un rectangle est déterminé par 2 des " + (c + 1) + " lignes verticales (" + C + " choix) et 2 des " + (l + 1) + " lignes horizontales (" + L + " choix) : " + M(N(C) + " \\cdot " + N(L) + " = " + N(v)) + " rectangles. Les carrés comptent aussi : un carré est un rectangle !" };
    } });
  add({ key: "verreocean", fam: "paradoxe", uses: ["sci"], outil: "la notation scientifique : comparer deux nombres gigantesques en comparant leurs exposants.",
    make() {
      const mL = pk([200, 250, 300]), mol = (mL / 18) * 6.02e23, e = Math.floor(Math.log10(mol)), verres = 1.3e21 / (mL / 1000), ev = Math.floor(Math.log10(verres));
      return { titre: "Un verre contre l'océan", q: "Un verre contient " + M(N(mL) + "\\ \\text{mL}") + " d'eau, soit environ " + M(N(mL / 18, 1) + "\\ \\text{moles}") + " de molécules (une mole = " + M("6{,}02 \\cdot 10^{23}") + " molécules). Les océans contiennent environ " + M("1{,}3 \\cdot 10^{21}") + " litres d'eau.",
        bet: { q: "Qu'y a-t-il le plus ?", choices: ["De verres d'eau dans les océans", "De molécules d'eau dans un seul verre", "À peu près autant des deux"], good: 1 },
        calc: { label: "Molécules dans le verre : écris-les sous la forme a · 10ⁿ. Que vaut n ?", value: e },
        reveal: "Molécules : " + M(N(mL / 18, 1) + " \\cdot 6{,}02 \\cdot 10^{23} \\approx " + N(mol / 10 ** e, 1) + " \\cdot 10^{" + e + "}") + ". Verres dans les océans : " + M("1{,}3 \\cdot 10^{21} \\div " + N(mL / 1000) + " \\approx " + N(verres / 10 ** ev, 1) + " \\cdot 10^{" + ev + "}") + ". Il y a environ " + (e - ev === 3 ? "mille" : "des milliers de") + " fois plus de molécules dans un verre que de verres dans les océans !" };
    } });
  add({ key: "cups", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité : convertir une unité de mesure, c'est multiplier par un coefficient fixe (1 cup ≈ 2,4 dL).",
    make() {
      const [q, ing] = pk([[1.5, "de farine"], [0.75, "de sucre"], [2, "de lait"], [1.25, "de flocons d'avoine"], [0.5, "d'huile"]]), v = Math.round(q * 2.4 * 100) / 100;
      return { titre: "La recette américaine", q: "Une recette américaine de pancakes demande " + M(N(q)) + " cup " + ing + ". Une « cup » est une tasse de mesure d'environ " + M("2{,}4\\ \\text{dL}") + ". Ton verre doseur est gradué en décilitres.",
        bet: { q: "Combien de décilitres faut-il mesurer ?", choices: ["Le même nombre : " + N(q) + " dL", "Environ " + Math.round(q * 2.4) + " à " + (Math.round(q * 2.4) + 1) + " dL", "Plus de " + Math.round(q * 2.4 * 4) + " dL"].map((s) => s.replace("{,}", ",")), good: 1 },
        calc: { label: "Quantité à mesurer (en dL, au centième)", value: v, round: 0.01 },
        reveal: M(N(q) + " \\cdot 2{,}4 = " + N(v)) + " dL. Attention, en cuisine, la cup mesure un volume, pas une masse : une cup de farine pèse bien moins qu'une cup de sucre." };
    } });
  // ===================== 06.12 soir (session principale, lot 8) =====================
  add({ key: "marches", fam: "enigme", uses: [], outil: "le dénombrement par récurrence : pour arriver à la marche n, on vient de la marche n − 1 ou de la marche n − 2, donc on additionne (suite de Fibonacci).",
    make() {
      const n = pk([5, 6, 7, 8, 9, 10]), F = [1, 1]; for (let i = 2; i <= n; i++) F.push(F[i - 1] + F[i - 2]); const v = F[n];
      return { titre: "Une ou deux marches", q: "Pour monter un escalier de " + n + " marches, tu montes à chaque pas <b>une ou deux</b> marches, comme tu veux. Par exemple, pour 3 marches : 1 + 1 + 1, 1 + 2 ou 2 + 1, soit 3 façons.",
        bet: { q: "De combien de façons peux-tu monter les " + n + " marches ?", choices: ["Moins de " + n * 2, "Entre " + n * 2 + " et " + n * 6, "Plus de " + n * 6], good: v < n * 2 ? 0 : v <= n * 6 ? 1 : 2 },
        calc: { label: "Nombre de façons", value: v },
        reveal: "Pour arriver à une marche, on vient de celle juste en dessous ou de celle d'avant : on additionne les deux nombres précédents. 1 marche : 1 ; 2 marches : 2 ; puis " + F.slice(3, n + 1).join(", ") + ". Ce sont les nombres de Fibonacci !" };
    } });
  add({ key: "rattraper", fam: "paradoxe", sys: "CH", uses: ["diagr"], outil: "la moyenne : somme des notes ÷ nombre de notes ; chaque nouvelle note pèse de moins en moins.",
    make() {
      let k, m, but, S, n; do { k = pk([3, 4, 5, 6]); m = pk([3.5, 3.75, 4]); but = m + 0.5; S = k * m; n = 0; while ((S + 6 * n) / (k + n) < but - 1e-9) n++; } while (n < 2);
      return { titre: "Remonter sa moyenne", q: "Après " + k + " évaluations, ta moyenne est de " + T(m) + ". Tu veux atteindre " + T(but) + ", et tu es sûr d'avoir 6 (la note maximale) à toutes les prochaines.",
        bet: { q: "Combien de 6 faut-il au minimum ?", choices: ["Un seul suffit", "Il en faut plusieurs", "C'est impossible"], good: n === 1 ? 0 : 1 },
        calc: { label: "Nombre minimal de 6", value: n },
        reveal: "Somme actuelle : " + M(k + " \\cdot " + N(m) + " = " + N(S)) + ". Avec " + n + " fois 6 : " + M("\\frac{" + N(S) + " + " + 6 * n + "}{" + (k + n) + "} = " + N((S + 6 * n) / (k + n), 2)) + (n > 1 ? ", alors qu'avec " + (n - 1) + " seulement : " + M("\\frac{" + N(S) + " + " + 6 * (n - 1) + "}{" + (k + n - 1) + "} \\approx " + N((S + 6 * (n - 1)) / (k + n - 1), 2)) : "") + ". Plus il y a de notes, plus il est difficile de faire bouger la moyenne." };
    } });
  add({ key: "foule", fam: "fermi", uses: ["decmul"], outil: "l'aire du rectangle et la densité : nombre de personnes = aire × personnes par m².",
    make() {
      const [L, l] = pk([[105, 68], [100, 64], [110, 70]]), d = pk([2, 3, 4]), v = L * l * d;
      return { titre: "Un terrain plein à craquer", q: "Pour un concert, une foule debout occupe tout un terrain de football de " + M(N(L) + "\\ \\text{m}") + " sur " + M(N(l) + "\\ \\text{m}") + ". Dans une foule serrée, on compte environ " + d + " personnes par mètre carré.",
        bet: { q: "Combien de personnes tiennent sur le terrain ?", choices: ["Quelques milliers", "Quelques dizaines de milliers", "Des centaines de milliers"], good: 1 },
        calc: { label: "Nombre de personnes", value: v, range: [Math.round(v * 0.9), Math.round(v * 1.1)] },
        reveal: "Aire : " + M(N(L) + " \\cdot " + N(l) + " = " + N(L * l)) + " m². Personnes : " + M(N(L * l) + " \\cdot " + d + " = " + N(v)) + ". C'est ainsi que les organisateurs et la police estiment la taille d'une foule : aire occupée × densité." };
    } });
  add({ key: "pack6", fam: "arnaque", uses: ["pct"], outil: "les pourcentages : « 6 pour le prix de 5 », c'est payer 5/6 du prix, soit une réduction d'environ 16,7 %.",
    make() {
      const [a, b] = pk([[6, 5], [3, 2], [4, 3], [5, 4]]), r = Math.round((1000 * (a - b)) / a) / 10, p = pk([10, 15, 20, 25, 30]);
      return { titre: "Le lot ou la réduction ?", q: "Deux magasins vendent les mêmes boîtes au même prix de départ. Le premier propose « " + a + " boîtes pour le prix de " + b + " ». Le second fait " + pc(p) + " de réduction sur chaque boîte. Tu as besoin de " + a + " boîtes.",
        bet: { q: "Quelle offre est la meilleure ?", choices: ["Le lot « " + a + " pour " + b + " »", "La réduction de " + p + " %", "C'est exactement pareil"], good: r > p ? 0 : r < p ? 1 : 2 },
        calc: { label: "Réduction réelle du lot (en %, au dixième)", value: r, round: 0.1 },
        reveal: "Avec le lot, tu paies " + b + " boîtes sur " + a + " : la réduction vaut " + M("\\frac{" + (a - b) + "}{" + a + "} \\approx " + N(r / 100, 3)) + ", soit " + pc(r) + ". " + (r > p ? "C'est mieux que " + pc(p) + "." : r < p ? "C'est moins bien que " + pc(p) + "." : "C'est pareil.") + " Mais attention : un lot n'est intéressant que si tu as vraiment besoin de toutes les boîtes." };
    } });
  add({ key: "lecture", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité : durée = nombre de mots ÷ vitesse de lecture.",
    make() {
      const m = pk([40000, 60000, 80000, 100000]), w = pk([200, 250, 300]), j = pk([15, 20, 30]), t = m / w, v = Math.ceil(t / j);
      return { titre: "Finir le roman", q: "Un roman compte environ " + T(m) + " mots. Tu lis environ " + w + " mots par minute, et tu lis " + j + " minutes chaque soir.",
        bet: { q: "En combien de soirs finis-tu le livre ?", choices: ["Moins d'une semaine", "Entre une et quatre semaines", "Plus de quatre semaines"], good: v < 7 ? 0 : v <= 28 ? 1 : 2 },
        calc: { label: "Nombre de soirs nécessaires", value: v },
        reveal: "Durée de lecture : " + M(N(m) + " \\div " + w + " " + (Number.isInteger(t) ? "=" : "\\approx") + " " + N(t, 1)) + " minutes. À " + j + " minutes par soir : " + M(N(t, 1) + " \\div " + j + " \\approx " + N(t / j, 2)) + ", donc " + v + " soirs (on arrondit au-dessus : le dernier soir n'est pas complet)." };
    } });
  // ===================== 06.12 soir (session principale, lot 9) =====================
  add({ key: "feuille", fam: "fermi", uses: ["decdiv"], outil: "la division : épaisseur d'une feuille = épaisseur de la pile ÷ nombre de feuilles.",
    make() {
      const [n, h] = pk([[500, 5], [500, 4.8], [250, 2.5], [400, 4.4]]), v = Math.round((h * 10 * 1000) / n) / 1000;
      return { titre: "L'épaisseur d'une feuille", q: "Une ramette de " + n + " feuilles de papier mesure " + M(N(h) + "\\ \\text{cm}") + " d'épaisseur. Impossible de mesurer une seule feuille à la règle… mais on peut calculer.",
        bet: { q: "Quelle est l'épaisseur d'une feuille ?", choices: ["Environ 1 mm", "Environ un dixième de millimètre", "Environ un centième de millimètre"], good: 1 },
        calc: { label: "Épaisseur d'une feuille (en mm, au millième)", value: v, range: [Math.round(v * 900) / 1000, Math.round(v * 1100) / 1000] },
        reveal: M(N(h) + "\\ \\text{cm} = " + N(h * 10) + "\\ \\text{mm}") + ", et " + M(N(h * 10) + " \\div " + n + " = " + N(v)) + " mm. Pour mesurer une chose trop petite, on en mesure beaucoup à la fois, puis on divise : c'est ainsi qu'on mesure aussi l'épaisseur d'un cheveu ou d'une pièce." };
    } });
  add({ key: "spaghetti", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions : longueur totale = nombre de brins × longueur d'un brin.",
    make() {
      const g = pk([500, 1000]), b = pk([0.8, 1, 1.2]), L = pk([25, 26]), n = Math.round(g / b), v = Math.round((n * L) / 100);
      return { titre: "Le paquet de spaghettis", q: "Un paquet de spaghettis pèse " + M(N(g) + "\\ \\text{g}") + ". Un spaghetti sec pèse environ " + M(N(b) + "\\ \\text{g}") + " et mesure " + M(N(L) + "\\ \\text{cm}") + ". On met tous les spaghettis du paquet bout à bout.",
        bet: { q: "Quelle longueur obtient-on ?", choices: ["Environ 10 m", "Une centaine de mètres ou plus", "Plus de 10 km"], good: 1 },
        calc: { label: "Longueur totale (en m)", value: v, range: [Math.round(v * 0.9), Math.round(v * 1.1)] },
        reveal: "Nombre de brins : " + M(N(g) + " \\div " + N(b) + " \\approx " + N(n)) + ". Longueur : " + M(N(n) + " \\cdot " + L + " = " + N(n * L)) + " cm, soit environ " + T(v) + " m, la longueur d'un terrain de football ou plus !" };
    } });
  add({ key: "sondage", fam: "arnaque", uses: ["rac"], outil: "la racine carrée : la marge d'erreur d'un sondage vaut environ 1 ÷ √n ; pour la diviser par 2, il faut 4 fois plus de personnes.",
    make() {
      const n = pk([100, 400, 625, 1000, 2500]), v = Math.round(1000 / Math.sqrt(n)) / 10, p = pk([51, 52, 53]);
      return { titre: "Le sondage serré", q: "Un sondage interroge " + T(n) + " personnes au hasard. Résultat : " + pc(p) + " pour le oui. Le journal titre : « Le oui va gagner ! » La marge d'erreur d'un tel sondage vaut environ " + M("\\frac{1}{\\sqrt{n}}") + ", où n est le nombre de personnes interrogées.",
        bet: { q: "Le titre du journal est-il justifié ?", choices: ["Oui, " + p + " % c'est plus de la moitié", "Non, c'est dans la marge d'erreur", "Oui, si la marge est de 1 %"], good: p - v > 50 ? 0 : 1 },
        calc: { label: "Marge d'erreur (en points de %, au dixième)", value: v, round: 0.1 },
        reveal: M("\\frac{1}{\\sqrt{" + N(n) + "}} = \\frac{1}{" + N(Math.sqrt(n), 1) + "} \\approx " + N(v / 100, 3)) + ", soit environ " + pc(v) + ". Le vrai résultat est donc probablement entre " + pc(Math.round((p - v) * 10) / 10) + " et " + pc(Math.round((p + v) * 10) / 10) + " : " + (p - v > 50 ? "le oui reste au-dessus de 50 %, le titre se défend." : "le non pourrait très bien gagner. Le titre est trompeur.") };
    } });
  add({ key: "coupes", fam: "enigme", uses: [], outil: "la régularité : la n-ième coupe droite croise au plus les n − 1 précédentes et ajoute au plus n morceaux.",
    make() {
      const n = pk([3, 4, 5, 6, 7]), v = (n * (n + 1)) / 2 + 1;
      return { titre: "Une crêpe en morceaux", q: "Avec " + n + " coupes bien droites (sans déplacer les morceaux), tu veux découper une grande crêpe ronde en un <b>maximum</b> de morceaux, pas forcément égaux.",
        bet: { q: "Combien de morceaux au maximum ?", choices: ["Le double du nombre de coupes : " + 2 * n, "Plus que le double", "Moins que le double"], good: v > 2 * n ? 1 : v === 2 * n ? 0 : 2 },
        calc: { label: "Nombre maximal de morceaux", value: v },
        reveal: "1 coupe : 2 morceaux. Chaque nouvelle coupe croise toutes les précédentes et ajoute un morceau de plus que la précédente : 2, 4, 7, 11, 16, 22, 29… Avec " + n + " coupes : " + M("1 + 1 + 2 + \\dots + " + n + " = 1 + \\frac{" + n + " \\cdot " + (n + 1) + "}{2} = " + v) + ". Les parts sont très inégales : c'est un maximum, pas un partage équitable !" };
    } });
  add({ key: "ampoule", fam: "quotidien", uses: ["decmul"], outil: "l'énergie : puissance (W) × durée (h) = énergie (Wh) ; 1 kWh = 1'000 Wh.",
    make() {
      const P = pk([40, 60, 75]), L = pk([6, 8, 10]), h = pk([3, 4, 5]), v = Math.round(((P - L) * h * 365) / 100) / 10;
      return { titre: "Changer une ampoule", q: "Une ancienne ampoule de " + M(N(P) + "\\ \\text{W}") + " est remplacée par une ampoule LED de " + M(N(L) + "\\ \\text{W}") + " qui éclaire autant. Elle est allumée " + h + " heures par jour, toute l'année.",
        bet: { q: "Combien d'énergie économise-t-on en un an ?", choices: ["Quelques kWh", "Entre 20 et 200 kWh", "Plusieurs milliers de kWh"], good: 1 },
        calc: { label: "Énergie économisée en un an (en kWh, au dixième)", value: v, round: 0.1 },
        reveal: "Différence de puissance : " + M(N(P) + " - " + N(L) + " = " + N(P - L)) + " W. Par an : " + M(N(P - L) + " \\cdot " + h + " \\cdot 365 = " + N((P - L) * h * 365)) + " Wh, soit environ " + T(v) + " kWh. Pour une seule ampoule ! Multiplie par le nombre d'ampoules d'un logement." };
    } });
  // ===================== 06.12 soir (session principale, lot 10) =====================
  add({ key: "choc", fam: "paradoxe", uses: ["puiss"], outil: "les puissances : l'énergie d'un choc croît comme le carré de la vitesse ; vitesse × k donne énergie × k².",
    make() {
      const [a, b] = pk([[30, 50], [30, 60], [50, 70], [40, 80], [80, 120]]), v = Math.round(((b / a) ** 2) * 100) / 100;
      return { titre: "Un peu plus vite", q: "L'énergie d'une voiture en mouvement (celle qui doit être absorbée en cas de choc) est proportionnelle au <b>carré</b> de sa vitesse. Une voiture roule à " + M(N(b) + "\\ \\text{km/h}") + " au lieu de " + M(N(a) + "\\ \\text{km/h}") + ".",
        bet: { q: "Son énergie est multipliée par…", choices: ["environ " + N(Math.round((b / a) * 10) / 10).replace("{,}", ",") + ", comme la vitesse", "nettement plus que la vitesse", "moins que la vitesse"], good: 1 },
        calc: { label: "Facteur d'énergie (au centième)", value: v, round: 0.01 },
        reveal: "Vitesse multipliée par " + M("\\frac{" + b + "}{" + a + "} \\approx " + N(b / a, 2)) + ", énergie multipliée par " + M("\\left(\\frac{" + b + "}{" + a + "}\\right)^2 \\approx " + N(v)) + ". C'est pour cela que quelques km/h de plus rendent un accident bien plus grave, et que les distances de freinage s'allongent si vite." };
    } });
  add({ key: "dalle", fam: "quotidien", uses: ["vol"], outil: "le volume du pavé : longueur × largeur × épaisseur, toutes dans la même unité (ici le mètre).",
    make() {
      const L = pk([4, 5, 6]), l = pk([3, 4]), e = pk([10, 12, 15]), v = Math.round(L * l * (e / 100) * 100) / 100;
      return { titre: "La dalle de la terrasse", q: "On coule une dalle de béton de " + M(N(L) + "\\ \\text{m}") + " sur " + M(N(l) + "\\ \\text{m}") + ", épaisse de " + M(N(e) + "\\ \\text{cm}") + ". Un mètre cube de béton pèse environ 2,4 tonnes.",
        bet: { q: "Combien de béton faut-il commander ?", choices: ["Quelques litres", "Un ou quelques mètres cubes", "Plus de 10 m³"], good: 1 },
        calc: { label: "Volume de béton (en m³, au centième)", value: v, round: 0.01 },
        reveal: M(N(e) + "\\ \\text{cm} = " + N(e / 100) + "\\ \\text{m}") + ", donc " + M(N(L) + " \\cdot " + N(l) + " \\cdot " + N(e / 100) + " = " + N(v)) + " m³, soit environ " + T(Math.round(v * 2.4 * 10) / 10) + " tonnes. Le piège classique : oublier de convertir les centimètres en mètres, et commander 100 fois trop." };
    } });
  add({ key: "tourbriques", fam: "fermi", uses: ["decdiv"], outil: "la division et les conversions : nombre de briques = hauteur ÷ hauteur d'une brique, dans la même unité.",
    make() {
      const [H, lab] = pk([[330, "le sommet de la tour Eiffel (330 m)"], [4806, "le sommet du mont Blanc (4'806 m)"], [8849, "le sommet de l'Everest (8'849 m)"], [828, "le sommet de la plus haute tour du monde (828 m)"]]) /* 07.12 (testeur France, 5e ronde, n° 3) : Cervin servi en France, « de le sommet », tour Eiffel 324 / 330 m */, v = Math.round((H * 1000) / 9.6);
      return { titre: "Une tour de briques", q: "Une petite brique de construction en plastique mesure " + M("9{,}6\\ \\text{mm}") + " de haut. On empile des briques jusqu'à atteindre " + lab + ".",
        bet: { q: "Combien de briques faut-il environ ?", choices: ["Quelques milliers", "Des dizaines ou des centaines de milliers", "Des centaines de millions"], good: 1 },
        calc: { label: "Nombre de briques", value: v, range: [Math.round(v * 0.9), Math.round(v * 1.1)] },
        reveal: M(N(H) + "\\ \\text{m} = " + N(H * 1000) + "\\ \\text{mm}") + ", et " + M(N(H * 1000) + " \\div 9{,}6 \\approx " + N(v)) + " briques. Il faut toujours mettre les deux longueurs dans la même unité avant de diviser." };
    } });
  add({ key: "triple", fam: "arnaque", uses: ["pct"], outil: "les pourcentages d'évolution : augmentation en % = (nouveau − ancien) ÷ ancien × 100 ; doubler, c'est +100 %.",
    make() {
      const a = pk([20, 40, 50, 80]), k = pk([2, 2.5, 3, 4]), b = a * k, v = Math.round((k - 1) * 100);
      return { titre: "Le prix qui " + (k === 2 ? "double" : k === 3 ? "triple" : "s'envole"), q: "Un article coûtait " + T(a) + " unités il y a dix ans. Il en coûte aujourd'hui " + T(b) + ". Un journal annonce : « Hausse de " + pc(k * 100) + " ! »",
        bet: { q: "Le journal a-t-il raison ?", choices: ["Oui, le prix est multiplié par " + N(k).replace("{,}", ",") + ", donc +" + k * 100 + " %", "Non, la hausse est plus petite", "Non, la hausse est plus grande"], good: 1 },
        calc: { label: "Hausse réelle (en %)", value: v },
        reveal: "Hausse : " + M(N(b) + " - " + N(a) + " = " + N(b - a)) + ", et " + M("\\frac{" + N(b - a) + "}{" + N(a) + "} = " + N(k - 1)) + ", soit " + pc(v) + ". Multiplier par " + N(k).replace("{,}", ",") + ", c'est ajouter " + pc(v) + " : un prix qui double augmente de 100 %, pas de 200 %." };
    } });
  add({ key: "autonomie", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité : énergie = consommation aux 100 km × distance ÷ 100.",
    make() {
      const c = pk([15, 16, 18, 20]), d = pk([250, 300, 400, 450]), v = (c * d) / 100;
      return { titre: "La batterie de la voiture", q: "Une voiture électrique consomme environ " + M(N(c) + "\\ \\text{kWh}") + " aux 100 km. Son autonomie annoncée est de " + M(N(d) + "\\ \\text{km}") + ".",
        bet: { q: "Quelle est l'énergie stockée dans sa batterie ?", choices: ["Quelques kWh", "Plusieurs dizaines de kWh", "Des milliers de kWh"], good: 1 },
        calc: { label: "Énergie de la batterie (en kWh)", value: v, round: 0.1 },
        reveal: M("\\frac{" + N(c) + " \\cdot " + N(d) + "}{100} = " + N(v)) + " kWh. Par temps froid, la consommation augmente et l'autonomie baisse : avec " + M(N(c * 1.3, 1) + "\\ \\text{kWh}") + " aux 100 km, la même batterie ne tient plus que " + M(N(Math.round(v / (c * 1.3) * 100)) + "\\ \\text{km}") + " environ." };
    } });
  // ===================== 06.12 soir (session principale, lot 11) =====================
  add({ key: "iceberg", fam: "paradoxe", uses: ["pct"], outil: "les pourcentages : la part immergée d'un objet qui flotte = masse volumique de l'objet ÷ masse volumique du liquide.",
    make() {
      const g = pk([910, 917, 920]), w = pk([1020, 1025, 1028]), v = Math.round((1 - g / w) * 1000) / 10;
      return { titre: "La pointe de l'iceberg", q: "La glace a une masse volumique d'environ " + M(N(g) + "\\ \\text{kg/m}^3") + ", l'eau de mer d'environ " + M(N(w) + "\\ \\text{kg/m}^3") + ". Pour un objet qui flotte, la part immergée est égale au quotient de ces deux masses volumiques.",
        bet: { q: "Quelle part d'un iceberg dépasse de l'eau ?", choices: ["Environ la moitié", "Environ un dixième", "Environ un tiers"], good: 1 },
        calc: { label: "Part visible (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Part immergée : " + M("\\frac{" + N(g) + "}{" + N(w) + "} \\approx " + N(g / w, 3)) + ", soit environ " + pc(Math.round(1000 * g / w) / 10) + ". Il ne reste que " + pc(v) + " au-dessus de l'eau : d'où l'expression « la partie visible de l'iceberg »." };
    } });
  add({ key: "anagrammes", fam: "enigme", uses: [], outil: "le dénombrement : n objets différents se rangent de n × (n − 1) × … × 2 × 1 façons (factorielle).",
    make() {
      const w = pk(["CHAT", "LIVRE", "MATHS", "NOMBRE", "PLANTE"]), n = w.length; let v = 1; for (let i = 2; i <= n; i++) v *= i;
      return { titre: "Mélanger les lettres", q: "On écrit les " + n + " lettres du mot <b>" + w + "</b> dans tous les ordres possibles, même ceux qui ne veulent rien dire (" + w.split("").reverse().join("") + ", par exemple).",
        bet: { q: "Combien de « mots » obtient-on ?", choices: ["Moins de 50", "Entre 50 et 500", "Plus de 500"], good: v < 50 ? 0 : v <= 500 ? 1 : 2 },
        calc: { label: "Nombre d'ordres possibles", value: v },
        reveal: "Il y a " + n + " choix pour la 1re lettre, " + (n - 1) + " pour la 2e, et ainsi de suite : " + M(Array.from({ length: n }, (_, i) => n - i).join(" \\cdot ") + " = " + N(v)) + ". Ajouter une seule lettre multiplie le nombre de mots par la nouvelle longueur !" };
    } });
  add({ key: "melange", fam: "paradoxe", uses: ["sci"], outil: "la notation scientifique : n! = 1 × 2 × … × n devient vite gigantesque ; on lit sa taille dans l'exposant de 10.",
    make() {
      const n = pk([32, 36, 52]); let L = 0; for (let i = 2; i <= n; i++) L += Math.log10(i); const e = Math.floor(L), a = 10 ** (L - e);
      return { titre: "Un mélange jamais vu", q: "Un jeu de " + n + " cartes peut être rangé dans " + M(n + "! = 1 \\cdot 2 \\cdot 3 \\cdot \\ldots \\cdot " + n) + " ordres différents. Tu le mélanges bien.",
        bet: { q: "Ce nombre d'ordres possibles est…", choices: ["de l'ordre du million", "plus grand que le nombre de grains de sable de toutes les plages de la Terre", "à peu près le nombre d'humains sur Terre"], good: 1 },
        calc: { label: "Écris " + n + "! sous la forme a · 10ⁿ. Que vaut l'exposant ?", value: e },
        reveal: M(n + "! \\approx " + N(a, 1) + " \\cdot 10^{" + e + "}") + ". Les grains de sable des plages, c'est environ " + M("10^{19}") + ". Ton mélange est donc très probablement un ordre que personne n'a jamais obtenu dans toute l'histoire des cartes !" };
    } });
  // ===================== 06.12 soir (session principale, lot 12) =====================
  add({ key: "escalator", fam: "enigme", uses: [], outil: "les débits qui s'additionnent : en 1 seconde, on fait 1/a du trajet grâce à l'escalator et 1/b grâce à ses jambes.",
    make() {
      const [a, b] = pk([[60, 30], [60, 40], [90, 60], [120, 60], [40, 60]]), v = (a * b) / (a + b);
      return { titre: "Marcher sur l'escalator", q: "Immobile sur un escalator, tu montes en " + a + " secondes. À pied, sur le même escalator à l'arrêt, tu montes en " + b + " secondes. Aujourd'hui, l'escalator fonctionne et tu marches dessus.",
        bet: { q: "Combien de temps mets-tu ?", choices: ["La moyenne : " + (a + b) / 2 + " s", "Moins de " + Math.min(a, b) + " s", "La somme : " + (a + b) + " s"], good: 1 },
        calc: { label: "Durée de la montée (en s)", value: v },
        reveal: "En 1 seconde, l'escalator fait " + M("\\frac{1}{" + a + "}") + " du trajet et tes jambes " + M("\\frac{1}{" + b + "}") + ". Ensemble : " + M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "} = \\frac{" + (a + b) + "}{" + a * b + "} = \\frac{1}{" + v + "}") + ". Il faut donc " + v + " secondes, moins que chacun des deux seul : les efforts s'additionnent." };
    } });
  add({ key: "miroir", fam: "paradoxe", uses: ["thales"], outil: "le théorème de Thalès (ou la droite des milieux) : le rayon qui va de tes pieds au miroir puis à tes yeux touche le miroir à mi-hauteur.",
    make() {
      const h = pk([150, 160, 170, 180]), y = h - pk([10, 12]), v = h / 2;
      return { titre: "Se voir en entier", q: "Tu mesures " + M(N(h) + "\\ \\text{cm}") + " et tes yeux sont à " + M(N(y) + "\\ \\text{cm}") + " du sol. Tu veux te voir des pieds à la tête dans un miroir fixé bien droit au mur.",
        bet: { q: "Quelle hauteur de miroir faut-il au minimum ?", choices: ["Ta taille entière", "La moitié de ta taille", "Ça dépend de la distance au miroir"], good: 1 },
        calc: { label: "Hauteur minimale du miroir (en cm)", value: v },
        reveal: "Le rayon venu des pieds touche le miroir à mi-hauteur des yeux (" + M(N(y / 2) + "\\ \\text{cm}") + "), celui venu du sommet du crâne à mi-chemin entre le crâne et les yeux. Hauteur utile : " + M("\\frac{" + N(h) + "}{2} = " + N(v)) + " cm, et cela ne dépend pas de la distance au miroir ! Recule : tu ne te verras pas plus grand." };
    } });
  add({ key: "rouleau", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions : longueur = nombre de feuilles × longueur d'une feuille ; 100 cm = 1 m.",
    make() {
      const f = pk([150, 200, 250]), l = pk([11, 12, 13]), r = pk([4, 6, 8]), v = (f * l * r) / 100;
      return { titre: "Le rouleau qui se déroule", q: "Un rouleau de papier toilette compte " + f + " feuilles de " + M(N(l) + "\\ \\text{cm}") + ". Une famille en utilise " + r + " par semaine.",
        bet: { q: "Quelle longueur de papier la famille déroule-t-elle chaque semaine ?", choices: ["Une dizaine de mètres", "Une centaine de mètres ou plus", "Plus d'un kilomètre"], good: 1 },
        calc: { label: "Longueur par semaine (en m)", value: v },
        reveal: "Un rouleau : " + M(f + " \\cdot " + l + " = " + N(f * l)) + " cm, soit " + M(N(f * l / 100) + "\\ \\text{m}") + ". Par semaine : " + M(N(f * l / 100) + " \\cdot " + r + " = " + N(v)) + " m. En un an, plus de " + T(Math.floor(v * 52 / 1000)) + " km !" };
    } });
  add({ key: "trainavion", fam: "quotidien", uses: ["vitesse"], outil: "la vitesse : durée = distance ÷ vitesse, puis on ajoute les temps d'accès et d'attente.",
    make() {
      const d = pk([400, 500, 600]), vt = pk([200, 250]), ta = Math.round((d / vt) * 60) + 20, tv = Math.round((d / 750) * 60) + 150;
      return { titre: "Le train ou l'avion ?", q: "Deux villes sont à " + M(N(d) + "\\ \\text{km}") + ". Le train roule en moyenne à " + M(N(vt) + "\\ \\text{km/h}") + " de centre-ville à centre-ville, avec 20 minutes pour aller à la gare. L'avion vole à " + M("750\\ \\text{km/h}") + ", mais il faut compter 2 h 30 pour les trajets vers les aéroports, les contrôles et l'attente.",
        bet: { q: "Qui arrive le premier ?", choices: ["L'avion, bien plus rapide", "Le train", "Ils arrivent ensemble"], good: ta < tv ? 1 : ta > tv ? 0 : 2 },
        calc: { label: "Durée totale en train (en minutes)", value: ta },
        reveal: "Train : " + M("\\frac{" + d + "}{" + vt + "} = " + N(d / vt, 2)) + " h, soit " + (ta - 20) + " min, plus 20 : " + ta + " min. Avion : " + (tv - 150) + " min de vol plus 150 : " + tv + " min. Sur ces distances, ce sont les temps d'accès qui décident, pas la vitesse de pointe." };
    } });
  // ===================== 06.12 soir (session principale, lot 13) =====================
  add({ key: "tirage", fam: "paradoxe", uses: ["proba"], outil: "les probabilités : on compte les tirages où personne ne tombe sur son propre nom, puis on divise par le nombre total de tirages.",
    make() {
      const n = pk([3, 4, 5]), D = { 3: 2, 4: 9, 5: 44 }[n], F = { 3: 6, 4: 24, 5: 120 }[n], v = Math.round((1000 * (F - D)) / F) / 10;
      return { titre: "Le tirage au sort des cadeaux", q: n + " amis écrivent leur prénom sur un papier, mélangent les papiers, puis chacun en tire un au hasard : il offrira un cadeau à la personne tirée.",
        bet: { q: "Quelle est la probabilité qu'au moins une personne tire son propre nom ?", choices: ["Très faible, moins de 10 %", "Plus d'une chance sur deux", "Exactement " + pc(Math.round(1000 / n) / 10)], good: 1 },
        calc: { label: "Probabilité (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Il y a " + M(n + "! = " + F) + " tirages possibles, dont " + D + " seulement où personne ne tombe sur soi. Probabilité qu'au moins un tombe sur lui : " + M("\\frac{" + F + " - " + D + "}{" + F + "} = \\frac{" + (F - D) + "}{" + F + "} \\approx " + N(v / 100, 3)) + ", soit " + pc(v) + ". Et cela reste vers 63 % même avec 100 amis !" };
    } });
  add({ key: "bonhomme", fam: "paradoxe", uses: ["puiss"], outil: "les puissances : quand toutes les longueurs sont multipliées par k, le volume (et donc la masse) est multiplié par k³.",
    make() {
      const [a, b] = pk([[30, 60], [20, 50], [30, 45], [25, 50], [20, 60]]), v = Math.round(((b / a) ** 3) * 100) / 100;
      return { titre: "Le bonhomme de neige", q: "La tête d'un bonhomme de neige est une boule de " + M(N(a) + "\\ \\text{cm}") + " de diamètre ; le ventre, une boule de " + M(N(b) + "\\ \\text{cm}") + " de diamètre.",
        bet: { q: "Combien de fois le ventre est-il plus lourd que la tête ?", choices: ["Autant de fois que le diamètre est plus grand", "Bien plus que ça", "Un peu moins que ça"], good: 1 },
        calc: { label: "Rapport des masses (au centième)", value: v, round: 0.01 },
        reveal: "Diamètre multiplié par " + M("\\frac{" + b + "}{" + a + "}") + ", volume multiplié par " + M("\\left(\\frac{" + b + "}{" + a + "}\\right)^3 \\approx " + N(v)) + ". Voilà pourquoi la grosse boule du bas est si difficile à soulever !" };
    } });
  add({ key: "etages", fam: "enigme", uses: ["prop"], outil: "la proportionnalité… au bon endroit : la durée est proportionnelle au nombre d'étages à monter, pas au numéro de l'étage.",
    make() {
      const [a, b] = pk([[4, 7], [3, 9], [5, 9], [3, 7]]), t = pk([20, 30, 40]), v = (t * (b - 1)) / (a - 1);
      return { titre: "L'escalier de l'immeuble", q: "En montant à pied, tu vas du 1er au " + a + "e étage en " + t + " secondes. Tu continues au même rythme.",
        bet: { q: "Combien de temps faut-il pour aller du 1er au " + b + "e étage ?", choices: ["Proportionnel aux numéros : " + M("\\frac{" + b + "}{" + a + "} \\cdot " + t) + " s", "Plus que ça", "Moins que ça"], good: 1 },
        calc: { label: "Durée du 1er au " + b + "e étage (en s)", value: v },
        reveal: "Du 1er au " + a + "e, on monte " + (a - 1) + " étages, soit " + M(N(t / (a - 1), 2)) + " s par étage. Du 1er au " + b + "e, on en monte " + (b - 1) + " : " + M("\\frac{" + t + "}{" + (a - 1) + "} \\cdot " + (b - 1) + " = " + N(v)) + " s. Ce qui compte, ce sont les intervalles, pas les numéros (comme les piquets d'une clôture)." };
    } });
  // ===================== 06.12 soir (session principale, lot 14) =====================
  add({ key: "chute", fam: "paradoxe", uses: ["rac"], outil: "la racine carrée : la hauteur de chute vaut environ 5 × t² ; pour une hauteur k fois plus grande, la durée n'est multipliée que par √k.",
    make() {
      const [t1, k] = pk([[1, 4], [2, 4], [1, 9], [2, 9], [1, 16]]), h1 = 5 * t1 * t1, h2 = h1 * k, v = t1 * Math.sqrt(k);
      return { titre: "Une chute " + k + " fois plus haute", q: "Sans frottement de l'air, un caillou lâché tombe d'une hauteur d'environ " + M("5 \\cdot t^2") + " mètres en t secondes. Lâché de " + M(N(h1) + "\\ \\text{m}") + ", il touche le sol en " + t1 + " s. On le lâche maintenant de " + M(N(h2) + "\\ \\text{m}") + ".",
        bet: { q: "Combien de temps dure la chute ?", choices: [k + " fois plus : " + t1 * k + " s", "Bien moins que " + k + " fois plus", "Un peu plus que " + k + " fois plus"], good: 1 },
        calc: { label: "Durée de la chute (en s)", value: v },
        reveal: M("5 \\cdot t^2 = " + N(h2)) + " donne " + M("t^2 = " + N(h2 / 5)) + ", donc " + M("t = \\sqrt{" + N(h2 / 5) + "} = " + N(v)) + " s. Hauteur multipliée par " + k + ", durée multipliée par " + M("\\sqrt{" + k + "} = " + Math.sqrt(k)) + " seulement : le caillou va de plus en plus vite." };
    } });
  add({ key: "pelouse", fam: "quotidien", uses: ["puiss"], outil: "les aires : si les longueurs sont multipliées par k, l'aire (et le temps de tonte) est multipliée par k².",
    make() {
      const c = pk([10, 12, 15]), k = pk([2, 3]), t = pk([10, 15, 20]), v = t * k * k;
      return { titre: "Tondre la grande pelouse", q: "Il te faut " + t + " minutes pour tondre une pelouse carrée de " + M(N(c) + "\\ \\text{m}") + " de côté. Le voisin te propose de tondre la sienne, carrée aussi, mais de " + M(N(c * k) + "\\ \\text{m}") + " de côté.",
        bet: { q: "Combien de temps faut-il prévoir ?", choices: [k + " fois plus : " + t * k + " minutes", "Bien plus : " + v + " minutes", "Un peu plus que " + t * k + " minutes"], good: 1 },
        calc: { label: "Durée de la tonte (en minutes)", value: v },
        reveal: "Aires : " + M(N(c) + "^2 = " + N(c * c)) + " m² et " + M(N(c * k) + "^2 = " + N(c * c * k * k)) + " m², soit " + M(k + "^2 = " + k * k) + " fois plus. Durée : " + M(t + " \\cdot " + k * k + " = " + v) + " minutes. Négocie le prix en conséquence !" };
    } });
  add({ key: "gel", fam: "quotidien", uses: ["pct"], outil: "les pourcentages : en gelant, l'eau augmente son volume d'environ 9 % ; nouveau volume = ancien × 1,09.",
    make() {
      const m = pk([330, 500, 750, 1000, 1500]), v = Math.round(m * 1.09);
      return { titre: "La bouteille au congélateur", q: "Une bouteille en verre est remplie de " + M(N(m) + "\\ \\text{mL}") + " d'eau, presque jusqu'au bouchon, et oubliée au congélateur. En gelant, l'eau augmente son volume d'environ " + pc(9) + ".",
        bet: { q: "Que se passe-t-il ?", choices: ["Rien, la glace prend la même place", "La bouteille risque d'éclater", "La glace prend moins de place"], good: 1 },
        calc: { label: "Volume de la glace (en mL)", value: v, range: [v - 2, v + 2] },
        reveal: M(N(m) + " \\cdot 1{,}09 \\approx " + N(v)) + " mL : il faudrait " + T(v - m) + " mL de place en plus, et le verre ne s'étire pas. C'est aussi pour cela que la glace flotte et que le gel fait éclater les roches et les conduites d'eau." };
    } });
  // ===================== 06.12 soir (session principale, lot 15) =====================
  add({ key: "colibri", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions de durée : battements = battements par seconde × nombre de secondes.",
    make() {
      const b = pk([50, 60, 70]), m = pk([5, 10, 15]), v = b * m * 60;
      return { titre: "Les ailes du colibri", q: "En vol stationnaire devant une fleur, un colibri bat des ailes environ " + b + " fois par seconde. Il butine ainsi pendant " + m + " minutes.",
        bet: { q: "Combien de battements d'ailes cela fait-il ?", choices: ["Quelques centaines", "Plusieurs dizaines de milliers", "Plusieurs millions"], good: 1 },
        calc: { label: "Nombre de battements", value: v },
        reveal: m + " minutes = " + M(m + " \\cdot 60 = " + m * 60) + " s, donc " + M(b + " \\cdot " + m * 60 + " = " + N(v)) + " battements. Ton cœur, lui, bat environ " + T(m * 70) + " fois pendant ce temps." };
    } });
  add({ key: "couloirs", fam: "paradoxe", uses: ["disque"], outil: "le périmètre du cercle : 2πr ; s'éloigner de 1,22 m du centre allonge chaque demi-tour de π × 1,22 m.",
    make() {
      const k = pk([1, 2, 3, 4, 5, 7]), v = Math.round(2 * Math.PI * 1.22 * k * 10) / 10;
      return { titre: "Le départ décalé", q: "Sur une piste d'athlétisme, chaque couloir mesure " + M("1{,}22\\ \\text{m}") + " de large. Sur un 400 m, chaque coureur fait un tour complet en restant dans son couloir. Ce tour comporte deux virages, qui forment ensemble un cercle. Le coureur du couloir " + (k + 1) + " court " + k + " couloir" + (k > 1 ? "s" : "") + " plus à l'extérieur que celui du couloir 1.",
        /* 13.12 (commentaire de l'auteur cur-couloirs-3yh) : un tour complet dans son couloir (400 m) ; sur 800 m, les coureurs se rabattent après le premier virage */ bet: { q: "De combien faut-il avancer son départ pour que les deux courent la même distance sur ce tour ?", choices: ["De moins d'un mètre", "De plusieurs mètres", "Pas besoin, les lignes droites sont les mêmes"], good: 1 },
        calc: { label: "Avance au départ (en m, au dixième)", value: v, round: 0.1 },
        reveal: "Seuls les virages changent : le rayon augmente de " + M(N(1.22 * k) + "\\ \\text{m}") + ", donc la longueur du cercle de " + M("2\\pi \\cdot " + N(1.22 * k) + " \\approx " + N(v)) + " m. C'est pour cela que les départs du 400 m sont en escalier !" };
    } });
  add({ key: "ruban", fam: "quotidien", uses: ["decmul"], outil: "les longueurs du pavé : le ruban fait le tour dans les deux sens, donc 2 × (longueur + hauteur) + 2 × (largeur + hauteur), plus le nœud.",
    make() {
      const L = pk([30, 40, 50]), l = pk([20, 25]), h = pk([10, 15]), n = pk([30, 40]), v = 2 * (L + h) + 2 * (l + h) + n;
      return { titre: "Le ruban du cadeau", q: "Tu emballes une boîte de " + M(L + "\\ \\text{cm}") + " de long, " + M(l + "\\ \\text{cm}") + " de large et " + M(h + "\\ \\text{cm}") + " de haut. Le ruban fait une croix : un tour dans la longueur, un tour dans la largeur, et il faut " + M(n + "\\ \\text{cm}") + " pour le nœud.",
        bet: { q: "Quelle longueur de ruban faut-il couper ?", choices: ["Moins d'un mètre", "Entre 1 et 3 m", "Plus de 3 m"], good: v < 100 ? 0 : v <= 300 ? 1 : 2 },
        calc: { label: "Longueur de ruban (en cm)", value: v },
        reveal: "Tour dans la longueur : " + M("2 \\cdot (" + L + " + " + h + ") = " + 2 * (L + h)) + " cm. Tour dans la largeur : " + M("2 \\cdot (" + l + " + " + h + ") = " + 2 * (l + h)) + " cm. Avec le nœud : " + M(2 * (L + h) + " + " + 2 * (l + h) + " + " + n + " = " + v) + " cm. La hauteur compte deux fois, une par tour !" };
    } });
  // ===================== 06.12 soir (session principale, lot 16) =====================
  add({ key: "abeilles", fam: "fermi", uses: ["decdiv"], outil: "la division : nombre d'abeilles = masse de miel ÷ masse produite par une abeille, dans la même unité.",
    make() {
      const p = pk([250, 500, 1000]), a = pk([0.5, 0.8]), v = Math.round(p / a);
      return { titre: "Un pot de miel", q: "Pendant toute sa vie, une abeille ouvrière produit environ " + M(N(a) + "\\ \\text{g}") + " de miel. Tu achètes un pot de " + M(N(p) + "\\ \\text{g}") + ".",
        bet: { q: "Combien d'abeilles ont travaillé toute leur vie pour ce pot ?", choices: ["Une dizaine", "Plusieurs centaines ou plus", "Plus d'un million"], good: 1 },
        calc: { label: "Nombre d'abeilles", value: v },
        reveal: M(N(p) + " \\div " + N(a) + (Number.isInteger(p / a) ? " = " : " \\approx ") + N(v)) + " abeilles, et chacune visite des centaines de fleurs par jour. Une cuillère à café de miel (environ 7 g), c'est déjà le travail de " + T(Math.round(7 / a)) + " abeilles." };
    } });
  add({ key: "bambou", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité : croissance par heure = croissance par jour ÷ 24.",
    make() {
      const d = pk([72, 90, 96]), v = Math.round((d / 24) * 100) / 100;
      return { titre: "Regarder pousser le bambou", q: "Certains bambous géants poussent d'environ " + M(N(d) + "\\ \\text{cm}") + " par jour, à la saison de croissance. On dit souvent qu'on « ne voit pas l'herbe pousser »…",
        bet: { q: "De combien pousse ce bambou en une heure ?", choices: ["De quelques millimètres", "De quelques centimètres", "De plus de 10 cm"], good: 1 },
        calc: { label: "Croissance en une heure (en cm, au centième)", value: v, round: 0.01 },
        reveal: M(N(d) + " \\div 24 = " + N(v)) + " cm par heure, soit environ " + M(N(Math.round(d / 24 / 60 * 100) / 10, 1) + "\\ \\text{mm}") + " par minute. Avec de la patience et une règle, on le voit vraiment grandir !" };
    } });
  add({ key: "triangles", fam: "enigme", uses: [], outil: "le dénombrement organisé : on compte les triangles pointe en haut, puis pointe en bas, taille par taille.",
    make() {
      const n = pk([2, 3, 4]), v = Math.floor((n * (n + 2) * (2 * n + 1)) / 8);
      return { titre: "Combien de triangles ?", q: "Un grand triangle équilatéral est découpé en petits triangles équilatéraux : chaque côté est partagé en " + n + " segments égaux, ce qui donne " + n * n + " petits triangles. On compte <b>tous</b> les triangles visibles, petits et grands, pointe en haut ou en bas.",
        bet: { q: "Combien y en a-t-il ?", choices: ["Exactement " + n * n, "Plus de " + n * n + ", mais pas le double", "Plus du double de " + n * n], good: v > 2 * n * n ? 2 : 1 },
        calc: { label: "Nombre total de triangles", value: v },
        reveal: "En comptant taille par taille, et sans oublier les triangles pointe en bas, on trouve " + v + " triangles. La formule (pour un côté partagé en n) : " + M("\\frac{n(n+2)(2n+1)}{8}") + ", arrondi à l'entier inférieur. Le grand triangle lui-même compte aussi !" };
    } });
  // ===================== 06.12 soir (session principale, lot 17) =====================
  add({ key: "achille", fam: "paradoxe", uses: ["vitesse"], outil: "la vitesse relative : l'écart se réduit chaque seconde de la différence des vitesses ; durée = écart ÷ différence.",
    make() {
      const d = pk([90, 100, 180]), a = pk([7, 10]), v = Math.round((d / (a - 1)) * 10) / 10;
      return { titre: "Achille et la tortue", q: "Un coureur file à " + M(a + "\\ \\text{m/s}") + ", une tortue (très rapide) avance à " + M("1\\ \\text{m/s}") + ". La tortue part avec " + M(d + "\\ \\text{m}") + " d'avance. Un philosophe grec affirmait : « Quand le coureur arrive où était la tortue, elle a encore avancé ; il ne la rattrapera donc jamais ! »",
        bet: { q: "Le coureur rattrape-t-il la tortue ?", choices: ["Jamais, le philosophe a raison", "Oui, en moins d'une minute", "Oui, mais après plusieurs minutes"], good: 1 },
        calc: { label: "Instant où il la rattrape (en s, au dixième)", value: v, round: 0.1 },
        reveal: "Chaque seconde, l'écart diminue de " + M(a + " - 1 = " + (a - 1)) + " m. Il faut " + M("\\frac{" + d + "}{" + (a - 1) + "} " + (Number.isInteger(d / (a - 1)) ? "=" : "\\approx") + " " + N(v)) + " s. Le raisonnement du philosophe découpe ce temps fini en une infinité de morceaux de plus en plus petits, dont la somme reste finie !" };
    } });
  add({ key: "rumeur", fam: "paradoxe", uses: ["puiss"], outil: "les puissances : si chaque personne prévient 3 nouvelles personnes, le nombre de nouveaux informés est multiplié par 3 à chaque étape (3, 9, 27…).",
    make() {
      const [Nn, lab] = pk([[1e6, "un million"], [1e7, "dix millions"], [1e8, "cent millions"]]), p = pk([3, 4]), m = pk([10, 15]); let k = 0, s = 1; while (s < Nn) { k++; s = p ** k; } const v = k * m;
      return { titre: "La rumeur qui galope", q: "Une personne lance une rumeur. Toutes les " + m + " minutes, chaque personne qui vient de l'apprendre la répète à " + p + " personnes qui ne la connaissaient pas.",
        bet: { q: "Combien de temps faut-il pour qu'une seule étape touche " + lab + " de nouvelles personnes ?", choices: ["Moins d'une journée", "Plusieurs semaines", "Plusieurs années"], good: 0 },
        calc: { label: "Durée (en minutes)", value: v },
        reveal: "Après k étapes, " + M(p + "^k") + " nouvelles personnes l'apprennent. Il faut " + M(p + "^{" + k + "} = " + N(p ** k)) + " (alors que " + M(p + "^{" + (k - 1) + "} = " + N(p ** (k - 1))) + " ne suffit pas) : " + k + " étapes, soit " + M(k + " \\cdot " + m + " = " + v) + " minutes. La croissance exponentielle est foudroyante." };
    } });
  // ===================== 06.12 soir (session principale, lot 18) =====================
  add({ key: "puzzle", fam: "enigme", uses: [], outil: "le dénombrement sur un rectangle : pièces du bord = 2 × (largeur + hauteur) − 4, car les 4 coins seraient comptés deux fois.",
    make() {
      const [a, b] = pk([[20, 15], [25, 20], [40, 25], [50, 40]]), v = 2 * (a + b) - 4;
      return { titre: "Le bord du puzzle", q: "Un puzzle de " + T(a * b) + " pièces forme un rectangle de " + a + " pièces de large et " + b + " pièces de haut. On commence toujours par le bord…",
        bet: { q: "Combien de pièces forment le bord ?", choices: ["Environ la moitié des pièces", "Moins d'une pièce sur quatre", "Exactement " + 2 * (a + b)], good: 1 },
        calc: { label: "Nombre de pièces du bord", value: v },
        reveal: "Deux côtés de " + a + " et deux côtés de " + b + " : " + M("2 \\cdot (" + a + " + " + b + ") = " + 2 * (a + b)) + ", mais les 4 coins ont été comptés deux fois : " + M(2 * (a + b) + " - 4 = " + v) + ". C'est seulement " + pc(Math.round((1000 * v) / (a * b)) / 10) + " du puzzle : le plus dur reste à faire !" };
    } });
  add({ key: "cartable", fam: "quotidien", uses: ["pct"], outil: "les pourcentages : part = masse du cartable ÷ masse de l'élève × 100.",
    make() {
      const m = pk([40, 45, 50, 55]), c = pk([6, 7, 8, 9]), v = Math.round((1000 * c) / m) / 10;
      return { titre: "Le cartable trop lourd", q: "Les médecins recommandent qu'un cartable ne dépasse pas environ " + pc(10) + " de la masse de l'élève. Tu pèses " + M(m + "\\ \\text{kg}") + " et ton cartable, ce matin, " + M(c + "\\ \\text{kg}") + ".",
        bet: { q: "Ton cartable respecte-t-il la recommandation ?", choices: ["Oui", "Non, il est trop lourd", "Impossible à dire sans calculatrice"], good: v <= 10 ? 0 : 1 },
        calc: { label: "Part de ta masse (en %, au dixième)", value: v, round: 0.1 },
        reveal: M("\\frac{" + c + "}{" + m + "} \\approx " + N(c / m, 3)) + ", soit " + pc(v) + ". La limite serait " + M(N(m / 10) + "\\ \\text{kg}") + (v > 10 ? " : il faudrait retirer " + M(N(c - m / 10) + "\\ \\text{kg}") + " (les livres qui restent à la maison ?)." : " : c'est bon !") };
    } });
  add({ key: "hanoi", fam: "enigme", uses: ["puiss"], outil: "les puissances de 2 : déplacer n disques demande 2ⁿ − 1 coups (on double le travail et on ajoute un coup à chaque disque).",
    make() {
      const n = pk([5, 6, 7, 8, 10]), v = 2 ** n - 1;
      return { titre: "La tour de Hanoï", q: "Une tour de " + n + " disques de tailles différentes doit passer d'un piquet à un autre, en utilisant un troisième piquet. On déplace un seul disque à la fois, et jamais un grand disque sur un plus petit.",
        bet: { q: "Combien de coups faut-il au minimum ?", choices: ["Moins de 50", "Entre 50 et 200", "Plus de 200"], good: v < 50 ? 0 : v <= 200 ? 1 : 2 },
        calc: { label: "Nombre minimal de coups", value: v },
        reveal: "Pour déplacer n disques : on déplace les n − 1 du dessus, puis le grand, puis à nouveau les n − 1. Les nombres de coups : 1, 3, 7, 15, 31… soit " + M("2^{" + n + "} - 1 = " + N(v)) + ". La légende parle de 64 disques : à un coup par seconde, il faudrait des centaines de milliards d'années !" };
    } });
  // ===================== 06.12 soir (session principale, lot 19) =====================
  add({ key: "veille", fam: "quotidien", uses: ["decmul"], outil: "l'énergie : puissance (W) × durée (h) = énergie (Wh) ; une année compte 8'760 heures.",
    make() {
      const n = pk([4, 5, 6, 8]), p = pk([2, 3, 5]), v = Math.round((n * p * 8760) / 100) / 10;
      return { titre: "Les petites lumières rouges", q: "Dans un logement, " + n + " appareils (télévision, console, box, chargeurs…) restent en veille jour et nuit. Chacun consomme environ " + M(p + "\\ \\text{W}") + " en veille.",
        bet: { q: "Quelle énergie ces veilles consomment-elles en un an ?", choices: ["Presque rien, moins de 1 kWh", "Plusieurs dizaines ou centaines de kWh", "Plus de 10'000 kWh"], good: 1 },
        calc: { label: "Énergie consommée en un an (en kWh, au dixième)", value: v, round: 0.1 },
        reveal: "Puissance totale : " + M(n + " \\cdot " + p + " = " + n * p) + " W. Sur une année (8'760 heures) : " + M(n * p + " \\cdot 8\\text{'}760 = " + N(n * p * 8760)) + " Wh, soit environ " + T(v) + " kWh, pour des appareils que personne n'utilise ! Une multiprise à interrupteur règle le problème." };
    } });
  add({ key: "tourmonde", fam: "fermi", uses: ["vitesse"], outil: "la vitesse : durée = distance ÷ vitesse ; le tour de la Terre mesure environ 40'000 km.",
    make() {
      const [s, lab] = pk([[900, "un avion de ligne"], [100, "une voiture sur autoroute"], [20, "un cycliste entraîné"], [5, "un marcheur"]]), h = 40000 / s, v = Math.round(h / 24 * 10) / 10;
      return { titre: "Le tour du monde", q: "Le tour de la Terre à l'équateur mesure environ " + M("40\\text{'}000\\ \\text{km}") + ". Imagine " + lab + " qui pourrait en faire le tour sans jamais s'arrêter, à " + M(N(s) + "\\ \\text{km/h}") + ".",
        bet: { q: "Combien de temps lui faudrait-il ?", choices: ["Moins de 3 jours", "Entre 3 jours et 1 an", "Plus d'un an"], good: v < 3 ? 0 : v <= 365 ? 1 : 2 },
        calc: { label: "Durée du tour (en jours, au dixième)", value: v, round: 0.1 },
        reveal: M("40\\text{'}000 \\div " + N(s) + (Number.isInteger(h) ? " = " : " \\approx ") + N(h, 1)) + " heures, soit " + M(N(h, 1) + " \\div 24 \\approx " + N(v)) + " jours. En vrai, il faudrait aussi traverser les océans… à la nage pour le marcheur !" };
    } });
  // ===================== 06.12 soir (session principale, lot 20) =====================
  add({ key: "granderoue", fam: "quotidien", uses: ["disque"], outil: "le périmètre du cercle : π × diamètre ; vitesse = distance ÷ durée.",
    make() {
      const d = pk([50, 60, 80, 120]), t = pk([10, 15, 20, 30]), P = Math.PI * d, v = Math.round((P / t) * 10) / 10;
      return { titre: "La grande roue", q: "Une grande roue de " + M(d + "\\ \\text{m}") + " de diamètre fait un tour complet en " + t + " minutes. Tu es assis dans une nacelle, au bord de la roue.",
        bet: { q: "À quelle vitesse ta nacelle se déplace-t-elle ?", choices: ["Moins vite qu'une personne qui marche", "Comme une voiture en ville", "Comme une voiture sur autoroute"], good: 0 },
        calc: { label: "Vitesse de la nacelle (en m par minute, au dixième)", value: v, round: 0.1 },
        reveal: "Un tour : " + M("\\pi \\cdot " + d + " \\approx " + N(P, 1)) + " m. En " + t + " minutes : " + M(N(P, 1) + " \\div " + t + " \\approx " + N(v)) + " m par minute, soit environ " + M(N(v * 60 / 1000, 1) + "\\ \\text{km/h}") + ". Un marcheur va à environ 5 km/h : la roue est bien plus lente, et c'est voulu !" };
    } });
  add({ key: "aquarium", fam: "quotidien", uses: ["vol"], outil: "le volume du pavé et les conversions : 1 dm³ = 1 L, et un litre d'eau pèse 1 kg.",
    make() {
      const [L, l, h] = pk([[60, 30, 35], [80, 35, 40], [100, 40, 50], [120, 40, 50]]), v = (L * l * h) / 1000;
      return { titre: "L'aquarium sur l'étagère", q: "Tu veux poser un aquarium de " + M(L + "\\ \\text{cm}") + " de long, " + M(l + "\\ \\text{cm}") + " de large et " + M(h + "\\ \\text{cm}") + " de haut, rempli d'eau, sur une étagère qui supporte " + M("50\\ \\text{kg}") + ".",
        bet: { q: "L'étagère va-t-elle tenir ?", choices: ["Oui, sans problème", "Non, l'eau seule est trop lourde"], good: v <= 50 ? 0 : 1 },
        calc: { label: "Masse de l'eau (en kg)", value: v },
        reveal: "Volume : " + M(L + " \\cdot " + l + " \\cdot " + h + " = " + N(L * l * h)) + " cm³, soit " + M(N(v) + "\\ \\text{dm}^3 = " + N(v) + "\\ \\text{L}") + ". L'eau pèse donc environ " + M(N(v) + "\\ \\text{kg}") + ", sans compter le verre, le sable et les décorations. Un aquarium se pose sur un meuble prévu pour !" };
    } });
  add({ key: "monanniv", fam: "paradoxe", uses: ["proba"], outil: "les probabilités : la probabilité que personne ne partage TA date est (364/365)ⁿ ; on prend le contraire.",
    make() {
      const n = pk([20, 25, 30]), v = Math.round((1 - (364 / 365) ** n) * 1000) / 10;
      return { titre: "Le même jour que toi", q: "On sait qu'avec " + n + " personnes, il est probable que <b>deux d'entre elles</b> aient le même anniversaire. Mais toi, dans une classe de " + n + " autres élèves, quelle chance as-tu que quelqu'un soit né <b>le même jour que toi</b> ?",
        bet: { q: "Cette probabilité est…", choices: ["Plus d'une chance sur deux, comme pour deux élèves quelconques", "Moins d'une chance sur dix", "Environ une chance sur trois"], good: 1 },
        calc: { label: "Probabilité (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Chaque élève a " + M("\\frac{364}{365}") + " de chances de ne pas être né ton jour. Pour les " + n + " : " + M("\\left(\\frac{364}{365}\\right)^{" + n + "} \\approx " + N(1 - v / 100, 3)) + ". Donc quelqu'un partage ta date avec une probabilité d'environ " + pc(v) + " seulement. Le paradoxe des anniversaires vient de toutes les <b>paires</b> possibles, pas d'une date fixée." };
    } });
  // ===================== 06.12 soir (session principale, lot 21) =====================
  add({ key: "sablier", fam: "enigme", uses: [], outil: "la logique des durées : on retourne un sablier dès qu'il est vide, et on compte ce qui reste dans l'autre.",
    make() {
      const [a, b] = pk([[7, 4], [7, 3], [5, 3], [11, 7]]), v = a - b;
      return { titre: "Deux sabliers", q: "Tu as un sablier de " + a + " minutes et un sablier de " + b + " minutes. Tu les retournes tous les deux en même temps. Quand celui de " + b + " minutes est vide, combien de minutes reste-t-il dans celui de " + a + " minutes ?",
        bet: { q: "Peut-on mesurer exactement " + (2 * a - b) + " minutes avec ces deux sabliers ?", choices: ["Oui, avec ces deux sabliers", "Non, il faudrait un troisième sablier"], good: 0 },
        calc: { label: "Minutes restantes dans le grand sablier", value: v },
        reveal: "Quand le petit sablier est vide, " + b + " minutes sont passées : il reste " + M(a + " - " + b + " = " + v) + " minutes dans le grand. En attendant qu'il se vide, on mesure " + v + " minutes ; si on le retourne alors, on obtient " + M(v + " + " + a + " = " + (a + v)) + " minutes en tout. Avec deux durées, on fabrique leurs différences et leurs sommes." };
    } });
  add({ key: "glacier", fam: "fermi", uses: ["decdiv"], outil: "la division : vitesse moyenne de recul = recul total ÷ nombre d'années.",
    make() {
      const [d, y] = pk([[1500, 50], [2400, 60], [1000, 40], [1800, 100]]), v = d / y;
      return { titre: "Le glacier qui recule", q: "Un glacier alpin a reculé d'environ " + M(N(d) + "\\ \\text{m}") + " en " + y + " ans. On suppose qu'il a reculé au même rythme chaque année.",
        bet: { q: "De combien recule-t-il chaque année ?", choices: ["De quelques centimètres", "De plusieurs dizaines de mètres", "De plusieurs kilomètres"], good: 1 },
        calc: { label: "Recul moyen par an (en m)", value: v },
        reveal: M(N(d) + " \\div " + y + " = " + N(v)) + " m par an, soit environ " + M(N(Math.round(v / 365 * 1000) / 10, 1) + "\\ \\text{cm}") + " par jour en moyenne. En réalité, le recul s'accélère depuis quelques décennies." };
    } });
  add({ key: "telephone", sys: "CH", fam: "arnaque", uses: ["decmul"], outil: "la multiplication : coût total = mensualité × nombre de mois, puis on compare au prix comptant.",
    make() {
      const P = chf;
      const p = pk([600, 800, 1000]), m = pk([24, 36]), r = pk([30, 35, 40]), tot = r * m;
      return { titre: "Le téléphone « gratuit »", q: "Un forfait annonce un téléphone à " + P(0) + " (au lieu de " + P(p) + " à l'achat), avec un abonnement à " + P(r) + " par mois pendant " + m + " mois. Un forfait sans téléphone, avec les mêmes services, coûte " + P(10) + " par mois.",
        bet: { q: "Le téléphone est-il vraiment gratuit ?", choices: ["Oui, c'est écrit 0", "Non, on le paie dans l'abonnement"], good: 1 },
        calc: { label: "Supplément payé sur toute la durée (abonnement avec téléphone − abonnement sans)", value: (r - 10) * m },
        reveal: "Sur " + m + " mois : " + M(r + " \\cdot " + m + " = " + N(tot)) + " contre " + M("10 \\cdot " + m + " = " + 10 * m) + ". Différence : " + M(N(tot) + " - " + 10 * m + " = " + N((r - 10) * m)) + ", " + ((r - 10) * m > p ? "plus que le prix du téléphone acheté seul (" + P(p) + ") !" : "à comparer au prix du téléphone acheté seul (" + P(p) + ").") + " Rien n'est gratuit : on paie simplement en plusieurs fois." };
    } });
  add({ key: "telephonefr", sys: "FR", fam: "arnaque", uses: ["decmul"], outil: "la multiplication : coût total = mensualité × nombre de mois, puis on compare au prix comptant.",
    make() {
      const P = (x) => T(x) + " €";
      const p = pk([600, 800, 1000]), m = pk([24, 36]), r = pk([30, 35, 40]), tot = r * m;
      return { titre: "Le téléphone « gratuit »", q: "Un forfait annonce un téléphone à " + P(0) + " (au lieu de " + P(p) + " à l'achat), avec un abonnement à " + P(r) + " par mois pendant " + m + " mois. Un forfait sans téléphone, avec les mêmes services, coûte " + P(10) + " par mois.",
        bet: { q: "Le téléphone est-il vraiment gratuit ?", choices: ["Oui, c'est écrit 0", "Non, on le paie dans l'abonnement"], good: 1 },
        calc: { label: "Supplément payé sur toute la durée (abonnement avec téléphone − abonnement sans)", value: (r - 10) * m },
        reveal: "Sur " + m + " mois : " + M(r + " \\cdot " + m + " = " + N(tot)) + " contre " + M("10 \\cdot " + m + " = " + 10 * m) + ". Différence : " + M(N(tot) + " - " + 10 * m + " = " + N((r - 10) * m)) + ", " + ((r - 10) * m > p ? "plus que le prix du téléphone acheté seul (" + P(p) + ") !" : "à comparer au prix du téléphone acheté seul (" + P(p) + ").") + " Rien n'est gratuit : on paie simplement en plusieurs fois." };
    } });
  // ===================== 06.12 soir (session principale, lot 22) =====================
  add({ key: "dominos", fam: "enigme", uses: [], outil: "le dénombrement sans répétition des paires : on compte les dominos dont le plus petit nombre vaut 0, puis 1, puis 2…",
    make() {
      const n = pk([4, 6, 9, 12]), v = ((n + 1) * (n + 2)) / 2;
      return { titre: "Le jeu de dominos", q: "Chaque domino porte deux nombres de points, de 0 à " + n + " (les doubles comme " + n + "-" + n + " existent). Un jeu complet contient chaque domino une seule fois : 2-5 et 5-2, c'est le même domino.",
        bet: { q: "Combien de dominos contient le jeu complet ?", choices: ["Moins de " + (n + 1) * 2, "Entre " + (n + 1) * 2 + " et " + (n + 1) * (n + 1), "Exactement " + (n + 1) * (n + 1)], good: 1 },
        calc: { label: "Nombre de dominos", value: v },
        reveal: "Dominos dont le plus petit nombre vaut 0 : " + (n + 1) + " ; qui commencent à 1 : " + n + " ; à 2 : " + (n - 1) + " ; … ; et enfin le double " + n + "-" + n + ". Total : " + M("1 + 2 + \\dots + " + (n + 1) + " = " + v) + ". Le jeu classique (0 à 6) en compte 28." };
    } });
  add({ key: "sprint", fam: "quotidien", uses: ["vitesse"], outil: "la vitesse : distance ÷ durée donne des m/s ; on multiplie par 3,6 pour passer en km/h.",
    make() {
      const [t, lab] = pk([[9.58, "le record du monde"], [10.5, "un très bon sprinteur"], [13, "un élève rapide"], [15, "un élève qui court tranquillement"]]), v = Math.round((100 / t) * 3.6 * 10) / 10;
      return { titre: "Le 100 mètres", q: "Sur 100 m, " + lab + " correspond à un temps de " + M(N(t) + "\\ \\text{s}") + ". Sur une route en ville, la vitesse est souvent limitée à " + M("30\\ \\text{km/h}") + ".",
        bet: { q: "Ce coureur serait-il en excès de vitesse dans une zone 30 ?", choices: ["Oui", "Non"], good: v > 30 ? 0 : 1 },
        calc: { label: "Vitesse moyenne (en km/h, au dixième)", value: v, round: 0.1 },
        reveal: M("100 \\div " + N(t) + " \\approx " + N(100 / t, 2)) + " m/s, et " + M(N(100 / t, 2) + " \\cdot 3{,}6 \\approx " + N(v)) + " km/h. " + (v > 30 ? "Plus que 30 km/h en moyenne : et en pointe, le recordman dépasse même 44 km/h !" : "Moins de 30 km/h : pas d'amende pour cette fois.") };
    } });
  add({ key: "partsgateau", fam: "quotidien", uses: ["angles"], outil: "les angles : un tour complet fait 360° ; pour n parts égales, chaque part fait 360° ÷ n.",
    make() {
      const n = pk([7, 9, 11, 12]), v = Math.round((360 / n) * 10) / 10;
      return { titre: "Couper le gâteau d'anniversaire", q: "Vous êtes " + n + " autour d'un gâteau rond et tout le monde veut une part égale. Tu coupes depuis le centre.",
        bet: { q: "Quel angle doit faire chaque part au centre ?", choices: ["Un angle droit", "Moins de 60°", "Plus de 90°"], good: 1 },
        calc: { label: "Angle de chaque part (en degrés, au dixième)", value: v, round: 0.1 },
        reveal: M("360 \\div " + n + (Number.isInteger(360 / n) ? " = " : " \\approx ") + N(v)) + "°. " + (Number.isInteger(360 / n) ? "" : "Pas facile à couper à l'œil ! ") + "Astuce : avec " + (n === 12 ? "12, on coupe comme le cadran d'une horloge (une part par heure)." : "un nombre de parts qui divise 360 (6, 8, 10, 12…), le partage est plus simple.") };
    } });
  // ===================== 07.12 nuit (session principale, lot 23) =====================
  add({ key: "drapeau3", fam: "enigme", uses: [], outil: "le dénombrement par étapes : on multiplie le nombre de choix de chaque bande (principe multiplicatif).",
    make() {
      const k = pk([3, 4, 5, 6]), v = k * (k - 1) * (k - 1);
      return { titre: "Inventer un drapeau", q: "Tu dessines un drapeau à 3 bandes verticales. Tu disposes de " + k + " couleurs, et deux bandes <b>voisines</b> doivent être de couleurs différentes (la 1re et la 3e peuvent être pareilles).",
        bet: { q: "Combien de drapeaux différents peux-tu créer ?", choices: ["Moins de " + 3 * k, "Entre " + 3 * k + " et " + k * k * k, "Exactement " + k * k * k], good: 1 },
        calc: { label: "Nombre de drapeaux", value: v },
        reveal: "1re bande : " + k + " choix. 2e : " + (k - 1) + " (pas la même que la 1re). 3e : " + (k - 1) + " (pas la même que la 2e). Total : " + M(k + " \\cdot " + (k - 1) + " \\cdot " + (k - 1) + " = " + v) + ". Si les trois couleurs devaient être toutes différentes : " + M(k + " \\cdot " + (k - 1) + " \\cdot " + (k - 2) + " = " + k * (k - 1) * (k - 2)) + " seulement." };
    } });
  add({ key: "motdepasse", fam: "paradoxe", uses: ["sci"], outil: "les puissances et la notation scientifique : avec 26 lettres et n caractères, il y a 26ⁿ mots de passe possibles.",
    make() {
      const n = pk([6, 8, 10, 12]), L = n * Math.log10(26), e = Math.floor(L), a = 10 ** (L - e), s = 10 ** (L - 9), j = s / 86400;
      const dur = s < 60 ? "moins d'une minute" : s < 86400 ? "quelques heures au plus" : j < 365 ? "environ " + Math.round(j) + " jours" : "plus de " + T(Math.floor(j / 365)) + " ans";
      return { titre: "Le mot de passe en minuscules", q: "Ton mot de passe est formé de " + n + " lettres minuscules (26 possibilités par caractère). Un pirate fait tester par son ordinateur un milliard de mots de passe par seconde.",
        bet: { q: "Combien de temps lui faut-il, au pire, pour tous les essayer ?", choices: ["Moins d'une minute", "Entre une minute et un an", "Plus d'un an"], good: s < 60 ? 0 : j <= 365 ? 1 : 2 },
        calc: { label: "Nombre de mots de passe : écris-le sous la forme a · 10ⁿ. Que vaut l'exposant ?", value: e },
        reveal: M("26^{" + n + "} \\approx " + N(a, 1) + " \\cdot 10^{" + e + "}") + " mots de passe. À " + M("10^9") + " par seconde, il faut au pire " + dur + ". Chaque caractère de plus multiplie ce temps par 26 : la longueur protège bien plus qu'un mot compliqué mais court." };
    } });
  add({ key: "autruche", fam: "fermi", uses: ["decdiv"], outil: "la division : nombre d'œufs de poule = masse de l'œuf d'autruche ÷ masse d'un œuf de poule, dans la même unité.",
    make() {
      const A = pk([1.4, 1.5, 1.8]), p = pk([50, 60]), v = Math.round((A * 1000) / p);
      return { titre: "L'omelette géante", q: "Un œuf d'autruche pèse environ " + M(N(A) + "\\ \\text{kg}") + ", un œuf de poule environ " + M(p + "\\ \\text{g}") + ".",
        bet: { q: "Un œuf d'autruche équivaut à combien d'œufs de poule ?", choices: ["Environ 5", "Environ 25 à 35", "Plus de 100"], good: 1 },
        calc: { label: "Nombre d'œufs de poule (arrondi)", value: v, range: [v - 1, v + 1] },
        reveal: M(N(A) + "\\ \\text{kg} = " + N(A * 1000) + "\\ \\text{g}") + ", et " + M(N(A * 1000) + " \\div " + p + " \\approx " + N(v)) + ". Une seule omelette nourrit toute une famille, mais il faut environ une heure pour cuire l'œuf dur !" };
    } });
  add({ key: "recuppluie", fam: "quotidien", uses: ["vol"], outil: "le volume : 1 mm de pluie sur 1 m², c'est 1 L ; litres = aire du toit (m²) × hauteur de pluie (mm).",
    make() {
      const S = pk([80, 100, 120, 150]), h = pk([5, 12, 20, 30]), v = S * h;
      return { titre: "Récupérer l'eau du toit", q: "Il tombe " + M(h + "\\ \\text{mm}") + " de pluie sur un toit de " + M(S + "\\ \\text{m}^2") + ". Toute l'eau est récupérée dans une citerne.",
        bet: { q: "Combien de litres récupère-t-on ?", choices: ["Quelques litres", "Plusieurs centaines ou milliers de litres", "Plus d'un million de litres"], good: 1 },
        calc: { label: "Volume récupéré (en L)", value: v },
        reveal: "Volume : " + M(S + "\\ \\text{m}^2 \\cdot " + N(h / 1000) + "\\ \\text{m} = " + N(v / 1000) + "\\ \\text{m}^3") + ", soit " + M(N(v) + "\\ \\text{L}") + ". Assez pour arroser un jardin pendant des semaines : un millimètre de pluie, ça paraît peu, mais sur un toit entier…" };
    } });
  add({ key: "plongee", fam: "quotidien", uses: ["affine"], outil: "la fonction affine : pression = 1 bar (l'air) + 1 bar par tranche de 10 m d'eau.",
    make() {
      const d = pk([15, 25, 30, 35, 40]), v = 1 + d / 10;
      return { titre: "Sous l'eau", q: "À la surface, l'air exerce une pression d'environ 1 bar. Sous l'eau, la pression augmente d'environ 1 bar tous les 10 mètres. Une plongeuse descend à " + M(d + "\\ \\text{m}") + ".",
        bet: { q: "La pression qu'elle subit est…", choices: ["d'environ " + M(N(d / 10)) + " bar", "plus que ça", "moins que ça"], good: 1 },
        calc: { label: "Pression totale (en bar, au dixième)", value: v, round: 0.1 },
        reveal: M("1 + \\frac{" + d + "}{10} = " + N(v)) + " bar. Il ne faut pas oublier l'air au-dessus de l'eau ! À cette pression, l'air de ses poumons occupe environ " + M(N(Math.round(100 / v)) + "\\,\\%") + " de son volume à la surface : c'est pourquoi on ne remonte jamais en retenant sa respiration." };
    } });
  // ===================== 07.12 nuit (session principale, lot 24) =====================
  add({ key: "allumettes", fam: "enigme", uses: [], outil: "le dénombrement organisé : une grille n × n a n + 1 lignes horizontales de n allumettes, et autant de colonnes verticales.",
    make() {
      const n = pk([3, 4, 5, 10]), v = 2 * n * (n + 1);
      return { titre: "La grille d'allumettes", q: "Avec des allumettes, on forme une grille carrée de " + n + " × " + n + " petits carrés (chaque côté d'un petit carré est une allumette, et deux carrés voisins partagent leur allumette).",
        bet: { q: "Combien faut-il d'allumettes ?", choices: ["4 par carré : " + 4 * n * n, "Moins que ça", "Plus que ça"], good: 1 },
        calc: { label: "Nombre d'allumettes", value: v },
        reveal: "Horizontalement : " + (n + 1) + " lignes de " + n + " allumettes ; verticalement, pareil. Total : " + M("2 \\cdot " + (n + 1) + " \\cdot " + n + " = " + v) + ". Compter 4 allumettes par carré compte deux fois toutes celles de l'intérieur !" };
    } });
  add({ key: "cafe", fam: "paradoxe", uses: ["expo"], outil: "la croissance exponentielle décroissante : à chaque minute, l'écart avec la pièce est multiplié par le même nombre (ici 0,9).",
    make() {
      const t = pk([5, 8, 10]), v = Math.round((20 + 70 * 0.9 ** t) * 10) / 10;
      return { titre: "Le chocolat chaud qui refroidit", q: "Un chocolat chaud à " + M("90\\,°\\text{C}") + " refroidit dans une pièce à " + M("20\\,°\\text{C}") + ". Chaque minute, l'écart entre sa température et celle de la pièce diminue de " + pc(10) + ". Il a perdu 7 degrés pendant la première minute.",
        bet: { q: "Quelle est sa température après " + t + " minutes ?", choices: ["Il perd 7 degrés par minute : " + M(N(90 - 7 * t)) + " °C", "Plus chaud que ça", "Plus froid que ça"], good: 1 },
        calc: { label: "Température après " + t + " minutes (en °C, au dixième)", value: v, round: 0.1 },
        reveal: "L'écart vaut d'abord 70 degrés, puis il est multiplié par 0,9 chaque minute : " + M("20 + 70 \\cdot 0{,}9^{" + t + "} \\approx " + N(v)) + " °C. Plus il est proche de la température de la pièce, plus il refroidit lentement : il n'arrive jamais tout à fait à 20 °C." };
    } });
  add({ key: "chainealim", fam: "fermi", uses: ["puiss"], outil: "les puissances : à chaque niveau de la chaîne alimentaire, environ 10 % seulement de l'énergie passe au niveau suivant ; on multiplie par 0,1 à chaque étape.",
    make() {
      const [k, lab] = pk([[2, "un herbivore qui mange ces plantes"], [3, "un petit carnivore qui mange ces herbivores"], [4, "un grand prédateur au sommet de la chaîne"]]), E = pk([100000, 1000000]), v = E / 10 ** (k - 1);
      return { titre: "La pyramide de l'énergie", q: "Des plantes captent " + T(E) + " unités d'énergie du Soleil. À chaque niveau de la chaîne alimentaire, environ " + pc(10) + " de l'énergie passe au niveau suivant (le reste sert à vivre, bouger, se chauffer).",
        bet: { q: "Combien d'unités en reçoit " + lab + " ?", choices: ["Environ la moitié", "Une toute petite fraction", "Presque tout"], good: 1 },
        calc: { label: "Énergie reçue (en unités)", value: v },
        reveal: (k === 2 ? "Plantes → herbivore : une étape" : k === 3 ? "Plantes → herbivore → petit carnivore : deux étapes" : "Plantes → herbivore → petit carnivore → prédateur : trois étapes") + ", donc " + M(N(E) + " \\cdot 0{,}1^{" + (k - 1) + "} = " + N(E / 10 ** (k - 1))) + ". " + "C'est pourquoi il y a bien moins de prédateurs que d'herbivores." };
    } });
  // ===================== 07.12 nuit (session principale, lot 25) =====================
  add({ key: "gateau3d", fam: "enigme", uses: [], outil: "la régularité : en coupant dans l'espace, chaque nouvelle coupe plane traverse les morceaux déjà découpés ; on compte 2, 4, 8, 15, 26…",
    make() {
      const n = pk([3, 4, 5]), v = (n ** 3 + 5 * n + 6) / 6, p = (n * (n + 1)) / 2 + 1;
      return { titre: "Couper un gâteau en hauteur aussi", q: "Avec des coupes bien droites, sur une feuille de papier ronde, " + n + " coupes donnent au plus " + p + " morceaux. Mais un gâteau est épais : on peut aussi le couper à l'horizontale ! Avec " + n + " coupes planes (sans déplacer les morceaux)…",
        bet: { q: "Combien de morceaux au maximum ?", choices: ["Toujours " + p, "Plus de " + p, "Moins de " + p], good: 1 },
        calc: { label: "Nombre maximal de morceaux", value: v },
        reveal: "Dans l'espace : 1 coupe → 2, 2 coupes → 4, 3 coupes → 8 (deux coupes verticales en croix et une horizontale), 4 coupes → 15, 5 coupes → 26. Avec " + n + " coupes : " + v + " morceaux. La formule : " + M("\\frac{n^3 + 5n + 6}{6}") + "." };
    } });
  add({ key: "bocal", fam: "fermi", uses: ["vol"], outil: "le volume et les pourcentages : les bonbons n'occupent qu'environ 65 % du bocal (il reste des trous) ; nombre = volume occupé ÷ volume d'un bonbon.",
    make() {
      const V = pk([1, 2, 3]), b = pk([2, 3, 4]), v = Math.round((V * 1000 * 0.65) / b);
      return { titre: "Combien de bonbons dans le bocal ?", q: "À la fête de l'école, il faut deviner le nombre de bonbons dans un bocal de " + M(V + "\\ \\text{L}") + ". Chaque bonbon occupe environ " + M(b + "\\ \\text{cm}^3") + ". Entre des objets ronds, il reste des vides : seuls " + pc(65) + " environ du volume sont remplis.",
        bet: { q: "Quelle est la meilleure estimation ?", choices: ["Environ " + Math.round(V * 1000 / b / 10) * 10 + ", sans tenir compte des vides", "Environ " + Math.round(v / 10) * 10, "Environ " + Math.round(V * 100 / b)], good: 1 },
        calc: { label: "Nombre de bonbons estimé", value: v, range: [Math.round(v * 0.95), Math.round(v * 1.05)] },
        reveal: M(V + "\\ \\text{L} = " + N(V * 1000) + "\\ \\text{cm}^3") + ", dont " + pc(65) + " remplis : " + M(N(V * 1000) + " \\cdot 0{,}65 = " + N(V * 650)) + " cm³. Divisé par " + b + " : environ " + T(v) + " bonbons. Les gagnants de ces concours font exactement ce calcul !" };
    } });
  add({ key: "cible", fam: "paradoxe", uses: ["disque"], outil: "l'aire du disque : πr² ; un anneau de rayons r et R a pour aire π(R² − r²) ; la proportion ne dépend pas de π.",
    make() {
      const n = pk([3, 4, 5, 6]), v = Math.round(((n * n - (n - 1) * (n - 1)) / (n * n)) * 1000) / 10;
      return { titre: "La cible", q: "Une cible est formée d'un disque central entouré de " + (n - 1) + " anneaux de même largeur, soit " + n + " zones en tout (rayons 1, 2, …, " + n + " fois la largeur). Une fléchette lancée au hasard atterrit quelque part sur la cible.",
        bet: { q: "Quelle est la probabilité qu'elle tombe dans l'anneau extérieur ?", choices: ["Une chance sur " + n + ", comme les autres zones", "Plus d'une chance sur " + n, "Moins d'une chance sur " + n], good: 1 },
        calc: { label: "Probabilité (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Aire de la cible : " + M("\\pi \\cdot " + n + "^2") + " ; aire de l'anneau extérieur : " + M("\\pi \\cdot (" + n + "^2 - " + (n - 1) + "^2) = \\pi \\cdot " + (2 * n - 1)) + ". Probabilité : " + M("\\frac{" + (2 * n - 1) + "}{" + n * n + "} \\approx " + N(v / 100, 3)) + ", soit " + pc(v) + ", contre " + pc(Math.round(1000 / (n * n)) / 10) + " seulement pour le centre. Les anneaux extérieurs sont bien plus grands qu'ils n'en ont l'air." };
    } });
  // ===================== 07.12 nuit (session principale, lot 26) =====================
  add({ key: "chasse", fam: "quotidien", uses: ["decmul"], outil: "la multiplication : litres par chasse × chasses par jour × personnes × jours.",
    make() {
      const l = pk([6, 9]), c = pk([4, 5]), p = pk([3, 4, 5]), v = l * c * p * 365;
      return { titre: "La chasse d'eau", q: "Une chasse d'eau utilise environ " + M(l + "\\ \\text{L}") + ". Dans une famille de " + p + " personnes, chacun tire la chasse environ " + c + " fois par jour.",
        bet: { q: "Combien de litres d'eau potable partent ainsi en un an ?", choices: ["Quelques centaines", "Des dizaines de milliers", "Des millions"], good: 1 },
        calc: { label: "Litres par an", value: v },
        reveal: "Par jour : " + M(l + " \\cdot " + c + " \\cdot " + p + " = " + l * c * p) + " L. Par an : " + M(l * c * p + " \\cdot 365 = " + N(v)) + " L, de quoi remplir " + (v > 30000 ? "plus de " + Math.floor(v / 150) + " baignoires" : "environ " + Math.round(v / 150) + " baignoires") + ". Une chasse à double touche (3 L ou 6 L) en économise une bonne partie." };
    } });
  add({ key: "puce", fam: "fermi", uses: ["prop"], outil: "la proportionnalité : on garde le même rapport « saut ÷ taille » en changeant d'échelle.",
    make() {
      const t = pk([2, 3]), s = pk([20, 25, 30]), h = pk([150, 160, 170]), r = (s * 10) / t, v = Math.round((r * h) / 100);
      return { titre: "Sauter comme une puce", q: "Une puce mesure environ " + M(t + "\\ \\text{mm}") + " et peut sauter jusqu'à " + M(s + "\\ \\text{cm}") + " de long. Tu mesures " + M(h + "\\ \\text{cm}") + ". Si tu sautais aussi loin qu'une puce, en proportion de ta taille…",
        bet: { q: "Jusqu'où sauterais-tu ?", choices: ["Une dizaine de mètres", "Entre 50 et 300 mètres", "Plus d'un kilomètre"], good: 1 },
        calc: { label: "Longueur du saut (en m)", value: v, range: [v - 2, v + 2] },
        reveal: M(s + "\\ \\text{cm} = " + s * 10 + "\\ \\text{mm}") + " : la puce saute " + M(s * 10 + " \\div " + t + (Number.isInteger(r) ? " = " : " \\approx ") + N(r, 1)) + " fois sa taille. Pour toi : " + M(N(r, 1) + " \\cdot " + N(h / 100) + " \\approx " + v) + " m, la longueur d'un terrain de football ou plus !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 27) =====================
  add({ key: "panneau", fam: "quotidien", uses: ["decmul"], outil: "l'énergie : puissance (W) × durée (h) = énergie (Wh) ; 1 kWh = 1'000 Wh.",
    make() {
      const n = pk([6, 8, 10, 12]), P = pk([400, 450]), h = pk([3, 4]), v = Math.round((n * P * h * 365) / 1000);
      return { titre: "Les panneaux sur le toit", q: "Un toit porte " + n + " panneaux solaires de " + M(P + "\\ \\text{W}") + " chacun. Sur l'année, ils produisent en moyenne comme s'ils fonctionnaient à pleine puissance " + h + " heures par jour.",
        bet: { q: "Quelle énergie produisent-ils en un an ?", choices: ["Quelques centaines de kWh", "Plusieurs milliers de kWh", "Plus d'un million de kWh"], good: 1 },
        calc: { label: "Énergie par an (en kWh)", value: v, range: [v - 2, v + 2] },
        reveal: "Puissance totale : " + M(n + " \\cdot " + P + " = " + N(n * P)) + " W. Par jour : " + M(N(n * P) + " \\cdot " + h + " = " + N(n * P * h)) + " Wh. Par an : " + M(N(n * P * h) + " \\cdot 365 \\div 1\\text{'}000 \\approx " + N(v)) + " kWh, à peu près la consommation d'électricité d'une famille." };
    } });
  add({ key: "bouchon", fam: "fermi", uses: ["decmul"], outil: "la multiplication et la division : longueur du bouchon = nombre de voitures × place occupée par une voiture ÷ nombre de voies.",
    make() {
      const n = pk([1000, 2000, 3000, 5000]), p = pk([6, 7]), w = pk([2, 3]), v = Math.round((n * p) / w / 100) / 10;
      return { titre: "Le bouchon des vacances", q: "Le jour des départs, " + T(n) + " voitures attendent à l'arrêt avant un tunnel, sur une autoroute à " + w + " voies. À l'arrêt, chaque voiture occupe environ " + M(p + "\\ \\text{m}") + " (sa longueur plus l'espace avec celle de devant).",
        bet: { q: "Quelle est la longueur du bouchon ?", choices: ["Quelques centaines de mètres", "Plusieurs kilomètres", "Plus de 100 km"], good: 1 },
        calc: { label: "Longueur du bouchon (en km, au dixième)", value: v, round: 0.1 },
        reveal: "Par voie : " + M(N(n) + " \\div " + w + (Number.isInteger(n / w) ? " = " : " \\approx ") + N(n / w, 1)) + " voitures. Longueur : " + M(N(n / w, 1) + " \\cdot " + p + " \\approx " + N((n * p) / w, 0)) + " m, soit environ " + M(N(v) + "\\ \\text{km}") + ". Les radios trafic font ce calcul à l'envers : longueur du bouchon → nombre de voitures." };
    } });
  add({ key: "adn", fam: "paradoxe", uses: ["sci"], outil: "la notation scientifique : (a × 10ⁿ) × (b × 10ᵐ) = (a × b) × 10ⁿ⁺ᵐ ; puis on compare en divisant.",
    make() {
      const c = pk([3, 3.7]), L = c * 2e13, e = Math.floor(Math.log10(L)), a = L / 10 ** e, v = Math.round(L / 1.5e11);
      return { titre: "Le fil le plus long", q: "Chaque cellule de ton corps contient environ " + M("2\\ \\text{m}") + " d'ADN, très finement enroulé. Ton corps compte environ " + M(N(c) + " \\cdot 10^{13}") + " cellules. La distance de la Terre au Soleil est d'environ " + M("1{,}5 \\cdot 10^{11}\\ \\text{m}") + ".",
        bet: { q: "Mis bout à bout, ton ADN irait…", choices: ["jusqu'au plafond", "jusqu'à la Lune, environ", "plusieurs centaines de fois jusqu'au Soleil"], good: 2 },
        calc: { label: "Nombre de trajets Terre–Soleil (arrondi)", value: v, range: [Math.round(v * 0.95), Math.round(v * 1.05)] },
        reveal: "Longueur totale : " + M("2 \\cdot " + N(c) + " \\cdot 10^{13} = " + N(a, 1) + " \\cdot 10^{" + e + "}") + " m. Divisée par " + M("1{,}5 \\cdot 10^{11}") + " : environ " + T(v) + " trajets Terre–Soleil ! Tout cela tient dans un corps grâce à un enroulement extraordinaire." };
    } });
  // ===================== 07.12 nuit (session principale, lot 28) =====================
  add({ key: "douzejours", fam: "enigme", uses: [], outil: "les sommes cumulées : le jour k on reçoit 1 + 2 + … + k cadeaux ; on additionne ces nombres triangulaires.",
    make() {
      const n = pk([5, 8, 10, 12]), v = (n * (n + 1) * (n + 2)) / 6, tri = []; for (let k = 1; k <= Math.min(n, 5); k++) tri.push((k * (k + 1)) / 2);
      return { titre: "Les " + n + " jours de cadeaux", q: "Une vieille chanson raconte : le 1er jour, on reçoit 1 cadeau ; le 2e jour, 2 nouveaux cadeaux <b>plus</b> encore 1 comme la veille ; le 3e jour, 3 + 2 + 1… et ainsi de suite pendant " + n + " jours.",
        bet: { q: "Combien de cadeaux reçoit-on en tout ?", choices: ["Moins de 50", "Entre 50 et 200", "Plus de 200"], good: v < 50 ? 0 : v <= 200 ? 1 : 2 },
        calc: { label: "Nombre total de cadeaux", value: v },
        reveal: "Par jour : " + tri.join(", ") + (n > 5 ? "…" : "") + " (les nombres triangulaires). En tout : " + M("\\frac{" + n + " \\cdot " + (n + 1) + " \\cdot " + (n + 2) + "}{6} = " + v) + " cadeaux." + (n === 12 ? " Avec 12 jours : 364, presque un par jour de l'année !" : "") };
    } });
  add({ key: "brique", fam: "arnaque", uses: ["vol"], outil: "le volume du pavé : longueur × largeur × hauteur ; 1 L = 1'000 cm³.",
    make() {
      const [a, b, c] = pk([[7, 7, 20.5], [9.5, 6.5, 16.5], [6, 9.5, 17.5]]), v = Math.round(a * b * c * 10) / 10;
      return { titre: "La brique de lait", q: "Une brique de lait « 1 litre » mesure environ " + M(N(a) + "\\ \\text{cm}") + " × " + M(N(b) + "\\ \\text{cm}") + " × " + M(N(c) + "\\ \\text{cm}") + ".",
        bet: { q: "La brique peut-elle vraiment contenir un litre ?", choices: ["Non, elle est trop petite", "Oui, à peu près exactement", "Elle pourrait contenir 2 litres"], good: 1 },
        calc: { label: "Volume de la brique (en cm³, au dixième)", value: v, round: 0.1 },
        reveal: M(N(a) + " \\cdot " + N(b) + " \\cdot " + N(c) + " \\approx " + N(v)) + " cm³, et " + M("1\\ \\text{L} = 1\\text{'}000\\ \\text{cm}^3") + ". Le carton est épais de quelques dixièmes de millimètre et la brique n'est jamais remplie jusqu'en haut : le compte est bon !" };
    } });
  add({ key: "ascenseur", fam: "quotidien", uses: ["vitesse"], outil: "la vitesse : durée = distance ÷ vitesse ; 1 km/h ≈ 0,28 m/s, ou 1 m/s = 3,6 km/h.",
    make() {
      const h = pk([300, 450, 500]), s = pk([6, 10, 15]), v = Math.round(h / s);
      return { titre: "L'ascenseur du gratte-ciel", q: "L'ascenseur d'un gratte-ciel monte jusqu'à l'observatoire, à " + M(h + "\\ \\text{m}") + " de hauteur, à la vitesse de " + M(s + "\\ \\text{m/s}") + " (on oublie les phases d'accélération).",
        bet: { q: "Combien de temps dure la montée ?", choices: ["Moins d'une minute et demie", "Environ 5 minutes", "Plus de 10 minutes"], good: 0 },
        calc: { label: "Durée de la montée (en s)", value: v },
        reveal: M(h + " \\div " + s + (Number.isInteger(h / s) ? " = " : " \\approx ") + v) + " s. Sa vitesse vaut " + M(s + " \\cdot 3{,}6 = " + N(s * 3.6)) + " km/h : " + (s * 3.6 > 50 ? "plus vite qu'une voiture en ville, à la verticale !" : "comme un vélo rapide, mais à la verticale !") };
    } });
  // ===================== 07.12 nuit (session principale, lot 29) =====================
  add({ key: "carremagique", fam: "enigme", uses: [], outil: "la somme des entiers : 1 + 2 + … + m = m(m + 1)/2, répartie également entre les n lignes.",
    make() {
      const n = pk([3, 4, 5]), m = n * n, S = (m * (m + 1)) / 2, v = S / n;
      return { titre: "Le carré magique", q: "Dans un carré magique de " + n + " × " + n + " cases, on place les nombres de 1 à " + m + ", chacun une fois, de façon que chaque ligne, chaque colonne et chaque diagonale ait la même somme.",
        bet: { q: "Peut-on connaître cette somme sans construire le carré ?", choices: ["Non, elle dépend de la disposition", "Oui, elle est toujours la même"], good: 1 },
        calc: { label: "Somme de chaque ligne", value: v },
        reveal: "La somme de tous les nombres est " + M("1 + 2 + \\dots + " + m + " = \\frac{" + m + " \\cdot " + (m + 1) + "}{2} = " + S) + ". Elle se partage également entre les " + n + " lignes : " + M(S + " \\div " + n + " = " + v) + ". Pas besoin de trouver le carré pour connaître sa somme magique !" };
    } });
  add({ key: "correspondances", fam: "paradoxe", uses: ["proba"], outil: "les probabilités d'événements indépendants : on multiplie ; « tout se passe bien » = 0,9 × 0,9 × …",
    make() {
      const n = pk([4, 5, 6]), p = pk([90, 95]), v = Math.round(((p / 100) ** n) * 1000) / 10;
      return { titre: "Les correspondances", q: "Pour un long voyage, tu prends " + n + " trains et bus à la suite. Chacun est à l'heure avec une probabilité de " + pc(p) + ", indépendamment des autres. Il suffit d'un seul retard pour rater une correspondance.",
        bet: { q: "Quelle est la probabilité que tout se passe bien ?", choices: ["Environ " + pc(p) + ", comme chaque trajet", "Nettement moins", "Plus, car les retards se compensent"], good: 1 },
        calc: { label: "Probabilité que tout soit à l'heure (en %, au dixième)", value: v, round: 0.1 },
        reveal: M(N(p / 100) + "^{" + n + "} \\approx " + N(v / 100, 3)) + ", soit " + pc(v) + ". Le risque de rater au moins une correspondance est donc d'environ " + pc(Math.round((100 - v) * 10) / 10) + ". Chaque maillon fiable ne suffit pas : la chaîne entière l'est beaucoup moins." };
    } });
  add({ key: "inflation", fam: "arnaque", uses: ["pct", "puiss"], outil: "les pourcentages répétés : une hausse de t % par an multiplie le prix par (1 + t/100) chaque année.",
    make() {
      const t = pk([2, 3]), n = pk([10, 20, 30]), v = Math.round(((1 + t / 100) ** n - 1) * 1000) / 10;
      return { titre: "Les prix qui montent", q: "Les prix augmentent en moyenne de " + pc(t) + " par an. Un ami affirme : « En " + n + " ans, ça ne fait que " + pc(t * n) + " de hausse. »",
        bet: { q: "A-t-il raison ?", choices: ["Oui, " + t + " × " + n + " = " + t * n, "Non, la hausse est plus grande", "Non, la hausse est plus petite"], good: 1 },
        calc: { label: "Hausse totale en " + n + " ans (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Chaque année, les prix sont multipliés par " + M(N(1 + t / 100)) + " : en " + n + " ans, par " + M(N(1 + t / 100) + "^{" + n + "} \\approx " + N(1 + v / 100, 3)) + ", soit une hausse de " + pc(v) + " et non " + pc(t * n) + ". Les hausses s'appliquent aussi aux hausses précédentes." };
    } });
  // ===================== 07.12 nuit (session principale, lot 30) =====================
  add({ key: "cyclistes", fam: "enigme", uses: ["vitesse"], outil: "la vitesse : au lieu de suivre chaque aller-retour, on calcule la durée totale, puis distance = vitesse × durée.",
    make() {
      const d = pk([20, 30, 40]), c = pk([10, 15, 20]), m = pk([30, 40, 50]), t = d / (2 * c), v = Math.round(m * t * 10) / 10;
      return { titre: "La mouche entre deux vélos", q: "Deux cyclistes, à " + M(d + "\\ \\text{km}") + " l'un de l'autre, roulent l'un vers l'autre, chacun à " + M(c + "\\ \\text{km/h}") + ". Une mouche part du premier vélo à " + M(m + "\\ \\text{km/h}") + ", touche le second, revient au premier, et ainsi de suite, jusqu'à ce que les vélos se rencontrent.",
        bet: { q: "Peut-on calculer la distance totale parcourue par la mouche ?", choices: ["Non, il y a une infinité d'allers-retours", "Oui, et c'est même facile"], good: 1 },
        calc: { label: "Distance parcourue par la mouche (en km)", value: v, round: 0.1 },
        reveal: "Les vélos se rapprochent de " + M(c + " + " + c + " = " + 2 * c) + " km par heure : ils se rencontrent après " + M("\\frac{" + d + "}{" + 2 * c + "} " + (Number.isInteger(t) ? "=" : "\\approx") + " " + N(t, 2)) + " h. La mouche vole pendant tout ce temps : " + M(m + " \\cdot " + N(t, 2) + (Number.isInteger(m * t) ? " = " : " \\approx ") + N(v, 1)) + " km. Pas besoin d'additionner les allers-retours !" };
    } });
  add({ key: "dentifrice", fam: "fermi", uses: ["decdiv"], outil: "la division : durée = quantité totale ÷ consommation par jour.",
    make() {
      const T0 = pk([75, 100, 125]), g = pk([1, 1.5]), b = pk([2, 3]), v = Math.floor(T0 / (g * b));
      return { titre: "Le tube de dentifrice", q: "Un tube contient " + M(T0 + "\\ \\text{g}") + " de dentifrice. À chaque brossage, tu en utilises environ " + M(N(g) + "\\ \\text{g}") + ", et tu te brosses les dents " + b + " fois par jour.",
        bet: { q: "Combien de temps dure le tube ?", choices: ["Une semaine environ", "Entre deux semaines et deux mois", "Environ un an"], good: 1 },
        calc: { label: "Nombre de jours complets", value: v },
        reveal: "Par jour : " + M(N(g) + " \\cdot " + b + " = " + N(g * b)) + " g. Durée : " + M(T0 + " \\div " + N(g * b) + (Number.isInteger(T0 / (g * b)) ? " = " : " \\approx ") + N(T0 / (g * b), 1)) + ", soit " + v + " jours complets. Les publicités montrent souvent une bande de dentifrice sur toute la brosse : une noisette suffit, et le tube dure deux fois plus longtemps." };
    } });
  add({ key: "poules", fam: "enigme", uses: ["prop"], outil: "la proportionnalité en deux temps : on ramène à 1 poule pendant 1 jour, puis on multiplie par le nombre de poules et par le nombre de jours.",
    make() {
      const n = pk([6, 9, 12]), v = (2 * n * n) / 3;
      return { titre: "Les poules et les œufs", q: "Une énigme ancienne : « Une poule et demie pond un œuf et demi en un jour et demi. » Combien d'œufs pondent " + n + " poules en " + n + " jours ?",
        bet: { q: "Ta première idée ?", choices: [n + " œufs", "Plus de " + n * 2 + " œufs", "Moins de " + n + " œufs"], good: 1 },
        calc: { label: "Nombre d'œufs", value: v },
        reveal: "Une poule et demie pond un œuf et demi en un jour et demi, donc <b>une</b> poule pond <b>un</b> œuf en un jour et demi, soit " + M("\\frac{2}{3}") + " d'œuf par jour. " + n + " poules pendant " + n + " jours : " + M(n + " \\cdot " + n + " \\cdot \\frac{2}{3} = " + v) + " œufs. Le piège : deux grandeurs changent à la fois." };
    } });
  // ===================== 07.12 nuit (session principale, lot 31) =====================
  add({ key: "noeuds", fam: "quotidien", uses: ["prop"], outil: "la proportionnalité : 1 nœud = 1 mille marin par heure ≈ 1,852 km/h ; on multiplie par ce coefficient.",
    make() {
      const k = pk([12, 20, 25, 30]), v = Math.round(k * 1.852 * 10) / 10;
      return { titre: "La vitesse en nœuds", q: "Sur un bateau, la vitesse s'exprime en <b>nœuds</b> : 1 nœud vaut environ " + M("1{,}852\\ \\text{km/h}") + ". Un ferry file à " + k + " nœuds.",
        bet: { q: "Va-t-il plus vite qu'une voiture qui roule à " + M("50\\ \\text{km/h}") + " ?", choices: ["Oui", "Non"], good: v > 50 ? 0 : 1 },
        calc: { label: "Vitesse du ferry (en km/h, au dixième)", value: v, round: 0.1 },
        reveal: M(k + " \\cdot 1{,}852 \\approx " + N(v)) + " km/h. Autrefois, on mesurait cette vitesse avec une corde à nœuds réguliers jetée à l'eau : on comptait combien de nœuds filaient pendant un temps donné, d'où le nom !" };
    } });
  add({ key: "echellebateau", fam: "enigme", uses: [], outil: "le bon modèle avant le calcul : un bateau flotte, il monte avec l'eau.",
    make() {
      const k = pk([5, 6, 8]), e = pk([20, 25, 30]), m = pk([2, 3, 4]);
      return { titre: "L'échelle du bateau", q: "Une échelle de corde pend le long d'un bateau amarré au port. " + k + " barreaux sont hors de l'eau, espacés de " + M(e + "\\ \\text{cm}") + ". La marée monte de " + M(m * e + "\\ \\text{cm}") + " pendant l'heure suivante.",
        bet: { q: "Combien de barreaux seront hors de l'eau après une heure ?", choices: [(k - m) + " barreaux", k + " barreaux", (k + m) + " barreaux"], good: 1 },
        calc: { label: "Barreaux hors de l'eau", value: k },
        reveal: "Le piège : " + M(m * e + " \\div " + e + " = " + m) + " barreaux noyés, il en resterait " + (k - m) + "… Mais le bateau flotte : il monte avec la marée, et l'échelle avec lui. Il reste " + k + " barreaux hors de l'eau. Avant de calculer, on vérifie que le calcul a un sens !" };
    } });
  add({ key: "chiffrespuiss", fam: "paradoxe", uses: ["log"], outil: "le logarithme décimal : un entier N a ⌊log N⌋ + 1 chiffres, et log(2ⁿ) = n × log 2 ≈ n × 0,301.",
    make() {
      const n = pk([50, 64, 100, 200]), v = Math.floor(n * Math.log10(2)) + 1;
      return { titre: "Combien de chiffres ?", q: "On calcule " + M("2^{" + n + "}") + " (2 multiplié " + n + " fois par lui-même). On sait que " + M("\\log 2 \\approx 0{,}301") + ".",
        bet: { q: "Combien de chiffres a ce nombre ?", choices: ["Environ " + n, "Environ " + Math.round(n / 3), "Environ " + Math.round(n / 10)], good: 1 },
        calc: { label: "Nombre de chiffres de 2^" + n, value: v },
        reveal: M("\\log(2^{" + n + "}) = " + n + " \\cdot \\log 2 \\approx " + N(n * Math.log10(2), 2)) + ", donc " + M("2^{" + n + "} \\approx 10^{" + N(n * Math.log10(2), 2) + "}") + " : il a " + v + " chiffres. Chaque fois qu'on double 10 fois, on gagne environ 3 chiffres, car " + M("2^{10} = 1\\text{'}024 \\approx 10^3") + "." };
    } });
  // ===================== 07.12 nuit (session principale, lot 32) =====================
  add({ key: "pneu", fam: "fermi", uses: ["decdiv"], outil: "la division : durée de vie = épaisseur utilisable ÷ usure par kilomètre, dans la même unité.",
    make() {
      const e0 = pk([8, 9]), lim = pk([2, 3]), u = pk([0.1, 0.12, 0.15]), v = Math.round((((e0 - lim) / u) * 1000) / 100) * 100;
      return { titre: "Les pneus s'usent", q: "Un pneu neuf a des rainures de " + M(e0 + "\\ \\text{mm}") + " de profondeur. On le change quand il n'en reste plus que " + M(lim + "\\ \\text{mm}") + ". Il perd environ " + M(N(u) + "\\ \\text{mm}") + " tous les 1'000 km.",
        bet: { q: "Combien de kilomètres peut-on rouler avec ce pneu ?", choices: ["Quelques milliers", "Plusieurs dizaines de milliers", "Plus d'un million"], good: 1 },
        calc: { label: "Distance possible (en km, à la centaine)", value: v, range: [v - 200, v + 200] },
        reveal: "Épaisseur utilisable : " + M(e0 + " - " + lim + " = " + (e0 - lim)) + " mm. Nombre de tranches de 1'000 km : " + M((e0 - lim) + " \\div " + N(u) + " \\approx " + N((e0 - lim) / u, 1)) + ", soit environ " + T(v) + " km. À 15'000 km par an, cela fait quelques années." };
    } });
  add({ key: "vague", fam: "paradoxe", uses: ["rac"], outil: "la racine carrée : en eau profonde, un tsunami avance à environ √(10 × profondeur) mètres par seconde.",
    make() {
      const h = pk([1000, 2500, 4000, 6000]), v = Math.round(Math.sqrt(10 * h) * 3.6);
      return { titre: "La vague géante", q: "Au large, dans un océan profond de " + M(N(h) + "\\ \\text{m}") + ", un tsunami se déplace à une vitesse d'environ " + M("\\sqrt{10 \\cdot h}") + " mètres par seconde, où h est la profondeur en mètres. Au large, la vague ne mesure que quelques dizaines de centimètres de haut.",
        bet: { q: "À quelle vitesse avance-t-elle ?", choices: ["Comme un nageur", "Comme une voiture en ville", "Comme un TGV, voire un avion de ligne"], good: 2 },
        calc: { label: "Vitesse (en km/h, arrondie à l'unité)", value: v, range: [v - 3, v + 3] },
        reveal: M("\\sqrt{10 \\cdot " + N(h) + "} = \\sqrt{" + N(10 * h) + "} \\approx " + N(Math.sqrt(10 * h), 1)) + " m/s, et " + M("\\times 3{,}6") + " : environ " + T(v) + " km/h. Près des côtes, la profondeur diminue, la vague ralentit… et monte : elle peut dépasser 10 mètres." };
    } });
  add({ key: "balancoire", fam: "quotidien", uses: ["rac"], outil: "la racine carrée : la durée d'un aller-retour d'une balançoire vaut environ 2 × √(longueur des cordes) secondes (longueur en mètres).",
    make() {
      const L = pk([1.5, 2, 2.5, 3, 4]), v = Math.round(2 * Math.sqrt(L) * 100) / 100;
      return { titre: "Le rythme de la balançoire", q: "La durée d'un aller-retour d'une balançoire vaut environ " + M("2\\sqrt{L}") + " secondes, où L est la longueur des cordes en mètres (on ne tient pas compte de l'élan). Les cordes mesurent " + M(N(L) + "\\ \\text{m}") + ".",
        bet: { q: "Si l'on prend des cordes 4 fois plus longues, l'aller-retour dure…", choices: ["4 fois plus longtemps", "2 fois plus longtemps", "Pareil"], good: 1 },
        calc: { label: "Durée d'un aller-retour (en s, au centième)", value: v, round: 0.01 },
        reveal: M("2\\sqrt{" + N(L) + "} \\approx " + N(v)) + " s. Avec des cordes 4 fois plus longues : " + M("2\\sqrt{4L} = 2 \\cdot 2\\sqrt{L}") + ", soit 2 fois plus longtemps. Et la masse de l'enfant n'y change rien !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 33) =====================
  add({ key: "ecluse", fam: "fermi", uses: ["vol"], outil: "le volume du pavé : longueur × largeur × hauteur ; 1 m³ = 1'000 L.",
    make() {
      const [L, l] = pk([[100, 12], [85, 12], [190, 24], [40, 6]]), h = pk([3, 5, 8]), v = L * l * h;
      return { titre: "Le bateau dans l'écluse", q: "Pour faire descendre un bateau, une écluse vide son bassin de " + M(L + "\\ \\text{m}") + " de long et " + M(l + "\\ \\text{m}") + " de large : l'eau baisse de " + M(h + "\\ \\text{m}") + ".",
        bet: { q: "Combien d'eau part à chaque passage ?", choices: ["L'équivalent de quelques baignoires", "Des milliers de mètres cubes", "Des milliards de litres"], good: 1 },
        calc: { label: "Volume vidé (en m³)", value: v },
        reveal: M(L + " \\cdot " + l + " \\cdot " + h + " = " + N(v)) + " m³, soit " + M(N(v * 1000)) + " litres, à chaque bateau. Et pourtant aucune pompe : l'eau descend toute seule, par gravité." };
    } });
  add({ key: "ballonsonde", fam: "paradoxe", uses: ["puiss"], outil: "les puissances : si le volume d'une sphère est multiplié par k, son diamètre est multiplié par ∛k (racine cubique).",
    make() {
      const k = pk([8, 27, 64, 125]), r = Math.round(Math.cbrt(k)), d = pk([2, 3]);
      return { titre: "Le ballon-sonde qui gonfle", q: "Un ballon-sonde météo part avec un diamètre de " + M(d + "\\ \\text{m}") + ". En montant, l'air autour devient si rare que le volume du ballon est multiplié par " + k + ".",
        bet: { q: "Son diamètre est multiplié par…", choices: [String(k), "beaucoup moins : " + r, String(Math.round(k / 2))], good: 1 },
        calc: { label: "Diamètre en altitude (en m)", value: d * r },
        reveal: "Le volume d'une sphère est proportionnel au cube du diamètre. Volume × " + k + " donne diamètre × " + M("\\sqrt[3]{" + k + "} = " + r) + ", car " + M(r + "^3 = " + k) + ". Le ballon passe de " + d + " m à " + M(d + " \\cdot " + r + " = " + d * r) + " m, puis il éclate et l'instrument redescend en parachute." };
    } });
  add({ key: "neurones", fam: "fermi", uses: ["sci"], outil: "la notation scientifique et les conversions : nombre ÷ (secondes par an) donne des années.",
    make() {
      const n = pk([86, 100]), r = pk([2, 5, 10]), v = Math.round((n * 1e9) / r / 31536000);
      return { titre: "Compter ses neurones", q: "Ton cerveau compte environ " + M(n + " \\cdot 10^9") + " neurones. Tu décides de les compter, à raison de " + r + " par seconde, jour et nuit, sans pause. Une année dure environ " + M("3{,}15 \\cdot 10^7") + " secondes.",
        bet: { q: "Combien de temps te faudrait-il ?", choices: ["Quelques semaines", "Une vie entière", "Des centaines d'années ou plus"], good: 2 },
        calc: { label: "Durée (en années, arrondie)", value: v, range: [Math.round(v * 0.97), Math.round(v * 1.03)] },
        reveal: "Secondes : " + M(n + " \\cdot 10^9 \\div " + r + (r > 1 ? " = " + N(n / r, 1) + " \\cdot 10^9" : "")) + ". Années : " + M("\\div 3{,}15 \\cdot 10^7 \\approx " + N(v)) + ". Il faudrait environ " + T(v) + " ans !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 34) =====================
  add({ key: "jeude", fam: "arnaque", uses: ["proba"], outil: "la moyenne des gains (espérance) : chaque face d'un dé équilibré sort en moyenne 1 fois sur 6 ; gain moyen = (1 + 2 + … + 6) ÷ 6 = 3,5.",
    make() {
      const m = pk([4, 5]), n = pk([20, 50, 100]), v = (m - 3.5) * n;
      return { titre: "Le stand du dé", q: "À la kermesse, un stand propose : tu mises " + m + " jetons, tu lances un dé équilibré, et tu récupères autant de jetons que le nombre affiché. « Tu peux gagner jusqu'à 6 jetons ! » Tu joues " + n + " fois.",
        bet: { q: "En moyenne, sur toutes ces parties…", choices: ["tu gagnes des jetons", "tu en perds", "c'est équilibré"], good: 1 },
        calc: { label: "Jetons perdus en moyenne sur " + n + " parties", value: v },
        reveal: "En moyenne, un lancer rapporte " + M("\\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5") + " jetons, pour une mise de " + m + ". Tu perds donc " + M(N(m - 3.5)) + " jeton par partie en moyenne, soit environ " + M(N(m - 3.5) + " \\cdot " + n + " = " + N(v)) + " jetons. Le stand gagne toujours à la longue : c'est le principe de tous les jeux d'argent." };
    } });
  add({ key: "attente", fam: "paradoxe", uses: ["diagr"], outil: "la moyenne : si tu arrives au hasard, ton attente est répartie entre 0 et l'intervalle ; elle vaut en moyenne la moitié de l'intervalle.",
    make() {
      const t = pk([8, 10, 12, 15, 20]), v = t / 2;
      return { titre: "Attendre le bus", q: "Un bus passe exactement toutes les " + t + " minutes. Tu arrives à l'arrêt à un moment au hasard, sans regarder l'horaire.",
        bet: { q: "Combien de temps attends-tu en moyenne ?", choices: [t + " minutes", "La moitié : " + M(N(v)) + " minutes", "Presque rien, il y a souvent un bus"], good: 1 },
        calc: { label: "Attente moyenne (en minutes)", value: v, round: 0.1 },
        reveal: "Selon le moment où tu arrives, tu attends entre 0 et " + t + " minutes, et toutes ces durées sont aussi probables : en moyenne " + M("\\frac{0 + " + t + "}{2} = " + N(v)) + " minutes. Si les bus arrivent irrégulièrement (deux collés, puis un long trou), l'attente moyenne s'allonge : tu as plus de chances d'arriver pendant le long trou !" };
    } });
  add({ key: "lampe", fam: "paradoxe", uses: ["puiss"], outil: "les puissances : l'éclairage reçu diminue comme le carré de la distance à la lampe ; distance × k donne éclairage ÷ k².",
    make() {
      const d = pk([1, 2]), k = pk([2, 3, 4]), v = k * k;
      return { titre: "Lire plus loin de la lampe", q: "Tu lis à " + M(d + "\\ \\text{m}") + " d'une lampe. Tu t'éloignes jusqu'à " + M(d * k + "\\ \\text{m}") + ". La lumière qui arrive sur ta page diminue comme le carré de la distance.",
        bet: { q: "Ta page est éclairée…", choices: [k + " fois moins", "bien plus que " + k + " fois moins", "un peu moins"], good: 1 },
        calc: { label: "Combien de fois moins éclairée ?", value: v },
        reveal: "Distance multipliée par " + k + ", éclairage divisé par " + M(k + "^2 = " + v) + ". La même lumière se répartit sur une surface " + v + " fois plus grande. Pour bien lire, rapproche-toi plutôt que de changer d'ampoule !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 35) =====================
  add({ key: "systemesolaire", fam: "fermi", uses: ["echelle"], outil: "l'échelle : toutes les longueurs sont divisées par le même nombre ; distance réduite = diamètre réduit × (distance réelle ÷ diamètre réel).",
    make() {
      const b = pk([20, 30, 50]), v = Math.round((b * 107.6) / 100);
      return { titre: "Le système solaire dans la cour", q: "Le Soleil a un diamètre d'environ " + M("1{,}39\\ \\text{million de km}") + " et la Terre est à environ " + M("150\\ \\text{millions de km}") + " de lui. Dans une maquette, le Soleil est un ballon de " + M(b + "\\ \\text{cm}") + " de diamètre.",
        bet: { q: "À quelle distance du ballon faut-il placer la Terre ?", choices: ["À environ 1 m", "À plusieurs dizaines de mètres", "À plusieurs kilomètres"], good: 1 },
        calc: { label: "Distance Soleil–Terre dans la maquette (en m)", value: v, range: [v - 1, v + 1] },
        reveal: "La distance vaut " + M("\\frac{150}{1{,}39} \\approx 108") + " diamètres du Soleil. Dans la maquette : " + M(b + "\\ \\text{cm} \\cdot 108 \\approx " + N(b * 108) + "\\ \\text{cm}") + ", soit environ " + T(v) + " m. Et la Terre ne serait qu'une bille de " + M(N(Math.round(b * 100 / 109) / 10) + "\\ \\text{mm}") + ". L'espace est surtout… vide." };
    } });
  add({ key: "livreaudio", fam: "paradoxe", uses: ["prop"], outil: "la proportionnalité inverse : à vitesse multipliée par k, la durée est divisée par k (et non diminuée de k − 1 fois la durée).",
    make() {
      const h = pk([6, 9, 12]), [k, lab] = pk([[1.5, "1,5"], [2, "2"], [1.25, "1,25"]]), v = Math.round((h / k) * 100) / 100;
      return { titre: "Le livre audio en accéléré", q: "Un livre audio dure " + h + " heures. Tu l'écoutes à la vitesse « × " + lab + " ».",
        bet: { q: "Quel temps gagnes-tu ?", choices: [k === 2 ? "La moitié du temps" : "Exactement " + pc(Math.round((k - 1) * 100)) + " du temps", k === 2 ? "Moins de la moitié" : "Moins que ça", "Plus que ça"], good: k === 2 ? 0 : 1 },
        calc: { label: "Durée d'écoute (en heures, au centième)", value: v, round: 0.01 },
        reveal: "La durée est divisée par " + lab + " : " + M(h + " \\div " + N(k) + (Number.isInteger(h / k) ? " = " : " \\approx ") + N(v)) + " h. Tu gagnes " + M(N(Math.round((h - h / k) * 100) / 100)) + " h, soit " + pc(Math.round((1 - 1 / k) * 1000) / 10) + " du temps" + (k === 2 ? "." : ", et non " + pc(Math.round((k - 1) * 100)) + ".") };
    } });
  // ===================== 07.12 nuit (session principale, lot 36) =====================
  add({ key: "scotch", fam: "fermi", uses: ["disque"], outil: "l'aire de l'anneau : π(R² − r²) ; la bande déroulée a la même aire, donc longueur = aire ÷ épaisseur.",
    make() {
      const [R, r] = pk([[4, 3], [5, 3.8], [3.5, 2.5]]), e = pk([0.05, 0.04]), A = Math.PI * (R * R - r * r), v = Math.round(A / (e / 10) / 100);
      return { titre: "Le rouleau de ruban adhésif", q: "Un rouleau de ruban adhésif a un rayon extérieur de " + M(N(R) + "\\ \\text{cm}") + " et un trou de rayon " + M(N(r) + "\\ \\text{cm}") + ". Le ruban est épais de " + M(N(e) + "\\ \\text{mm}") + ".",
        bet: { q: "Quelle longueur de ruban contient le rouleau ?", choices: ["Environ 1 m", "Quelques dizaines de mètres", "Plusieurs kilomètres"], good: 1 },
        calc: { label: "Longueur du ruban (en m)", value: v, range: [Math.round(v * 0.95), Math.round(v * 1.05)] },
        reveal: "Vu de côté, le ruban occupe un anneau d'aire " + M("\\pi(" + N(R) + "^2 - " + N(r) + "^2) \\approx " + N(A, 1)) + " cm². Déroulé, c'est un long rectangle de même aire et de largeur " + M(N(e) + "\\ \\text{mm} = " + N(e / 10) + "\\ \\text{cm}") + " : longueur " + M("\\approx " + N(A, 1) + " \\div " + N(e / 10) + " \\approx " + N(Math.round(A / (e / 10)))) + " cm, soit environ " + T(v) + " m." };
    } });
  add({ key: "eolienne", fam: "paradoxe", uses: ["puiss"], outil: "les puissances : la puissance d'une éolienne est proportionnelle au cube de la vitesse du vent.",
    make() {
      const [a, b] = pk([[5, 10], [4, 8], [6, 9], [5, 15]]), v = Math.round(((b / a) ** 3) * 100) / 100;
      return { titre: "Le vent double, l'éolienne…", q: "La puissance d'une éolienne est proportionnelle au <b>cube</b> de la vitesse du vent. Le vent passe de " + M(a + "\\ \\text{m/s}") + " à " + M(b + "\\ \\text{m/s}") + ".",
        bet: { q: "Sa puissance est multipliée par…", choices: ["autant que le vent", "beaucoup plus que le vent", "un peu plus que le vent"], good: 1 },
        calc: { label: "Facteur de puissance (au centième)", value: v, round: 0.01 },
        reveal: "Vent multiplié par " + M("\\frac{" + b + "}{" + a + "}") + ", puissance multipliée par " + M("\\left(\\frac{" + b + "}{" + a + "}\\right)^3 \\approx " + N(v)) + ". C'est pourquoi on installe les éoliennes là où le vent est le plus fort (en altitude, en mer) : quelques mètres par seconde de plus changent tout." };
    } });
  // ===================== 07.12 nuit (session principale, lot 37) =====================
  add({ key: "cernes", fam: "fermi", uses: ["decdiv"], outil: "la division et les conversions : âge ≈ rayon du tronc ÷ épaisseur d'un cerne (un cerne par an).",
    make() {
      const d = pk([40, 60, 80, 120]), e = pk([2, 2.5, 4]), v = Math.round((d / 2) * 10 / e);
      return { titre: "L'âge de l'arbre", q: "Le tronc d'un chêne mesure " + M(d + "\\ \\text{cm}") + " de diamètre. Chaque année, l'arbre ajoute un cerne (un anneau de bois) d'environ " + M(N(e) + "\\ \\text{mm}") + " d'épaisseur.",
        bet: { q: "Quel âge a l'arbre, environ ?", choices: ["Une dizaine d'années", "Plusieurs dizaines d'années ou plus d'un siècle", "Plus de mille ans"], good: 1 },
        calc: { label: "Âge estimé (en années)", value: v, range: [v - 2, v + 2] },
        reveal: "Attention, les cernes s'empilent sur le <b>rayon</b> : " + M(d + " \\div 2 = " + d / 2) + " cm, soit " + M(N(d * 5) + "\\ \\text{mm}") + ". Âge : " + M(N(d * 5) + " \\div " + N(e) + " = " + N(v)) + " ans. Diviser le diamètre donnerait le double : un piège classique." };
    } });
  add({ key: "deuxas", fam: "paradoxe", uses: ["proba"], outil: "les probabilités successives : après un premier tirage sans remise, il reste une carte de moins et un as de moins ; on multiplie les deux probabilités.",
    make() {
      const [n, a, lab] = pk([[52, 4, "as"], [32, 4, "as"], [36, 4, "as"], [52, 13, "cœurs"]]), v = Math.round(((a / n) * ((a - 1) / (n - 1))) * 10000) / 100;
      return { titre: "Deux " + lab + " d'affilée", q: "Dans un jeu de " + n + " cartes bien mélangé, il y a " + a + " " + lab + ". Tu tires deux cartes, l'une après l'autre, sans remettre la première.",
        bet: { q: "Quelle est la probabilité que ce soient deux " + lab + " ?", choices: ["Environ " + pc(Math.round(200 * a / n) / 2) + " (deux fois la chance d'un seul)", "Beaucoup moins que ça", "Exactement " + pc(Math.round(1000 * a / n) / 10)], good: 1 },
        calc: { label: "Probabilité (en %, au centième)", value: v, round: 0.01 },
        reveal: M("\\frac{" + a + "}{" + n + "} \\cdot \\frac{" + (a - 1) + "}{" + (n - 1) + "} = \\frac{" + a * (a - 1) + "}{" + n * (n - 1) + "} \\approx " + N(v / 100, 4)) + ", soit " + pc(v) + ". Deux événements à la suite, c'est un produit : la probabilité diminue, elle ne s'additionne pas." };
    } });
  add({ key: "grenouille", fam: "paradoxe", uses: ["suitegeom"], outil: "la suite géométrique : chaque saut couvre la moitié de ce qui reste ; après n sauts, il reste 1/2ⁿ de la distance.",
    make() {
      const n = pk([5, 7, 10]), D = pk([2, 4, 8]), r = D / 2 ** n, v = Math.round((1 - 1 / 2 ** n) * 1000) / 10;
      return { titre: "La grenouille qui n'arrive jamais", q: "Une grenouille est à " + M(D + "\\ \\text{m}") + " de la mare. À chaque saut, elle parcourt exactement la <b>moitié</b> de la distance qui lui reste. Elle fait " + n + " sauts.",
        bet: { q: "Où en est-elle ?", choices: ["Elle est arrivée depuis longtemps", "Presque arrivée, mais pas tout à fait", "Encore à mi-chemin environ"], good: 1 },
        calc: { label: "Part du trajet parcourue (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Il reste " + M("\\frac{1}{2^{" + n + "}} = \\frac{1}{" + 2 ** n + "}") + " du trajet, soit " + M(N(r * 100, 2) + "\\ \\text{cm}") + " : elle a parcouru " + pc(v) + ". Elle s'approche aussi près qu'on veut de la mare, sans jamais l'atteindre : la somme " + M("\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots") + " tend vers 1." };
    } });
  // ===================== 07.12 nuit (session principale, lot 38) =====================
  add({ key: "pavage", fam: "enigme", uses: ["angles"], outil: "les angles : autour d'un sommet, les angles des polygones qui se touchent font 360° ; on divise 360° par l'angle d'un polygone.",
    make() {
      const [nom, a] = pk([["triangles équilatéraux", 60], ["carrés", 90], ["hexagones réguliers", 120]]), v = 360 / a;
      return { titre: "Le carrelage parfait", q: "On carrelle un sol uniquement avec des " + nom + " identiques, sans trou ni chevauchement. Chaque angle de ces polygones mesure " + a + "°.",
        bet: { q: "Combien de " + nom + " se rejoignent en chaque sommet ?", choices: ["Toujours 4, comme les carrés", "Ça dépend du polygone", "Toujours 3"], good: 1 },
        calc: { label: "Nombre de polygones autour d'un sommet", value: v },
        reveal: "Autour d'un sommet, les angles font un tour complet : " + M("360° \\div " + a + "° = " + v) + ". Seuls trois polygones réguliers pavent le plan ainsi : triangle (6 par sommet), carré (4) et hexagone (3). Le pentagone (108°) ne marche pas : " + M("360 \\div 108") + " n'est pas entier. Les abeilles ont choisi l'hexagone !" };
    } });
  add({ key: "kheops", fam: "fermi", uses: ["volcone"], outil: "le volume de la pyramide : aire de la base × hauteur ÷ 3 ; puis nombre de blocs = volume ÷ volume d'un bloc.",
    make() {
      const b = pk([1, 1.2, 1.5]), V = (230 * 230 * 146) / 3, v = Math.round(V / b / 1000) * 1000;
      return { titre: "Les blocs de la grande pyramide", q: "La grande pyramide de Khéops avait une base carrée d'environ " + M("230\\ \\text{m}") + " de côté et une hauteur d'environ " + M("146\\ \\text{m}") + ". On suppose qu'elle est pleine, faite de blocs d'environ " + M(N(b) + "\\ \\text{m}^3") + " chacun.",
        bet: { q: "Combien de blocs a-t-il fallu ?", choices: ["Quelques milliers", "Environ deux millions", "Plus d'un milliard"], good: 1 },
        calc: { label: "Nombre de blocs (au millier près)", value: v, range: [Math.round(v * 0.97), Math.round(v * 1.03)] },
        reveal: "Volume : " + M("\\frac{230^2 \\cdot 146}{3} \\approx " + N(Math.round(V))) + " m³. Blocs : " + M(N(Math.round(V)) + " \\div " + N(b) + " \\approx " + N(v)) + ". Construite en une vingtaine d'années, cela fait plusieurs centaines de blocs posés chaque jour !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 39) =====================
  add({ key: "selmer", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions : 1 m³ = 1'000 L ; masse de sel = volume en litres × grammes de sel par litre.",
    make() {
      const g = pk([30, 35, 38]), V = pk([1, 2, 5]), v = (g * V * 1000) / 1000;
      return { titre: "Le sel de la mer", q: "L'eau de mer contient environ " + M(g + "\\ \\text{g}") + " de sel par litre. Dans un marais salant, on laisse s'évaporer " + M(V + "\\ \\text{m}^3") + " d'eau de mer.",
        bet: { q: "Quelle masse de sel récolte-t-on ?", choices: ["Quelques grammes", "Des dizaines de kilos ou plus", "Plusieurs tonnes"], good: 1 },
        calc: { label: "Masse de sel (en kg)", value: v },
        reveal: M(V + "\\ \\text{m}^3 = " + N(V * 1000) + "\\ \\text{L}") + ", et " + M(N(V * 1000) + " \\cdot " + g + " = " + N(g * V * 1000)) + " g, soit " + M(N(v) + "\\ \\text{kg}") + ". Le Soleil et le vent font tout le travail." };
    } });
  add({ key: "melangejus", fam: "enigme", uses: ["pct"], outil: "la moyenne pondérée : on calcule la quantité de jus pur dans chaque bouteille, on additionne, puis on divise par le volume total.",
    make() {
      let a, p, b, q, v; do { a = pk([1, 2, 3]); p = pk([10, 20, 30]); b = pk([1, 2, 3]); q = pk([50, 60, 80]); v = (a * p + b * q) / (a + b); } while (a === b || !Number.isInteger(v * 10));
      return { titre: "Le mélange de jus", q: "Tu verses " + a + " L de boisson à " + pc(p) + " de jus de fruit et " + b + " L de boisson à " + pc(q) + " de jus dans une grande carafe.",
        bet: { q: "Quel pourcentage de jus contient le mélange ?", choices: ["La moyenne des deux : " + pc((p + q) / 2), "Plus proche de " + pc(a > b ? p : q), "Plus proche de " + pc(a > b ? q : p)], good: 1 },
        calc: { label: "Pourcentage de jus dans le mélange (en %, au dixième)", value: v, round: 0.1 },
        reveal: "Jus pur : " + M(a + " \\cdot " + N(p / 100) + " + " + b + " \\cdot " + N(q / 100) + " = " + N((a * p + b * q) / 100)) + " L, dans " + (a + b) + " L de mélange : " + M(N((a * p + b * q) / 100) + " \\div " + (a + b) + (Number.isInteger(v * 10) ? " = " : " \\approx ") + N(v / 100, 3)) + ", soit " + pc(v) + ". La bouteille la plus grosse pèse plus lourd dans la moyenne." };
    } });
  // ===================== 07.12 nuit (session principale, lot 40) =====================
  add({ key: "vache", fam: "fermi", uses: ["decdiv"], outil: "la division : nombre de verres = volume total ÷ volume d'un verre, dans la même unité.",
    make() {
      const L = pk([20, 25, 30, 35]), c = pk([2, 2.5]), v = Math.round((L * 10) / c);
      return { titre: "La vache laitière", q: "Une vache laitière donne environ " + M(L + "\\ \\text{L}") + " de lait par jour. Un verre contient " + M(N(c) + "\\ \\text{dL}") + ".",
        bet: { q: "Combien de verres de lait par jour et par vache ?", choices: ["Une dizaine", "Une centaine environ", "Plus de mille"], good: 1 },
        calc: { label: "Nombre de verres", value: v },
        reveal: M(L + "\\ \\text{L} = " + L * 10 + "\\ \\text{dL}") + ", et " + M(L * 10 + " \\div " + N(c) + " = " + v) + " verres. De quoi servir une grande école chaque jour… avec une seule vache !" };
    } });
  add({ key: "carreenergie", fam: "paradoxe", uses: ["decdiv"], outil: "l'énergie : pour monter d'une hauteur h, il faut une énergie masse × 10 × h (en joules, masse en kg, h en m) ; donc h = énergie ÷ (masse × 10).",
    make() {
      const k = pk([20, 25, 30]), m = pk([40, 50, 60]), E = k * 4184, v = Math.round(E / (m * 10));
      return { titre: "Un carré de chocolat pour grimper", q: "Un carré de chocolat apporte environ " + k + " kilocalories, soit " + M(N(E) + "\\ \\text{J}") + ". Pour monter de h mètres, une personne de m kilos doit fournir environ " + M("m \\cdot 10 \\cdot h") + " joules. Tu pèses " + m + " kg.",
        bet: { q: "En théorie, de combien de mètres un carré te permet-il de monter ?", choices: ["De quelques marches", "D'un immeuble entier ou plus", "D'un sommet des Alpes"], good: 1 },
        calc: { label: "Hauteur (en m)", value: v, range: [v - 2, v + 2] },
        reveal: M("h = \\frac{" + N(E) + "}{" + m + " \\cdot 10} \\approx " + N(v)) + " m. En réalité, le corps n'utilise qu'environ un quart de cette énergie pour grimper (le reste chauffe) : environ " + M(N(Math.round(v / 4))) + " m, ce qui reste une bonne tour !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 41) =====================
  add({ key: "vis", fam: "quotidien", uses: ["decdiv"], outil: "la division : nombre de tours = longueur à visser ÷ pas de la vis (avance par tour), dans la même unité.",
    make() {
      const L = pk([2, 3, 4, 5]), p = pk([1, 1.25, 1.5, 2]), v = (L * 10) / p;
      return { titre: "Combien de tours de tournevis ?", q: "Une vis avance de " + M(N(p) + "\\ \\text{mm}") + " à chaque tour (c'est son « pas »). Elle doit s'enfoncer de " + M(L + "\\ \\text{cm}") + " dans le bois.",
        bet: { q: "Combien de tours faut-il donner ?", choices: ["Environ " + L, "Une dizaine ou plus", "Plus de cent"], good: 1 },
        calc: { label: "Nombre de tours", value: v, round: 0.1 },
        reveal: M(L + "\\ \\text{cm} = " + L * 10 + "\\ \\text{mm}") + ", et " + M(L * 10 + " \\div " + N(p) + (Number.isInteger(v) ? " = " : " \\approx ") + N(v, 1)) + " tours. Le piège : comparer des centimètres et des millimètres sans convertir." };
    } });
  add({ key: "petanque", fam: "paradoxe", uses: ["volcone"], outil: "le volume de la boule : (4/3) × π × r³ ; masse = volume × masse volumique.",
    make() {
      const d = pk([7.2, 7.5, 7.8]), r = d / 2, V = (4 / 3) * Math.PI * r ** 3, v = Math.round((V * 7.8) / 10) * 10;
      return { titre: "La boule de pétanque", q: "Une boule de pétanque mesure " + M(N(d) + "\\ \\text{cm}") + " de diamètre et pèse environ " + M("700\\ \\text{g}") + ". Elle est en acier, dont la masse volumique vaut " + M("7{,}8\\ \\text{g/cm}^3") + ".",
        bet: { q: "Si elle était pleine d'acier, pèserait-elle 700 g ?", choices: ["Oui, à peu près", "Non, bien plus : elle est donc creuse", "Non, bien moins"], good: 1 },
        calc: { label: "Masse d'une boule pleine (en g, à la dizaine)", value: v, range: [v - 30, v + 30] },
        reveal: "Volume : " + M("\\frac{4}{3} \\pi \\cdot " + N(r) + "^3 \\approx " + N(V, 1)) + " cm³. Masse si elle était pleine : " + M(N(V, 1) + " \\cdot 7{,}8 \\approx " + N(v)) + " g, plus du double de 700 g. Les boules sont donc creuses : un calcul de volume suffit à le savoir sans la scier !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 42) =====================
  add({ key: "pommeeau", fam: "quotidien", uses: ["pct"], outil: "les pourcentages : masse d'eau = masse totale × pourcentage d'eau ÷ 100.",
    make() {
      const [f, p] = pk([["une pomme", 85], ["une tranche de pastèque", 92], ["un concombre", 95], ["une banane", 75]]), m = pk([150, 200, 250]), v = (m * p) / 100;
      return { titre: "Croquer de l'eau", q: "Tu manges " + f + " de " + M(m + "\\ \\text{g}") + ". Elle contient environ " + pc(p) + " d'eau.",
        bet: { q: "Combien de grammes d'eau bois-tu en la mangeant ?", choices: ["Quelques grammes", "Plus de la moitié de sa masse", "Rien, c'est un aliment solide"], good: 1 },
        calc: { label: "Masse d'eau (en g)", value: v, round: 0.1 },
        reveal: M(m + " \\cdot " + N(p / 100) + " = " + N(v)) + " g d'eau, soit presque un verre. Les fruits et légumes fournissent une bonne partie de l'eau dont le corps a besoin." };
    } });
  add({ key: "parking", fam: "fermi", uses: ["decdiv"], outil: "la division : nombre de places = aire disponible ÷ aire occupée par une place (allées comprises) ; 1 hectare = 10'000 m².",
    make() {
      const ha = pk([1, 2]), p = pk([25, 30]), v = Math.round((ha * 10000) / p);
      return { titre: "Le parking d'un hectare", q: "Un parking couvre " + ha + " hectare" + (ha > 1 ? "s" : "") + " (1 ha = " + M("10\\text{'}000\\ \\text{m}^2") + "). Une voiture garée occupe environ " + M(p + "\\ \\text{m}^2") + ", en comptant sa part des allées pour circuler.",
        bet: { q: "Combien de voitures peut-on y garer ?", choices: ["Une cinquantaine", "Plusieurs centaines", "Plus de dix mille"], good: 1 },
        calc: { label: "Nombre de places", value: v, range: [v - 2, v + 2] },
        reveal: M(N(ha * 10000) + " \\div " + p + (Number.isInteger((ha * 10000) / p) ? " = " : " \\approx ") + N(v)) + " places. Un terrain de football (environ 0,7 ha) garerait donc environ " + T(Math.round(7000 / p)) + " voitures." };
    } });
  // ===================== 07.12 nuit (session principale, lot 43) =====================
  add({ key: "luneeloigne", fam: "fermi", uses: ["decmul"], outil: "la multiplication et les conversions : distance = vitesse par an × nombre d'années ; 100'000 cm = 1 km.",
    make() {
      const [y, lab] = pk([[66e6, "la disparition des dinosaures (66 millions d'années)"], [1e6, "un million d'années"], [300e6, "les premiers reptiles (300 millions d'années)"]]), v = Math.round((3.8 * y) / 100000);
      return { titre: "La Lune s'en va", q: "La Lune s'éloigne de la Terre d'environ " + M("3{,}8\\ \\text{cm}") + " par an (on le mesure au laser, grâce à des miroirs déposés sur la Lune). On suppose que ce rythme est resté le même depuis " + lab + ".",
        bet: { q: "De combien s'est-elle éloignée depuis ?", choices: ["De quelques mètres", "De quelques kilomètres ou plus", "Elle a doublé sa distance"], good: 1 },
        calc: { label: "Éloignement (en km)", value: v, range: [Math.round(v * 0.97), Math.round(v * 1.03)] },
        reveal: M("3{,}8 \\cdot " + N(y) + " = " + N(3.8 * y)) + " cm, soit " + M(N(3.8 * y) + " \\div 100\\text{'}000 \\approx " + N(v)) + " km. C'est peu par rapport aux 384'000 km qui nous séparent de la Lune : elle n'a pas doublé sa distance, loin de là." };
    } });
  add({ key: "airpoids", fam: "paradoxe", uses: ["decdiv"], outil: "la pression : force = pression × aire ; une force de 10 newtons correspond environ au poids d'1 kg.",
    make() {
      const S = pk([1, 0.5, 2]), v = Math.round((101300 * S) / 10);
      return { titre: "Le poids de l'air", q: "La pression de l'air au niveau de la mer vaut environ " + M("101\\text{'}300\\ \\text{Pa}") + ", c'est-à-dire " + M("101\\text{'}300") + " newtons sur chaque mètre carré. Un poids de 10 newtons correspond environ à une masse d'1 kg. Pense à une surface de " + M(N(S) + "\\ \\text{m}^2") + ".",
        bet: { q: "L'air au-dessus de cette surface pèse comme…", choices: ["Une plume", "Un sac de courses", "Plusieurs tonnes"], good: 2 },
        calc: { label: "Masse d'air équivalente (en kg)", value: v, range: [v - 20, v + 20] },
        reveal: M("101\\text{'}300 \\cdot " + N(S) + " \\div 10 \\approx " + N(v)) + " kg : plusieurs tonnes ! Si nous ne sommes pas écrasés, c'est que l'air pousse dans toutes les directions, et que notre corps pousse aussi de l'intérieur." };
    } });
  // ===================== 07.12 nuit (session principale, lot 44) =====================
  add({ key: "braquet", fam: "quotidien", uses: ["prop", "disque"], outil: "les rapports et le périmètre du cercle : tours de roue = dents du plateau ÷ dents du pignon ; distance = tours × π × diamètre.",
    make() {
      const [p, g] = pk([[48, 12], [50, 25], [52, 13], [34, 17], [44, 11]]), d = pk([0.68, 0.7]), t = p / g, v = Math.round(t * Math.PI * d * 100) / 100;
      return { titre: "Un tour de pédale", q: "Sur un vélo, le plateau (à l'avant) a " + p + " dents et le pignon (sur la roue arrière) en a " + g + ". La roue mesure " + M(N(d) + "\\ \\text{m}") + " de diamètre, pneu compris. Tu fais <b>un seul</b> tour de pédale.",
        bet: { q: "De combien avance le vélo ?", choices: ["D'environ un tour de roue", "De plusieurs tours de roue", "D'une fraction de tour de roue"], good: 1 },
        calc: { label: "Distance parcourue (en m, au centième)", value: v, round: 0.01 },
        reveal: "Quand le plateau fait un tour, " + p + " dents passent dans la chaîne : le pignon fait " + M(N(p) + " \\div " + g + " = " + N(t)) + " tours, et la roue avec lui. Un tour de roue : " + M("\\pi \\cdot " + N(d) + " \\approx " + N(Math.PI * d, 2)) + " m. Donc " + M(N(t) + " \\cdot " + N(Math.PI * d, 2) + " \\approx " + N(v)) + " m par tour de pédale. Changer de vitesse, c'est changer ce rapport." };
    } });
  add({ key: "blondel", fam: "quotidien", uses: ["eq1"], outil: "une équation du premier degré : la règle 2h + g = 63 donne g quand on connaît h.",
    make() {
      const h = pk([16, 17, 18, 19]), H = pk([270, 288, 306]), v = 63 - 2 * h, n = Math.round(H / h), hr = Math.round((H / n) * 10) / 10;
      return { titre: "L'escalier confortable", q: "Les architectes utilisent depuis le XVIIe siècle la règle de Blondel : un escalier est confortable si " + M("2h + g \\approx 63\\ \\text{cm}") + ", où " + M("h") + " est la hauteur d'une marche et " + M("g") + " sa profondeur (le « giron »). On veut des marches de " + M(N(h) + "\\ \\text{cm}") + " de haut.",
        bet: { q: "Quelle profondeur faut-il prévoir ?", choices: ["Moins de 20 cm", "Entre 20 et 35 cm", "Plus de 35 cm"], good: 1 },
        calc: { label: "Profondeur de la marche g (en cm)", value: v },
        reveal: M("2 \\cdot " + h + " + g = 63") + ", donc " + M("g = 63 - " + 2 * h + " = " + v) + " cm. La règle vient du pas humain : monter une marche « coûte » deux fois plus qu'avancer. Pour monter " + M(N(H) + "\\ \\text{cm}") + " d'un étage, il faudrait " + M(N(H) + " \\div " + h + " \\approx " + N(H / h, 1)) + ", soit " + n + " marches (de " + M(N(hr) + "\\ \\text{cm}") + " chacune en réalité)." };
    } });
  // ===================== 07.12 nuit (session principale, lot 45) =====================
  add({ key: "briquelait", fam: "quotidien", uses: ["vol"], outil: "le volume du pavé : hauteur = volume ÷ aire de la base ; 1 L = 1'000 cm³.",
    make() {
      const [a, b] = pk([[7, 7], [6, 9], [7, 6], [8, 6]]), L = pk([1, 0.5, 1.5]), v = Math.round(((L * 1000) / (a * b)) * 10) / 10;
      return { titre: "La brique de lait", q: "Une brique de lait de " + M(N(L) + "\\ \\text{L}") + " a une base rectangulaire de " + M(a + "\\ \\text{cm}") + " sur " + M(b + "\\ \\text{cm}") + ". On néglige l'épaisseur du carton et l'air au-dessus du lait.",
        bet: { q: "Quelle doit être sa hauteur ?", choices: ["Moins de 10 cm", "Entre 10 et 40 cm", "Plus de 40 cm"], good: 1 },
        calc: { label: "Hauteur (en cm, au dixième)", value: v, round: 0.1 },
        reveal: M(N(L) + "\\ \\text{L} = " + N(L * 1000) + "\\ \\text{cm}^3") + ". Aire de la base : " + M(a + " \\cdot " + b + " = " + a * b) + " cm². Hauteur : " + M(N(L * 1000) + " \\div " + a * b + " \\approx " + N(v)) + " cm. Les vraies briques sont un peu plus hautes : il faut de la place pour l'air et pour le pli du carton." };
    } });
  add({ key: "lancersfrancs", fam: "arnaque", uses: ["pct"], outil: "les pourcentages : pour comparer deux réussites, on ramène chacune à 100 essais (réussites ÷ essais × 100).",
    make() {
      const [[a, n], [b, m]] = pk([[[7, 10], [15, 20]], [[9, 12], [13, 16]], [[11, 15], [17, 24]], [[8, 10], [19, 25]], [[12, 15], [21, 28]]]), pa = Math.round((1000 * a) / n) / 10, pb = Math.round((1000 * b) / m) / 10, v = Math.round(Math.abs(pa - pb) * 10) / 10;
      return { titre: "Le meilleur tireur", q: "Au basket, Léo a réussi " + a + " lancers francs sur " + n + ". Sam en a réussi " + b + " sur " + m + ". Léo dit : « J'en ai raté " + (n - a) + ", Sam en a raté " + (m - b) + " : je suis " + (n - a < m - b ? "meilleur" : "aussi bon") + " ! »",
        bet: { q: "Qui a le meilleur pourcentage de réussite ?", choices: ["Léo", "Sam", "C'est pareil"], good: pa > pb ? 0 : pa < pb ? 1 : 2 },
        calc: { label: "Écart entre les deux pourcentages (en points, au dixième)", value: v, round: 0.1 },
        reveal: "Léo : " + M("\\frac{" + a + "}{" + n + "} = " + N(pa) + "\\ \\%") + ". Sam : " + M("\\frac{" + b + "}{" + m + "} = " + N(pb) + "\\ \\%") + ". Écart : " + M(N(v)) + " points. Compter les ratés ne suffit pas : il faut tenir compte du nombre d'essais." };
    } });
  // ===================== 07.12 nuit (session principale, lot 46) =====================
  add({ key: "altitude", fam: "quotidien", uses: ["rel"], outil: "les nombres relatifs : la température baisse d'environ 0,65 °C par 100 m de montée ; on soustrait la baisse.",
    make() {
      const T0 = pk([12, 15, 18, 20, 22]), h = pk([2500, 3000, 3500, 4000, 4500]), v = Math.round((T0 - 0.65 * h / 100) * 10) / 10;
      return { titre: "Plus haut, plus froid", q: "En montagne, dans un air sec, la température baisse d'environ " + M("0{,}65\\ \\text{°C}") + " chaque fois qu'on monte de 100 m. Au bord de la mer, il fait " + M(T0 + "\\ \\text{°C}") + ". Un alpiniste est au même moment sur un sommet à " + M(N(h) + "\\ \\text{m}") + " d'altitude.",
        bet: { q: "Quelle température y fait-il ?", choices: ["Il fait encore plus de 10 °C", "Il fait autour de 0 °C, ou en dessous", "Il fait la même chose qu'en bas"], good: 1 },
        calc: { label: "Température au sommet (en °C, au dixième)", value: v, round: 0.1 },
        reveal: "Baisse : " + M(N(h) + " \\div 100 \\cdot 0{,}65 = " + N(0.65 * h / 100)) + " °C. Au sommet : " + M(T0 + " - " + N(0.65 * h / 100) + " = " + N(v)) + " °C. " + (v < 0 ? "En dessous de zéro : c'est pour cela que les hauts sommets restent enneigés même en été." : "Juste au-dessus de zéro : la neige n'est pas loin.") };
    } });
  // ===================== 07.12 nuit (session principale, lot 47) =====================
  add({ key: "boitepliee", fam: "paradoxe", uses: ["vol"], outil: "le volume du pavé : en découpant des carrés de côté x aux coins d'un carré de côté c, la boîte mesure (c − 2x) × (c − 2x) × x.",
    make() {
      const c = pk([24, 30, 36]), x = pk([2, 3, 4, 5, 6, 8].filter((t) => t !== c / 6)), v = (c - 2 * x) ** 2 * x, vb = (c - c / 3) ** 2 * (c / 6);
      return { titre: "La boîte en carton", q: "Dans un carré de carton de " + M(c + "\\ \\text{cm}") + " de côté, on découpe un petit carré de " + M(x + "\\ \\text{cm}") + " à chaque coin, puis on relève les bords pour faire une boîte sans couvercle.",
        bet: { q: "Si on découpait des carrés de " + M(c / 6 + "\\ \\text{cm}") + " à la place, la boîte contiendrait…", choices: ["Plus", "Moins", "Autant"], good: 0 },
        calc: { label: "Volume de la boîte avec des carrés de " + x + " cm (en cm³)", value: v },
        reveal: "Le fond mesure " + M(c + " - 2 \\cdot " + x + " = " + (c - 2 * x)) + " cm de côté, et la boîte " + x + " cm de haut : " + M((c - 2 * x) + " \\cdot " + (c - 2 * x) + " \\cdot " + x + " = " + N(v)) + " cm³. Avec " + c / 6 + " cm : " + M((c - c / 3) + " \\cdot " + (c - c / 3) + " \\cdot " + c / 6 + " = " + N(vb)) + " cm³, le plus grand volume possible. Trop petit, la boîte est plate ; trop grand, le fond rétrécit : le meilleur est entre les deux (on le trouve avec les fonctions, plus tard)." };
    } });
  add({ key: "arbreco2", fam: "fermi", uses: ["decdiv"], outil: "la multiplication et la division avec conversions : 1 kg = 1'000 g ; nombre d'arbres = émissions ÷ absorption d'un arbre.",
    make() {
      const e = pk([100, 120, 150]), d = pk([8000, 10000, 12000, 15000]), a = 25, kg = (e * d) / 1000, v = Math.round(kg / a);
      return { titre: "Combien d'arbres ?", q: "Une voiture émet environ " + M(e + "\\ \\text{g}") + " de CO₂ par kilomètre et roule " + M(N(d) + "\\ \\text{km}") + " par an. Un arbre adulte absorbe en moyenne environ " + M(a + "\\ \\text{kg}") + " de CO₂ par an (c'est une estimation : cela dépend beaucoup de l'arbre).",
        bet: { q: "Combien d'arbres faudrait-il pour absorber le CO₂ de cette voiture ?", choices: ["Un ou deux", "Quelques dizaines", "Des milliers"], good: 1 },
        calc: { label: "Nombre d'arbres (arrondi à l'unité)", value: v, range: [v - 1, v + 1] },
        reveal: "Émissions : " + M(e + " \\cdot " + N(d) + " = " + N(e * d)) + " g, soit " + M(N(kg) + "\\ \\text{kg}") + " par an. Arbres : " + M(N(kg) + " \\div " + a + " \\approx " + v) + ". Toute une petite forêt pour une seule voiture !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 48) =====================
  add({ key: "octave", fam: "paradoxe", uses: ["puiss"], outil: "les puissances : monter d'un demi-ton multiplie la fréquence par le même nombre r, avec r¹² = 2 ; n demi-tons : × rⁿ.",
    make() {
      const [n, nom] = pk([[3, "le do au-dessus"], [5, "le ré au-dessus"], [7, "le mi au-dessus"], [12, "le la de l'octave suivante"], [19, "le mi de l'octave suivante"]]), v = Math.round(440 * 2 ** (n / 12));
      return { titre: "La gamme et les puissances", q: "Le la du diapason vibre à " + M("440\\ \\text{Hz}") + " (440 vibrations par seconde). Sur un piano, chaque touche (blanche ou noire) monte d'un demi-ton, et 12 demi-tons plus haut, la fréquence a exactement doublé. Chaque demi-ton multiplie donc la fréquence par le même nombre " + M("r") + ", avec " + M("r^{12} = 2") + ", soit " + M("r \\approx 1{,}0595") + ". On monte de " + n + " demi-tons, jusqu'à " + nom + ".",
        bet: { q: "La fréquence augmente-t-elle de " + n + " fois le même nombre de hertz ?", choices: ["Oui, on ajoute toujours autant", "Non, les écarts grandissent en montant", "Non, les écarts diminuent en montant"], good: 1 },
        calc: { label: "Fréquence atteinte (en Hz, arrondie à l'unité)", value: v, range: [v - 1, v + 1] },
        reveal: M("440 \\cdot r^{" + n + "} = 440 \\cdot 2^{" + n + "/12} \\approx " + N(v)) + " Hz. On ne monte pas en ajoutant, on monte en multipliant : le premier demi-ton ajoute environ 26 Hz, mais un demi-ton une octave plus haut en ajoute environ 52. C'est pour cela que les cordes graves d'un piano sont bien plus longues que les aiguës." };
    } });
  add({ key: "doigtsbinaire", fam: "enigme", uses: ["puiss"], outil: "les puissances de 2 : avec n doigts levés ou baissés, il y a 2ⁿ positions, donc on compte de 0 à 2ⁿ − 1.",
    make() {
      const n = pk([5, 8, 10]), v = 2 ** n - 1;
      return { titre: "Compter sur ses doigts", q: "D'habitude, on compte jusqu'à " + n + " sur " + (n === 5 ? "une main" : n + " doigts") + ". Mais on peut faire mieux : chaque doigt est <b>levé ou baissé</b>, et chaque position différente des doigts représente un nombre différent (tous baissés = 0). C'est ainsi que comptent les ordinateurs, en binaire.",
        bet: { q: "Jusqu'à combien peut-on compter ainsi avec " + n + " doigts ?", choices: ["Jusqu'à " + 2 * n, "Jusqu'à quelques dizaines", "Bien plus loin"], good: n === 5 ? 1 : 2 },
        calc: { label: "Plus grand nombre qu'on peut montrer", value: v },
        reveal: "Chaque doigt a 2 positions : " + M("2^{" + n + "} = " + N(2 ** n)) + " positions en tout. Comme on commence à 0, on compte jusqu'à " + M(N(2 ** n) + " - 1 = " + N(v)) + ". Le pouce vaut 1, l'index 2, le majeur 4, l'annulaire 8… : chaque doigt vaut le double du précédent." };
    } });
  add({ key: "cesar", fam: "enigme", uses: ["sci"], outil: "la notation scientifique et le dénombrement : on multiplie les choix possibles (26 × 25 × 24 × … × 1).",
    make() {
      const t = pk([1, 1000, 1e6]), lab = t === 1 ? "une clé par seconde" : t === 1000 ? "mille clés par seconde" : "un million de clés par seconde", ans = 4.03e26 / t / 31557600, e = Math.floor(Math.log10(ans));
      return { titre: "Le code secret de César", q: "Jules César chiffrait ses messages en décalant chaque lettre de 3 rangs (A devient D, B devient E…). Il n'y a que 25 décalages possibles : on les essaie tous en quelques minutes. Un code plus malin remplace chaque lettre par une autre lettre quelconque (toutes différentes) : il y a alors " + M("26 \\times 25 \\times 24 \\times \\dots \\times 1 \\approx 4 \\cdot 10^{26}") + " clés possibles. Un ordinateur essaie " + lab + ".",
        bet: { q: "Combien de temps lui faut-il pour essayer toutes les clés ?", choices: ["Quelques heures", "Quelques années", "Bien plus que l'âge de l'Univers"], good: 2 },
        calc: { label: "Durée en années : écris-la sous la forme a · 10ⁿ. Que vaut n ?", value: e },
        reveal: "Une année compte environ " + M("3{,}16 \\cdot 10^{7}") + " secondes. " + M("4 \\cdot 10^{26} \\div " + (t === 1 ? "1" : t === 1000 ? "10^{3}" : "10^{6}") + " \\div (3{,}16 \\cdot 10^{7}) \\approx " + N(ans / 10 ** e, 1) + " \\cdot 10^{" + e + "}") + " ans, alors que l'Univers a environ " + M("1{,}4 \\cdot 10^{10}") + " ans. Pourtant ce code se casse facilement : en français, la lettre la plus fréquente est le E. On compte les lettres du message chiffré, et on devine. Le nombre de clés ne suffit pas à faire un bon code !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 49) =====================
  add({ key: "richter", fam: "paradoxe", uses: ["puiss"], outil: "les puissances de 10 : sur l'échelle de magnitude, un degré de plus multiplie l'amplitude des secousses par 10.",
    make() {
      const a = pk([4, 5, 6]), k = pk([2, 3]), v = 10 ** k;
      return { titre: "Un séisme de magnitude " + (a + k), q: "La magnitude d'un séisme se mesure sur une échelle où chaque degré de plus multiplie par 10 l'amplitude des secousses enregistrées par les sismographes. Un séisme de magnitude " + a + " est ressenti ; un autre atteint la magnitude " + (a + k) + ".",
        bet: { q: "Ses secousses sont-elles environ " + String(Math.round((a + k) / a * 10) / 10).replace(".", ",") + " fois plus amples, comme le rapport des magnitudes ?", choices: ["Oui", "Non, c'est beaucoup plus", "Non, c'est moins"], good: 1 },
        calc: { label: "Par combien l'amplitude est-elle multipliée ?", value: v },
        reveal: k + " degrés de plus : " + M("10^{" + k + "} = " + N(v)) + ". L'amplitude est multipliée par " + T(v) + ", et l'énergie libérée encore bien plus (environ 32 fois par degré). Une échelle « à puissances de 10 » permet de ranger sur quelques chiffres des séismes minuscules et gigantesques." };
    } });
  add({ key: "decibels", fam: "paradoxe", uses: ["puiss"], outil: "les puissances de 10 : 10 décibels de plus, c'est un son 10 fois plus intense ; 20 dB de plus, 10² = 100 fois.",
    make() {
      const [a, la, b, lb] = pk([[60, "une conversation", 80, "une rue très passante"], [60, "une conversation", 90, "une tondeuse à gazon"], [70, "un aspirateur", 100, "un concert dans la salle"], [40, "une bibliothèque", 80, "une rue très passante"], [80, "une rue très passante", 110, "le pied d'une enceinte de concert"]]), v = 10 ** ((b - a) / 10);
      return { titre: "Les décibels trompent", q: "Le volume sonore se mesure en décibels (dB) : chaque fois qu'on ajoute 10 dB, l'intensité du son est multipliée par 10. " + la[0].toUpperCase() + la.slice(1) + " fait environ " + a + " dB, " + lb + " environ " + b + " dB.",
        bet: { q: "Le son le plus fort est-il à peu près " + String(Math.round(b / a * 10) / 10).replace(".", ",") + " fois plus intense que l'autre ?", choices: ["Oui, comme le rapport des nombres", "Non, bien plus", "Non, moins"], good: 1 },
        calc: { label: "Par combien l'intensité est-elle multipliée ?", value: v },
        reveal: "Écart : " + (b - a) + " dB, soit " + (b - a) / 10 + " fois 10 dB : " + M("10^{" + (b - a) / 10 + "} = " + N(v)) + ". L'intensité est multipliée par " + T(v) + " ! C'est pourquoi on protège ses oreilles au-delà de 85 dB : quelques décibels de plus abîment beaucoup plus." };
    } });
  // ===================== 07.12 nuit (session principale, lot 50) =====================
  add({ key: "baleine", fam: "fermi", uses: ["decdiv"], outil: "la division et les conversions : 1 tonne = 1'000 kg ; nombre d'élèves = masse de la baleine ÷ masse d'un élève.",
    make() {
      const t = pk([120, 150, 170]), m = pk([45, 50, 60]), v = Math.round((t * 1000) / m);
      return { titre: "Plus lourd qu'une école", q: "La baleine bleue est le plus gros animal ayant jamais vécu : elle peut mesurer 30 m de long et peser environ " + M(t + "\\ \\text{t}") + " (tonnes). Un élève pèse environ " + M(m + "\\ \\text{kg}") + ".",
        bet: { q: "Combien d'élèves faudrait-il pour faire le même poids ?", choices: ["Une classe (environ 25)", "Quelques centaines", "Plusieurs milliers"], good: 2 },
        calc: { label: "Nombre d'élèves (arrondi à l'unité)", value: v, range: [v - 1, v + 1] },
        reveal: M(t + "\\ \\text{t} = " + N(t * 1000) + "\\ \\text{kg}") + ", et " + M(N(t * 1000) + " \\div " + m + " \\approx " + N(v)) + " élèves : plusieurs écoles entières ! Son cœur seul pèse environ 180 kg, autant que trois ou quatre élèves." };
    } });
  add({ key: "proxima", fam: "fermi", uses: ["sci"], outil: "la notation scientifique : une année-lumière vaut environ 9,46 × 10¹² km ; on multiplie les mantisses et on ajoute les exposants.",
    make() {
      const [d, nom] = pk([[4.24, "Proxima du Centaure, l'étoile la plus proche du Soleil, est"], [8.6, "Sirius, l'étoile la plus brillante de notre ciel, est"], [25, "Véga est"], [11.4, "Procyon est"]]), km = d * 9.46e12, e = Math.floor(Math.log10(km)), ans = km / 900, ea = Math.floor(Math.log10(ans / 8766));
      return { titre: "Un voyage vers les étoiles", q: "La lumière parcourt environ " + M("9{,}46 \\cdot 10^{12}\\ \\text{km}") + " en un an : c'est une année-lumière. " + nom + " à environ " + M(N(d) + "\\ \\text{années-lumière}") + ".",
        bet: { q: "En avion de ligne (environ 900 km/h), combien de temps durerait le voyage ?", choices: ["Quelques années", "Quelques siècles", "Des millions d'années"], good: 2 },
        calc: { label: "Distance en km : écris-la sous la forme a · 10ⁿ. Que vaut n ?", value: e },
        reveal: M(N(d) + " \\cdot 9{,}46 \\cdot 10^{12} \\approx " + N(km / 10 ** e, 1) + " \\cdot 10^{" + e + "}") + " km. En avion à 900 km/h, il faudrait environ " + M(N(km / 900 / 8766 / 10 ** ea, 1) + " \\cdot 10^{" + ea + "}") + " années (une année ≈ 8'766 heures). Même la plus proche des étoiles est incroyablement loin." };
    } });
  // ===================== 07.12 nuit (session principale, lot 51) =====================
  add({ key: "echiquier", fam: "paradoxe", uses: ["puiss", "sci"], outil: "les puissances de 2 : la case n reçoit 2ⁿ⁻¹ grains ; le total des n premières cases vaut 2ⁿ − 1.",
    make() {
      const n = pk([20, 30, 40, 64]), tot = 2 ** n - 1, e = Math.floor(Math.log10(tot));
      return { titre: "Les grains de l'échiquier", q: "Selon une légende, l'inventeur des échecs demanda au roi : « 1 grain de riz sur la 1re case, 2 sur la 2e, 4 sur la 3e, et ainsi de suite en doublant à chaque case. » Le roi accepta en riant. On compte les grains des " + n + (n === 64 ? " cases de l'échiquier." : " premières cases."),
        bet: { q: "Combien de grains en tout ?", choices: ["Quelques milliers", "Quelques millions", "Bien plus que ça"], good: n === 20 ? 1 : 2 },
        calc: { label: "Nombre total de grains : écris-le sous la forme a · 10ⁿ. Que vaut n ?", value: e },
        reveal: "Total : " + M("1 + 2 + 4 + \\dots + 2^{" + (n - 1) + "} = 2^{" + n + "} - 1 \\approx " + N(tot / 10 ** e, 1) + " \\cdot 10^{" + e + "}") + " grains. " + (n === 64 ? "Avec environ 50 grains par gramme, cela fait des centaines de milliards de tonnes : plusieurs siècles de toute la production mondiale de riz !" : "Et ce n'est que le début : chaque case de plus double presque le total.") };
    } });
  add({ key: "carats", fam: "quotidien", uses: ["fracmul"], outil: "les fractions : un or à k carats contient k/24 d'or pur ; masse d'or = k/24 × masse du bijou.",
    make() {
      const k = pk([9, 14, 18, 22]), m = pk([4, 6, 8, 12]), v = Math.round((k / 24) * m * 100) / 100;
      return { titre: "L'or à " + k + " carats", q: "L'or pur est trop mou pour faire des bijoux : on le mélange à d'autres métaux. Les bijoutiers mesurent la pureté en carats : l'or pur fait 24 carats, et un or à " + k + " carats contient " + M("\\frac{" + k + "}{24}") + " d'or pur. Une bague en or " + k + " carats pèse " + M(m + "\\ \\text{g}") + ".",
        bet: { q: "Quelle masse d'or pur contient-elle ?", choices: ["Exactement " + m + " g", "Moins de " + m + " g", "Plus de " + m + " g"], good: 1 },
        calc: { label: "Masse d'or pur (en g, au centième)", value: v, round: 0.01 },
        reveal: M("\\frac{" + k + "}{24} \\cdot " + m + " = " + N(v)) + " g, soit " + pc(Math.round((k / 24) * 1000) / 10) + " de la bague. Attention, le carat des bijoutiers n'a rien à voir avec le carat des diamants, qui est une masse (0,2 g)." };
    } });
  // ===================== 07.12 nuit (session principale, lot 52) =====================
  add({ key: "papierpeint", fam: "quotidien", uses: ["decdiv"], outil: "la division avec arrondi au-dessus : bandes = périmètre ÷ largeur d'un lé ; rouleaux = bandes ÷ bandes par rouleau, toujours arrondis au nombre entier supérieur.",
    make() {
      const [L, l] = pk([[4, 3], [5, 3], [5, 4], [3, 3]]), h = pk([2.4, 2.5, 2.6]), P = 2 * (L + l), b = Math.ceil(P / 0.53), pr = Math.floor(10 / h), v = Math.ceil(b / pr);
      return { titre: "Combien de rouleaux ?", q: "On tapisse les quatre murs d'une chambre de " + M(L + "\\ \\text{m}") + " sur " + M(l + "\\ \\text{m}") + ", haute de " + M(N(h) + "\\ \\text{m}") + " (on ne retire rien pour la porte et la fenêtre). Un rouleau de papier peint mesure " + M("10\\ \\text{m}") + " de long et " + M("53\\ \\text{cm}") + " de large ; on le découpe en bandes verticales de la hauteur du mur.",
        bet: { q: "Suffit-il de diviser la surface des murs par la surface d'un rouleau ?", choices: ["Oui, c'est exact", "Non, il en faut un peu plus", "Non, il en faut un peu moins"], good: 1 },
        calc: { label: "Nombre de rouleaux à acheter", value: v },
        reveal: "Tour de la pièce : " + M("2 \\cdot (" + L + " + " + l + ") = " + P) + " m, soit " + M(P + " \\div 0{,}53 \\approx " + N(P / 0.53, 1)) + ", donc " + b + " bandes. Un rouleau donne " + M("10 \\div " + N(h) + " \\approx " + N(10 / h, 1)) + ", donc " + pr + " bandes entières (la chute ne sert à rien). Rouleaux : " + M(b + " \\div " + pr + " \\approx " + N(b / pr, 1)) + ", donc " + v + ". Par les surfaces (un rouleau couvre " + M("10 \\cdot 0{,}53 = 5{,}3\\ \\text{m}^2") + "), on trouverait seulement " + M(N(P * h) + " \\div " + N(5.3) + " \\approx " + N(P * h / 5.3, 1)) + " : les chutes coûtent cher !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 53) =====================
  add({ key: "stationspatiale", fam: "fermi", uses: ["disque"], outil: "le périmètre du cercle : 2πr ; vitesse = distance ÷ durée, avec la durée en heures.",
    make() {
      const h = pk([400, 410, 420]), P = pk([92, 93]), r = 6371 + h, L = 2 * Math.PI * r, v = Math.round(L / (P / 60) / 100) * 100;
      return { titre: "Le tour du monde en " + P + " minutes", q: "La Station spatiale internationale tourne autour de la Terre à environ " + M(h + "\\ \\text{km}") + " d'altitude. Elle fait un tour complet en " + P + " minutes. Le rayon de la Terre vaut environ " + M("6\\text{'}371\\ \\text{km}") + ".",
        bet: { q: "À quelle vitesse va-t-elle ?", choices: ["Comme un avion (environ 900 km/h)", "Comme une balle de fusil (environ 3'000 km/h)", "Bien plus vite que ça"], good: 2 },
        calc: { label: "Vitesse (en km/h, arrondie à la centaine)", value: v, range: [v - 200, v + 200] },
        reveal: "Rayon de l'orbite : " + M("6\\text{'}371 + " + h + " = " + N(r)) + " km. Un tour : " + M("2\\pi \\cdot " + N(r) + " \\approx " + N(Math.round(L))) + " km, en " + M("\\frac{" + P + "}{60}") + " h. Vitesse : environ " + T(v) + " km/h ! Les astronautes voient environ 16 levers de soleil par jour." };
    } });
  // ===================== 07.12 nuit (session principale, lot 54) =====================
  add({ key: "poussiereespace", fam: "fermi", uses: ["sci"], outil: "la notation scientifique : pour comparer deux masses, on divise les mantisses et on soustrait les exposants.",
    make() {
      const t = pk([40, 50, 100]), ans = t * 365, y = pk([1e6, 1e9]), tot = ans * y, ratio = tot / 6e21, e = Math.floor(Math.log10(ratio));
      return { titre: "La Terre grossit", q: "Chaque jour, la Terre reçoit environ " + M(t + "\\ \\text{tonnes}") + " de poussières venues de l'espace (débris de comètes et d'astéroïdes, minuscules pour la plupart). La masse de la Terre vaut environ " + M("6 \\cdot 10^{21}\\ \\text{tonnes}") + ". On imagine que cela dure " + (y === 1e6 ? "un million" : "un milliard") + " d'années.",
        bet: { q: "La Terre aurait-elle grossi de façon visible ?", choices: ["Oui, de plusieurs pour cent", "Non, c'est une part infime de sa masse", "Elle aurait doublé"], good: 1 },
        calc: { label: "Part de la masse de la Terre : écris-la sous la forme a · 10ⁿ. Que vaut n ?", value: e },
        reveal: "Par an : " + M(t + " \\cdot 365 = " + N(ans)) + " tonnes. En " + (y === 1e6 ? M("10^{6}") : M("10^{9}")) + " ans : environ " + M(N(tot / 10 ** Math.floor(Math.log10(tot)), 2) + " \\cdot 10^{" + Math.floor(Math.log10(tot)) + "}") + " tonnes. Part de la masse de la Terre : " + M("\\approx " + N(ratio / 10 ** e, 1) + " \\cdot 10^{" + e + "}") + ". Même en un milliard d'années, c'est presque rien !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 55) =====================
  add({ key: "mersenne", fam: "fermi", uses: ["puiss"], outil: "les puissances de 10 et la division : 2ⁿ a environ n × 0,30103 chiffres ; pages = chiffres ÷ chiffres par page.",
    make() {
      const [n, an] = pk([[136279841, 2024], [82589933, 2018], [77232917, 2017]]), ch = Math.floor(n * Math.log10(2)) + 1, p = pk([3000, 4000, 5000]), v = Math.ceil(ch / p);
      return { titre: "Un nombre premier géant", q: "En " + an + ", on a découvert le nombre premier " + M("2^{" + N(n) + "} - 1") + " (un « nombre de Mersenne »). Il s'écrit avec " + M(N(ch)) + " chiffres. On veut l'imprimer en entier, avec " + M(N(p)) + " chiffres par page.",
        bet: { q: "Combien de pages faut-il ?", choices: ["Quelques pages", "Quelques centaines de pages", "Des milliers de pages"], good: 2 },
        calc: { label: "Nombre de pages (arrondi au-dessus)", value: v },
        reveal: M(N(ch) + " \\div " + N(p) + " \\approx " + N(ch / p, 1)) + ", donc " + T(v) + " pages : une pile de plusieurs livres épais pour un seul nombre ! Les chiffres d'une puissance de 2 se comptent sans la calculer : " + M("2^{n}") + " a environ " + M("n \\cdot 0{,}30103") + " chiffres, car " + M("2 \\approx 10^{0{,}30103}") + "." };
    } });
  // ===================== 07.12 nuit (session principale, lot 56) =====================
  add({ key: "valise", fam: "paradoxe", uses: ["pyth"], outil: "le théorème de Pythagore, deux fois : diagonale du fond, puis diagonale de la boîte (√(L² + l² + h²)).",
    make() {
      const [L, l, h] = pk([[55, 40, 20], [70, 45, 25], [60, 40, 25], [75, 50, 30]]), d = Math.round(Math.sqrt(L * L + l * l + h * h) * 10) / 10, u = Math.floor((Math.sqrt(L * L + l * l + h * h) - 1) / 5) * 5;
      return { titre: "Le parapluie dans la valise", q: "Une valise mesure (à l'intérieur) " + M(L + "\\ \\text{cm}") + " de long, " + M(l + "\\ \\text{cm}") + " de large et " + M(h + "\\ \\text{cm}") + " d'épaisseur. Tu veux y glisser un parapluie pliable de " + M(u + "\\ \\text{cm}") + " de long.",
        bet: { q: "Le parapluie, plus long que la valise, peut-il y entrer ?", choices: ["Non, il est plus long que la valise", "Oui, en le mettant en biais d'un coin à l'autre"], good: 1 },
        calc: { label: "Plus grande longueur possible dans la valise (en cm, au dixième)", value: d, round: 0.1 },
        reveal: "Diagonale du fond : " + M("\\sqrt{" + L + "^2 + " + l + "^2} \\approx " + N(Math.sqrt(L * L + l * l), 1)) + " cm. Puis, de ce coin jusqu'au coin opposé du couvercle : " + M("\\sqrt{" + L + "^2 + " + l + "^2 + " + h + "^2} \\approx " + N(d)) + " cm. Un objet de " + u + " cm, plus long que la valise, y entre en biais !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 57) =====================
  add({ key: "echelle75", fam: "quotidien", uses: ["trigo"], outil: "la trigonométrie dans le triangle rectangle : hauteur atteinte = longueur × sin(angle) ; écart au pied = longueur × cos(angle).",
    make() {
      const L = pk([3, 4, 5, 6]), a = 75, v = Math.round(L * Math.sin((a * Math.PI) / 180) * 100) / 100, e = Math.round(L * Math.cos((a * Math.PI) / 180) * 100) / 100;
      return { titre: "La règle des 75°", q: "Pour qu'une échelle ne glisse pas et ne bascule pas en arrière, on conseille de l'incliner d'environ " + M("75°") + " par rapport au sol. Tu as une échelle de " + M(L + "\\ \\text{m}") + ", posée contre un mur vertical.",
        bet: { q: "À quelle hauteur atteint-elle le mur ?", choices: ["Exactement " + L + " m", "Un peu moins de " + L + " m", "Environ la moitié"], good: 1 },
        calc: { label: "Hauteur atteinte (en m, au centième)", value: v, round: 0.01 },
        reveal: M(L + " \\cdot \\sin(75°) \\approx " + N(v)) + " m. Et le pied de l'échelle est à " + M(L + " \\cdot \\cos(75°) \\approx " + N(e)) + " m du mur : environ le quart de sa longueur, ce que les artisans retiennent comme « un pas pour quatre »." };
    } });
  // ===================== 07.12 nuit (session principale, lot 58) =====================
  add({ key: "etoile5", fam: "enigme", uses: ["angles"], outil: "les angles : la somme des angles d'un triangle vaut 180° ; un angle extérieur d'un triangle vaut la somme des deux angles intérieurs non adjacents.",
    make() {
      const reg = pk([true, false]), v = reg ? 36 : 180;
      return { titre: "Les pointes de l'étoile", q: "On dessine une étoile à 5 branches d'un seul trait, en reliant chaque sommet d'un pentagone au deuxième sommet suivant, comme sur de nombreux drapeaux." + (reg ? " Le pentagone est régulier : les 5 pointes sont égales." : " On additionne les angles des 5 pointes."),
        bet: { q: "La somme des angles des 5 pointes vaut…", choices: ["moins de 360°", "exactement 360°", "plus de 360°"], good: 0 },
        calc: { label: reg ? "Angle d'une pointe (en degrés)" : "Somme des angles des 5 pointes (en degrés)", value: v },
        reveal: "En regroupant les angles des pointes grâce aux angles extérieurs des petits triangles, on retrouve les trois angles d'un seul triangle : la somme vaut " + M("180°") + ", pour <b>toute</b> étoile tracée ainsi, même déformée. " + (reg ? "Les 5 pointes étant égales, chacune mesure " + M("180° \\div 5 = 36°") + "." : "Dans l'étoile régulière, chaque pointe mesure donc " + M("36°") + ".") };
    } });
  // ===================== 07.12 nuit (session principale, lot 59) =====================
  add({ key: "rubik", fam: "fermi", uses: ["sci"], outil: "la notation scientifique : durée = nombre de positions ÷ positions par seconde ; une année ≈ 3,16 · 10⁷ s.",
    make() {
      const [r, lab] = pk([[1, "une position par seconde"], [1000, "mille positions par seconde"], [1e6, "un million de positions par seconde"]]), y = 4.3e19 / r / 3.156e7, e = Math.floor(Math.log10(y));
      return { titre: "Toutes les positions du cube", q: "Un cube de Rubik classique (3 × 3 × 3) peut prendre environ " + M("4{,}3 \\cdot 10^{19}") + " positions différentes. Tu essaies de les passer toutes en revue, à raison de " + lab + ", sans t'arrêter.",
        bet: { q: "Combien de temps te faudrait-il ?", choices: ["Quelques jours", "Toute une vie", "Des millions d'années ou plus"], good: 2 },
        calc: { label: "Durée en années : écris-la sous la forme a · 10ⁿ. Que vaut n ?", value: e },
        reveal: M("4{,}3 \\cdot 10^{19} \\div " + (r === 1 ? "1" : r === 1000 ? "10^{3}" : "10^{6}") + " \\div (3{,}16 \\cdot 10^{7}) \\approx " + N(y / 10 ** e, 1) + " \\cdot 10^{" + e + "}") + " ans" + (e >= 10 ? ", plus que l'âge de l'Univers (" + M("1{,}4 \\cdot 10^{10}") + " ans)." : e >= 9 ? ", environ le dixième de l'âge de l'Univers." : ", plus de quatre fois l'âge de notre espèce (environ 300'000 ans).") + " Pourtant, on a démontré qu'on peut toujours résoudre le cube en 20 mouvements au plus !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 60) =====================
  add({ key: "deuxrobinets", fam: "paradoxe", uses: ["fracadd"], outil: "l'addition de fractions : en une minute, le premier remplit 1/a de la baignoire, le second 1/b ; ensemble 1/a + 1/b.",
    make() {
      const [a, b] = pk([[6, 12], [10, 15], [12, 24], [20, 30], [8, 24]]), v = (a * b) / (a + b);
      return { titre: "Deux robinets ensemble", q: "Le robinet d'eau chaude remplit une baignoire en " + a + " minutes. Le robinet d'eau froide la remplit en " + b + " minutes. On ouvre les deux en même temps.",
        bet: { q: "Combien de temps faut-il ?", choices: ["La moyenne : " + String((a + b) / 2).replace(".", ",") + " minutes", "Moins de " + a + " minutes", "La somme : " + (a + b) + " minutes"], good: 1 },
        calc: { label: "Durée avec les deux robinets (en minutes)", value: v },
        reveal: "En une minute, l'eau chaude remplit " + M("\\frac{1}{" + a + "}") + " de la baignoire et l'eau froide " + M("\\frac{1}{" + b + "}") + ". Ensemble : " + M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "} = \\frac{" + (a + b) + "}{" + a * b + "} = \\frac{1}{" + v + "}") + " par minute, donc la baignoire est pleine en " + M(N(v)) + " minutes. À deux, on va forcément plus vite que le plus rapide des deux seul !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 61) =====================
  add({ key: "guepard", fam: "quotidien", uses: ["vitesse"], outil: "la vitesse : convertir des km/h en m/s (÷ 3,6), puis distance = vitesse × durée.",
    make() {
      const V = pk([100, 105, 110]), t = 9.58, ms = V / 3.6, v = Math.round(ms * t);
      return { titre: "Bolt contre le guépard", q: "En 2009, Usain Bolt a couru le 100 m en " + M("9{,}58\\ \\text{s}") + ". Un guépard lancé court à environ " + M(V + "\\ \\text{km/h}") + ". Imagine qu'il parte en même temps que Bolt, à pleine vitesse, et qu'il court pendant les " + M("9{,}58\\ \\text{s}") + " de la course.",
        bet: { q: "Quelle distance le guépard parcourt-il pendant ce temps ?", choices: ["Un peu plus de 100 m", "Environ 200 m", "Près de 300 m"], good: v > 250 ? 2 : v > 150 ? 1 : 0 },
        calc: { label: "Distance du guépard (en m, arrondie à l'unité)", value: v, range: [v - 2, v + 2] },
        reveal: M(V + "\\ \\text{km/h} = " + V + " \\div 3{,}6 \\approx " + N(ms, 1) + "\\ \\text{m/s}") + ". En " + M("9{,}58\\ \\text{s}") + " : " + M(N(ms, 1) + " \\cdot 9{,}58 \\approx " + N(v)) + " m, presque trois fois la distance de Bolt. Mais le guépard ne tient cette vitesse que quelques secondes ; sur un marathon, l'humain gagnerait !" };
    } });
  // ===================== 07.12 nuit (session principale, lot 62) =====================
  add({ key: "sequoia", fam: "fermi", uses: ["volcone"], outil: "le volume du cône : V = π × r² × h ÷ 3 ; un tronc qui s'affine ressemble plus à un cône qu'à un cylindre.",
    make() {
      const forme = pk(["cone", "cyl"]), r = 3.85, h = 84, vc = Math.round((Math.PI * r * r * h) / 3), vy = Math.round(Math.PI * r * r * h), v = forme === "cone" ? vc : vy;
      return { titre: "Le plus gros arbre du monde", q: "Le séquoia géant « General Sherman », en Californie, mesure environ " + M("84\\ \\text{m}") + " de haut, et son tronc a environ " + M("7{,}7\\ \\text{m}") + " de diamètre à la base. On estime le volume de son tronc en l'imaginant comme " + (forme === "cone" ? "un cône." : "un cylindre (ce qui le surestime, car le tronc s'affine vers le haut)."),
        bet: { q: "Avec ce calcul, le tronc dépasse-t-il le volume d'une piscine olympique (environ 2'500 m³) ?", choices: ["Oui", "Non"], good: v > 2500 ? 0 : 1 },
        calc: { label: "Volume estimé (en m³, arrondi à l'unité)", value: v, range: [v - 5, v + 5] },
        reveal: "Rayon : " + M("7{,}7 \\div 2 = 3{,}85") + " m. " + (forme === "cone" ? "Cône : " + M("\\frac{\\pi \\cdot 3{,}85^2 \\cdot 84}{3} \\approx " + N(vc)) : "Cylindre : " + M("\\pi \\cdot 3{,}85^2 \\cdot 84 \\approx " + N(vy))) + " m³. Les botanistes mesurent environ 1'490 m³ : le vrai tronc est entre le cône et le cylindre. C'est l'arbre le plus volumineux connu." };
    } });
  // ===================== 07.12 nuit (session principale, lot 63) =====================
  add({ key: "airaltitude", fam: "paradoxe", uses: ["puiss"], outil: "les puissances : si une quantité est divisée par 2 tous les 5'500 m, à l'altitude h elle est multipliée par (1/2) puissance (h ÷ 5'500).",
    make() {
      const [h, lab] = pk([[8849, "au sommet de l'Everest (8'849 m)"], [11000, "à l'altitude d'un avion de ligne (11'000 m)"], [4808, "au sommet du mont Blanc (4'808 m)"]]), f = 0.5 ** (h / 5500), v = Math.round(f * 100);
      return { titre: "L'air se raréfie", q: "Plus on monte, moins il y a d'air : la pression de l'air (et la quantité d'oxygène qu'on respire à chaque inspiration) est divisée par 2 environ tous les " + M("5\\text{'}500\\ \\text{m}") + ". On compare avec le bord de la mer, " + lab + ".",
        bet: { q: "Que reste-t-il de l'air du bord de mer ?", choices: ["Presque tout (plus de 80 %)", "Entre un quart et deux tiers", "Presque rien (moins de 5 %)"], good: 1 },
        calc: { label: "Part de l'air du bord de mer (en %, arrondie à l'unité)", value: v, range: [v - 1, v + 1] },
        reveal: M(N(h) + " \\div 5\\text{'}500 \\approx " + N(h / 5500, 2)) + " fois la moitié : " + M("\\left(\\frac{1}{2}\\right)^{" + N(h / 5500, 2) + "} \\approx " + N(f, 2)) + ", soit environ " + pc(v) + ". " + (h > 8000 ? "C'est pourquoi les alpinistes de l'Everest emportent souvent de l'oxygène, et pourquoi la cabine d'un avion est pressurisée." : "C'est pourquoi on s'essouffle vite en haute montagne.") };
    } });
  // ===================== 07.12 nuit (session principale, lot 64) =====================
  add({ key: "fusee", fam: "paradoxe", uses: ["pct"], outil: "les pourcentages : part = partie ÷ total × 100.",
    make() {
      const [nom, tot, util, ou] = pk([["Saturn V (missions Apollo)", 2970, 45, "vers la Lune"], ["Saturn V (missions Apollo)", 2970, 140, "en orbite autour de la Terre"], ["Ariane 5", 780, 20, "en orbite basse"]]), v = Math.round((util / tot) * 1000) / 10;
      return { titre: "Une fusée, c'est surtout du carburant", q: "Au décollage, la fusée " + nom + " pèse environ " + M(N(tot) + "\\ \\text{t}") + ". Elle peut envoyer environ " + M(util + "\\ \\text{t}") + " " + ou + ". Tout le reste (carburant, réservoirs, moteurs) est consommé ou largué en route.",
        bet: { q: "Quelle part de la masse de départ arrive " + ou + " ?", choices: ["Environ la moitié", "Environ un quart", "Quelques pour cent au plus"], good: 2 },
        calc: { label: "Part de la masse de départ (en %, au dixième)", value: v, round: 0.1 },
        reveal: M("\\frac{" + util + "}{" + N(tot) + "} \\approx " + N(util / tot, 3)) + ", soit environ " + pc(v) + ". Pour emporter un peu de masse, il faut emporter du carburant… pour porter ce carburant, et ainsi de suite : c'est la tyrannie de la fusée." };
    } });
  // ===================== 07.12 nuit (session principale, lot 65) =====================
  add({ key: "cyclique", fam: "enigme", uses: ["decmul"], outil: "la multiplication posée et l'écriture décimale de 1/7 = 0,142857142857… (la période se répète).",
    make() {
      const k = pk([2, 3, 4, 5, 6]), v = 142857 * k;
      return { titre: "Le nombre qui tourne", q: "Prends le nombre " + M("142\\text{'}857") + " et multiplie-le par " + k + ". Observe bien les chiffres du résultat.",
        bet: { q: "Que remarques-tu ?", choices: ["Ce sont les mêmes chiffres, dans le même ordre circulaire", "Les chiffres n'ont rien à voir", "Le résultat a deux chiffres de plus"], good: 0 },
        calc: { label: "142'857 × " + k + " = ?", value: v },
        reveal: M("142\\text{'}857 \\cdot " + k + " = " + N(v)) + " : les chiffres 1, 4, 2, 8, 5, 7 reviennent dans le même ordre, en partant d'ailleurs, comme sur un cercle. Cela marche de 2 à 6. Et " + M("142\\text{'}857 \\cdot 7 = 999\\text{'}999") + " ! Le secret : " + M("\\frac{1}{7} = 0{,}142857\\,142857\\dots") + ", et les fractions " + M("\\frac{2}{7}, \\frac{3}{7}, \\dots") + " ont la même période qui tourne." };
    } });
  add({ key: "kaprekar", fam: "enigme", uses: [], outil: "le calcul posé et la régularité : on recommence la même opération jusqu'à tomber sur un nombre qui ne bouge plus.",
    make() {
      const start = pk([3524, 2111, 8028, 1234, 5732, 9831]); let x = start, n = 0; const steps = [];
      while (x !== 6174 && n < 10) { const d = String(x).padStart(4, "0").split("").sort(); const a = +d.slice().reverse().join(""), b = +d.join(""); steps.push(a + " − " + b + " = " + (a - b)); x = a - b; n++; }
      return { titre: "Le trou noir 6174", q: "Prends le nombre " + M(String(start)) + ". Range ses chiffres du plus grand au plus petit, puis du plus petit au plus grand, et soustrais le second du premier. Recommence avec le résultat (en gardant 4 chiffres, avec des zéros devant s'il le faut).",
        bet: { q: "Que se passe-t-il quand on recommence encore et encore ?", choices: ["Les nombres changent sans fin", "On tombe toujours sur le même nombre, qui ne bouge plus", "On finit par trouver 0"], good: 1 },
        calc: { label: "Combien d'étapes faut-il pour arriver au nombre qui ne bouge plus ?", value: n },
        reveal: steps.join(" ; ") + ". On arrive à 6174 en " + n + " étape" + (n > 1 ? "s" : "") + " : 7641 − 1467 = 6174, il ne bouge plus. C'est vrai pour tous les nombres à 4 chiffres qui ne sont pas faits d'un seul chiffre répété : au plus 7 étapes (constante de Kaprekar)." };
    } });
  // ===================== 07.12 nuit (session principale, lot 66) =====================
  add({ key: "syracuse", fam: "enigme", uses: [], outil: "le calcul et la régularité : nombre pair → on le divise par 2 ; impair → on le multiplie par 3 et on ajoute 1.",
    make() {
      const s = pk([6, 7, 9, 11, 12, 15, 27]); let x = s, n = 0, mx = s; const L = [s];
      while (x !== 1) { x = x % 2 ? 3 * x + 1 : x / 2; n++; mx = Math.max(mx, x); if (L.length < 12) L.push(x); }
      return { titre: "La suite de Syracuse", q: "Choisis le nombre " + s + ". S'il est pair, divise-le par 2 ; s'il est impair, multiplie-le par 3 et ajoute 1. Recommence avec le résultat, jusqu'à tomber sur 1.",
        bet: { q: "Combien d'étapes faut-il pour arriver à 1 ?", choices: ["Moins de 10", "Entre 10 et 30", "Plus de 30"], good: n < 10 ? 0 : n <= 30 ? 1 : 2 },
        calc: { label: "Nombre d'étapes jusqu'à 1", value: n },
        reveal: L.join(" → ") + (n + 1 > L.length ? " → … → 1" : "") + " : " + n + " étapes, en montant jusqu'à " + T(mx) + (s === 27 ? " (oui, en partant de 27 !)" : "") + ". Tous les nombres essayés, jusqu'à des milliards de milliards, finissent par tomber sur 1. Mais personne n'a jamais su le démontrer : c'est un problème ouvert." };
    } });
  add({ key: "nombreparfait", fam: "enigme", uses: ["multdiv"], outil: "les diviseurs : on liste tous les diviseurs d'un nombre (sauf lui-même) et on les additionne.",
    make() {
      const n = pk([28, 12, 20, 496, 18, 24]), D = []; for (let d = 1; d < n; d++) if (n % d === 0) D.push(d); const v = D.reduce((a, b) => a + b, 0);
      return { titre: "Les nombres parfaits", q: "Les Grecs appelaient « parfait » un nombre égal à la somme de ses diviseurs autres que lui-même. Par exemple, les diviseurs de 6 autres que 6 sont 1, 2 et 3, et " + M("1 + 2 + 3 = 6") + ". On regarde le nombre " + N(n).replace("{,}", ",") + ".",
        bet: { q: "Ce nombre est-il parfait ?", choices: ["Oui", "Non, la somme est plus petite", "Non, la somme est plus grande"], good: v === n ? 0 : v < n ? 1 : 2 },
        calc: { label: "Somme de ses diviseurs autres que lui-même", value: v },
        reveal: "Diviseurs : " + D.join(", ") + ". Somme : " + T(v) + (v === n ? " : il est parfait !" : v < n ? ", plus petite que " + n + " (on dit « déficient »)." : ", plus grande que " + n + " (on dit « abondant »).") + " On ne connaît qu'une cinquantaine de nombres parfaits : 6, 28, 496, 8'128… et on ne sait toujours pas s'il en existe un impair." };
    } });
  // ===================== 07.12 nuit (session principale, lot 67) =====================
  add({ key: "goldbach", fam: "enigme", uses: ["multdiv"], outil: "les nombres premiers : on essaie chaque premier p ≤ n ÷ 2 et on regarde si n − p est aussi premier.",
    make() {
      const n = pk([20, 24, 30, 36, 40, 48, 60]), pr = (x) => { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; }, W = [];
      for (let p = 2; p <= n / 2; p++) if (pr(p) && pr(n - p)) W.push(p + " + " + (n - p)); const v = W.length;
      return { titre: "La conjecture de Goldbach", q: "En 1742, Christian Goldbach écrit à Euler que tout nombre pair plus grand que 2 semble être la somme de deux nombres premiers (par exemple " + M("10 = 3 + 7 = 5 + 5") + "). On cherche toutes les façons d'écrire " + n + " ainsi (sans compter l'ordre : 3 + 7 et 7 + 3, c'est pareil).",
        bet: { q: "Combien de façons y a-t-il ?", choices: ["Une seule", "Quelques-unes (2 à 6)", "Plus de 6"], good: v === 1 ? 0 : v <= 6 ? 1 : 2 },
        calc: { label: "Nombre de façons d'écrire " + n + " comme somme de deux premiers", value: v },
        reveal: n + " = " + W.join(" = ") + " : " + v + " façons. Plus le nombre pair est grand, plus il y a de façons. On l'a vérifié par ordinateur jusqu'à " + M("4 \\cdot 10^{18}") + ", mais personne ne l'a démontré : près de trois siècles plus tard, c'est toujours une conjecture !" };
    } });
  add({ key: "nombresamis", fam: "enigme", uses: ["multdiv"], outil: "les diviseurs : on cherche tous les nombres qui divisent n sans reste (sauf n lui-même), par paires d et n ÷ d, puis on les additionne.",
    make() {
      const [a, b] = pk([[220, 284], [1184, 1210], [2620, 2924]]), D = []; for (let d = 1; d < a; d++) if (a % d === 0) D.push(d); const v = D.reduce((x, y) => x + y, 0);
      return { titre: "Des nombres amis", q: "Pythagore aurait dit qu'un ami est « un autre moi-même ». Prends le nombre " + T(a) + " et additionne tous ses diviseurs, sauf " + T(a) + " lui-même.",
        bet: { q: "Que vaut cette somme, comparée à " + T(a) + " ?", choices: ["Plus petite", "Exactement " + T(a), "Plus grande"], good: 2 },
        calc: { label: "Somme des diviseurs de " + T(a) + " (sans " + T(a) + ")", value: v },
        reveal: "Les diviseurs : " + D.map((d) => T(d)).join(" ; ") + ". Leur somme vaut " + T(v) + ". Et si tu additionnes les diviseurs de " + T(b) + " (sans lui-même), tu retombes sur " + T(a) + " ! Ces deux nombres sont <b>amis</b> : chacun est la somme des diviseurs de l'autre. Le couple " + T(220) + " et " + T(284) + " est connu depuis l'Antiquité ; " + T(1184) + " et " + T(1210) + " n'a été trouvé qu'en 1866, par un garçon italien de 16 ans, Niccolò Paganini (pas le violoniste)." };
    } });
  // ===================== 07.12 nuit (session principale, lot 68) =====================
  add({ key: "tour1089", fam: "enigme", uses: ["arith"], outil: "l'écriture en base dix : abc = 100a + 10b + c ; la différence entre abc et cba vaut 99 × (a − c), toujours un multiple de 99.",
    make() {
      let a, b, c; do { a = pk([3, 4, 5, 6, 7, 8, 9]); b = pk([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); c = pk([1, 2, 3, 4, 5, 6]); } while (a - c < 2);
      const n = 100 * a + 10 * b + c, r = 100 * c + 10 * b + a, d = n - r, ds = String(d).padStart(3, "0"), dr = +ds.split("").reverse().join(""), v = d + dr;
      return { titre: "Le tour du 1089", q: "Un magicien te demande de choisir un nombre à trois chiffres dont le premier et le dernier chiffre diffèrent d'au moins 2, par exemple " + T(n) + ". Retourne-le (" + T(r) + "), puis soustrais le plus petit du plus grand. Retourne le résultat et ajoute-le au résultat lui-même. Le magicien a écrit sa prédiction à l'avance.",
        bet: { q: "Comment le magicien peut-il connaître le résultat ?", choices: ["Il ne peut pas, ça dépend du nombre choisi", "Le résultat est toujours le même", "Il a de la chance une fois sur dix"], good: 1 },
        calc: { label: "Résultat final avec " + T(n), value: v },
        reveal: M(N(n) + " - " + N(r) + " = " + N(d)) + ", retourné : " + ds.split("").reverse().join("") + ", et " + M(N(d) + " + " + N(dr) + " = " + N(v)) + ". Avec n'importe quel nombre, on trouve toujours " + T(1089) + " ! La raison : la différence vaut " + M("99 \\cdot " + (a - c)) + ", donc c'est toujours 198, 297, 396, 495, 594, 693, 792 ou 891, et chacun ajouté à son retourné donne " + T(1089) + "." };
    } });
  add({ key: "tournesol", fam: "paradoxe", uses: [], outil: "la suite de Fibonacci : chaque nombre est la somme des deux précédents (1, 1, 2, 3, 5, 8, 13…).",
    make() {
      const F = [1, 1]; while (F.length < 14) F.push(F[F.length - 1] + F[F.length - 2]);
      const [x, y] = pk([[21, 34], [34, 55], [55, 89]]), v = x + y, i = F.indexOf(y);
      return { titre: "Les spirales du tournesol", q: "Au cœur d'un tournesol, les graines dessinent des spirales. On en compte " + x + " qui tournent dans un sens et " + y + " dans l'autre. Sur une pomme de pin ou un ananas, on trouve d'autres paires, comme 5 et 8 ou 8 et 13.",
        bet: { q: "Ces nombres sont-ils le fruit du hasard ?", choices: ["Oui, chaque fleur est différente", "Non, ils suivent une règle précise", "Ils sont toujours pairs"], good: 1 },
        calc: { label: "Nombre de spirales d'un tournesol plus grand (qui suit " + x + " et " + y + ")", value: v },
        reveal: "Ce sont des nombres de Fibonacci : " + F.slice(0, i + 2).join(", ") + "… Chacun est la somme des deux précédents : " + M(x + " + " + y + " = " + v) + ". En poussant chaque nouvelle graine d'un angle constant d'environ 137,5° par rapport à la précédente, la plante remplit son cœur sans laisser de trou, et ces nombres apparaissent d'eux-mêmes." };
    } });
  CURIEUX.forEach((c) => { const n = (id) => NOTIONS.find((x) => x.id === id); c.uses = c.uses.filter(n); });
  // ===================== 07.12 (enseignant : « chiffres romains, binaire ont leur place dans maths curieuses ») =====================
  const ROMC = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  const romC = (n) => { let s = ""; for (const [v, r] of ROMC) while (n >= v) { s += r; n -= v; } return s; };
  add({ key: "romainfacade", fam: "enigme", uses: ["decread"], outil: "la numération romaine : on additionne les symboles, sauf quand un petit symbole est placé devant un plus grand (IV = 4, XC = 90, CM = 900).",
    make() {
      let y; do y = R.int(1640, 1990); while (!/[49]/.test(String(y).slice(1)));
      const s = romC(y), sub = s.match(/CM|CD|XC|XL|IX|IV/)[0], subV = ROMC.find((x) => x[1] === sub)[0], subA = { CM: 1100, CD: 600, XC: 110, XL: 60, IX: 11, IV: 6 }[sub], bld = pk(["la façade d'une gare", "le fronton d'une vieille école", "la porte d'une église", "une fontaine de la vieille ville"]);
      return { titre: "Une date en chiffres romains", q: "Sur " + bld + ", une date est gravée en chiffres romains : <b>" + s + "</b>. Les symboles valent " + [["M", N(1000)], ["D", 500], ["C", 100], ["L", 50], ["X", 10], ["V", 5], ["I", 1]].map(([r, v]) => M(r + " = " + v)).join(", ") + ".", /* 12.12 (commentaire cur-romainfacade-3i, 10e : « réponse sort du cadre ») : formules courtes, le texte passe à la ligne à 360 px */
        bet: { q: "Que vaut le groupe « " + sub + " » dans cette date ?", choices: [(subA > 999 ? "1'100" : subA) + " : on additionne", subV + " : le " + sub[0] + " placé avant le " + sub[1] + " se soustrait", "Ce n'est pas un nombre"], good: 1 },
        calc: { label: "Année gravée", value: y },
        reveal: "<b>" + s + "</b> = " + ROMC.reduce((a, [v, r]) => { let n = a.n, t = a.t; while (n >= v) { t.push(N(v)); n -= v; } return { n, t }; }, { n: y, t: [] }).t.map((x) => M(x)).join(" + ") + " = " + M(N(y)) + ". Les Romains n'avaient pas de zéro ni de positions : on ne peut pas poser une addition en colonnes avec MCMXCIV ! Notre système positionnel, venu d'Inde par les savants arabes, a gagné l'Europe au Moyen Âge." };
    } });
  add({ key: "binaireordi", fam: "paradoxe", uses: ["puiss"], outil: "le binaire : en base 2, chaque chiffre vaut le double de celui de droite (1, 2, 4, 8, 16, 32…).",
    make() {
      const n = R.int(37, 61), b = n.toString(2), w = [...b].map((c, i) => c === "1" ? 2 ** (b.length - 1 - i) : 0).filter((x) => x);
      return { titre: "Le nombre " + b + " de l'ordinateur", q: "Un ordinateur ne connaît que deux chiffres, 0 et 1 (courant coupé ou pas). Il écrit le nombre <b>" + b + "</b> : en base 2, en partant de la droite, les chiffres valent 1, 2, 4, 8, 16, 32…",
        bet: { q: "Le nombre " + b + " écrit en binaire est-il grand ?", choices: ["Plus de cent mille", "Environ mille", "Moins de cent"], good: 2 },
        calc: { label: "Valeur de " + b + " en base 10", value: n },
        reveal: M(w.map(N).join(" + ") + " = " + N(n)) + ". Six chiffres seulement pour " + N(n) + " : en binaire, les nombres s'écrivent longs mais restent petits. Un octet (8 chiffres binaires) va de 0 à 255." };
    } });
  add({ key: "babylone60", fam: "quotidien", uses: ["arith"], outil: "les diviseurs : 60 se partage en parts entières de bien des façons (2, 3, 4, 5, 6, 10, 12, 15, 20, 30).",
    make() {
      const o = pk([100, 50, 40]), dv = (n) => { const t = []; for (let k = 2; k < n; k++) if (n % k === 0) t.push(k); return t; }, a = dv(60), d = dv(o);
      return { titre: "Pourquoi 60 minutes dans une heure ?", q: "Il y a plus de " + M(N(4000)) + " ans, les savants de Babylone comptaient en base 60. On en a gardé les 60 minutes d'une heure et les 60 secondes d'une minute. Un avantage : on partage facilement une heure en parts égales d'un nombre entier de minutes.",
        bet: { q: "Avec une heure de " + o + " minutes, aurait-on autant de partages en minutes entières ?", choices: ["Oui, autant ou plus", "Non, moins"], good: 1 },
        calc: { label: "En combien de parts égales (plus de 1, moins de 60) peut-on partager 60 minutes en minutes entières ?", value: a.length },
        reveal: "60 est divisible par " + a.join(", ") + " : " + a.length + " partages. " + o + " ne l'est que par " + d.join(", ") + " : " + d.length + " partages. Un tiers d'heure = 20 min, un quart = 15 min, un cinquième = 12 min : tout tombe juste. Pour la même raison, un cercle compte 360 degrés." };
    } });
  add({ key: "egyptemult", fam: "enigme", uses: ["puiss"], outil: "la multiplication égyptienne : on écrit un facteur comme une somme de puissances de 2, puis on double et on additionne.",
    make() {
      const a = pk([13, 19, 21, 25, 27, 29]), b = R.int(14, 38), p = []; for (let k = 1; k <= a; k *= 2) if (a & k) p.push(k);
      return { titre: "Multiplier comme un scribe égyptien", q: "Un scribe égyptien doit calculer " + M(a + " \\times " + b) + ". Il ne connaît pas les tables de multiplication : il sait seulement <b>doubler</b> et <b>additionner</b>. Il écrit " + M("1 \\times " + b) + ", " + M("2 \\times " + b) + ", " + M("4 \\times " + b) + ", " + M("8 \\times " + b) + "… en doublant à chaque ligne.",
        bet: { q: "Peut-il trouver le résultat exact sans les tables ?", choices: ["Oui, toujours", "Seulement si " + a + " est pair", "Non, il lui faut une table"], good: 0 },
        calc: { label: "Résultat de " + a + " × " + b, value: a * b },
        reveal: M(N(a) + " = " + p.slice().reverse().join(" + ")) + ", donc il additionne les lignes " + p.slice().reverse().join(", ") + " : " + M(p.slice().reverse().map((k) => N(k * b)).join(" + ") + " = " + N(a * b)) + ". C'est le binaire avant l'heure : tout nombre est une somme de puissances de 2 différentes." };
    } });
})();

const Curieux = {
  // Graine → question reproductible (code « cur-<key>-<graine base 36> »).
  build(key, seed) {
    const c = CURIEUX.find((x) => x.key === key); if (!c) return null;
    seed = seed || Math.floor(Math.random() * 46655) + 1;
    R.seed(seed * 7919 + [...key].reduce((a, ch) => a + ch.charCodeAt(0), 0));
    return { ...c.make(), key, fam: c.fam, outil: c.outil, code: "cur-" + key + "-" + seed.toString(36) };
  },
  fromCode(code) { const m = /^cur-([a-z0-9]+)-([a-z0-9]+)$/.exec(code); return m ? this.build(m[1], parseInt(m[2], 36)) : null; },
  // Questions accessibles : toutes les notions utilisées sont déjà vues (ou en cours) ; sans profil, celles de 9e.
  available(state) {
    const sys = (state && state.profile && state.profile.system) || "CH"; /* 26.11 : questions réservées à un système (c.sys) */
    return CURIEUX.filter((c) => (!c.sys || c.sys === sys) && c.uses.every((id) => {
      if (state && state.notions && state.notions[id]) return ["vu", "encours"].includes(state.notions[id].status);
      const n = NOTIONS.find((x) => x.id === id), g = state && state.profile ? state.profile.grade : 9;
      /* 06.12 nuit (vérification France) : profil français → année du programme français (n.FR), sinon l'année suisse */
      if (sys === "FR" && n && Array.isArray(n.FR)) return n.FR[0] < g;
      return n && n.CH && n.CH[0] < g;
    }));
  },
  // Choix : jamais une des 8 dernières vues ; familles en alternance.
  pick(state) {
    const av = this.available(state); if (!av.length) return null;
    const seen = (state && state.curSeen) || [], lastFam = seen.length ? (CURIEUX.find((c) => c.key === seen[seen.length - 1]) || {}).fam : null;
    let pool = av.filter((c) => !seen.slice(-8).includes(c.key));
    if (!pool.length) pool = av.filter((c) => c.key !== seen[seen.length - 1]);
    if (!pool.length) pool = av;
    const other = pool.filter((c) => c.fam !== lastFam);
    if (other.length) pool = other;
    return this.build(pool[Math.floor(Math.random() * pool.length)].key);
  },
};
