// 25.11 (agent trous) · France, collège : derniers attendus calculables du programme (tools/france_couverture.md).
//  6e (cycle 3, 2025) : cercle6 (distance à un point, cercle et disque comme ensembles de points, EG.01, EG.04, EG.05),
//  bissec6 (bissectrice d'un angle : calculs, EG.11–12 ; reconnaître une bissectrice en 5e, EG.20), filtre6 (filtrer
//  les données d'un tableau selon un critère, DP.04) ; 5e (cycle 4, 2026) : tabform5 (tableaux de valeurs et
//  graphiques sans la notation f(x), PF.11, 12, 14, 15), hauteurs5 (hauteurs d'un triangle : aire, propriétés, EG.29–31).
// Notions sans CH ni MP : invisibles pour un élève suisse. Outils : FRX (src/fr_1re.js) ; leçons actives : TRX.toi.
(function () {
  if (typeof FRX === "undefined" || typeof TRX === "undefined") return;
  const { pk, nz, rnd, N, F, FS, X, QN, QR, QSet, GR, GSet, TR, P, reg } = FRX;
  const { W, toi, actReg } = TRX;
  const D = (v) => String(rnd(v, 6)).replace(".", ",");
  const dec = (a, b) => R.int(Math.round(a * 10), Math.round(b * 10)) / 10;
  const cm = (v) => M(N(v) + "\\text{ cm}"), dg = (v) => M(N(v) + "°");
  const TSt = (s, m) => ({ s, m });
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ======================= cercle6 : distance à un point, cercle et disque (6e.EG.01, 04, 05) =======================
  /* 07.12 soir (/contenu, décision 5 de l'enseignant : cercle6 = notion complète de 6e, programme 2025, 6e.EG.03–05) :
     vocabulaire (centre, rayon, diamètre, corde ; diamètre = 2 × rayon), points à une distance donnée du centre, lecture
     sur une figure. Le périmètre du cercle (6e.GM.01–03) est au programme de 6e mais appartient à la notion « disque » :
     pas ici. Figures SVG maison (lisibles à 360 px), jamais la réponse sur la figure. */
  const fsvg = (w, h, g, lab) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
  const ft = (x, y, s, a = "middle", cls = "f-txt", sz = 15) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
  const fl = (x1, y1, x2, y2, cls = "f-line", w = 2, dash) => `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" class="${cls}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const fd = (x, y) => `<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="3.5" class="f-dot"/>`;
  const CX = 150, CY = 100, RR = 74, onC = (deg, k = 1) => [CX + k * RR * Math.cos((deg * Math.PI) / 180), CY - k * RR * Math.sin((deg * Math.PI) / 180)];
  const lab = (deg, s) => { const [x, y] = onC(deg, 1.17); return ft(x, y + 5, s, Math.cos((deg * Math.PI) / 180) > 0.35 ? "start" : Math.cos((deg * Math.PI) / 180) < -0.35 ? "end" : "middle"); };
  /* étiquette O dans le plus grand angle libre entre les segments issus du centre (dirs, en degrés) */
  const labO = (dirs) => { const t = dirs.map((d) => ((d % 360) + 360) % 360).sort((x, y) => x - y); let best = 0, at = 225; t.forEach((d, i) => { const nx = i + 1 < t.length ? t[i + 1] : t[0] + 360; if (nx - d > best) { best = nx - d; at = (d + nx) / 2; } });
    const r = (at * Math.PI) / 180; return ft(CX + 17 * Math.cos(r), CY - 17 * Math.sin(r) + 5, "O"); };
  const cercleFig = (segs, extra = "", label = "cercle de centre O", dirs = []) => fsvg(300, 200, `<circle cx="${CX}" cy="${CY}" r="${RR}" class="f-line" stroke-width="2"/>` + segs + fd(CX, CY) + (dirs.length ? labO(dirs) : ft(CX - 6, CY + 18, "O", "end")) + extra, label);
  const ecart = (as, m) => as.every((x, i) => as.every((y, j) => i === j || Math.abs((((x - y) % 360) + 540) % 360 - 180) >= m));
  const QC = (q, opts, sol, ctx, guide) => { const k = opts.findIndex((o) => o[1]) + 1;
    return Object.assign(QN(q + opts.map((o, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + o[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".",
      { ctx, guide: (guide || []).concat([GR("Numéro de la bonne proposition ?", k, "La proposition " + k + " : " + String(opts[k - 1][0]).replace(/<[^>]+>/g, "") + (/[.!?…]\s*$/.test(String(opts[k - 1][0]).replace(/<[^>]+>/g, "")) ? "" : "."))]), shownOk: true, traps: opts.map((o, i) => (o[1] ? null : TR(i + 1, o[2] || "Relis les définitions."))).filter(Boolean) }), { choix: opts.length }); };
  /* nommer un segment tracé : rayon, diamètre ou corde (lettres tirées au hasard : la position ne donne pas la réponse) */
  const vocabFig = () => { const L = shuffle(["A", "B", "C", "D", "E", "F", "M", "N"]).slice(0, 5), a0 = R.int(0, 359), c1 = a0 + R.int(40, 80), c2 = c1 + R.int(70, 95), e0 = a0 + 180 + R.int(40, 80);
    if (!ecart([a0, a0 + 180, c1, c2, e0], 34)) return null; /* points bien séparés ; corde loin du centre (arc ≤ 95°) */
    const [A, B, C, D, E] = L, P = (d) => onC(d), segs = fl(...P(a0), ...P(a0 + 180)) + fl(...P(c1), ...P(c2)) + fl(CX, CY, ...P(e0)) + [a0, a0 + 180, c1, c2, e0].map((d) => fd(...P(d))).join("");
    const labs = lab(a0, A) + lab(a0 + 180, B) + lab(c1, C) + lab(c2, D) + lab(e0, E);
    const roles = [["[" + A + B + "]", "un diamètre", "Il joint deux points du cercle en passant par le centre O : c'est un diamètre."], ["[" + C + D + "]", "une corde", "Il joint deux points du cercle sans passer par le centre : c'est une corde."], ["[O" + E + "]", "un rayon", "Il joint le centre O à un point du cercle : c'est un rayon."]], [seg, good, why] = pk(roles);
    const opts = [["un rayon", good === "un rayon", "Un rayon part du centre O."], ["un diamètre", good === "un diamètre", "Un diamètre passe par le centre O."], ["une corde", good === "une corde", "Une corde joint deux points du cercle."]];
    return Object.assign(QC("Sur la figure, O est le centre du cercle. Le segment " + M(seg) + " est :", opts, why, "vocab-figure",
      [GR("Le segment " + M(seg) + " a-t-il une extrémité au centre O ? (1 = oui, 0 = non)", seg.includes("O") ? 1 : 0, seg.includes("O") ? "Oui." : "Non."), GR("Ses deux extrémités sont-elles sur le cercle ? (1 = oui, 0 = non)", seg.includes("O") ? 0 : 1, seg.includes("O") ? "Non, une seule." : "Oui.")]),
      { fig: cercleFig(segs, labs, "cercle de centre O avec trois segments", [a0, a0 + 180, e0]) }); };
  const VF_VRAI = ["Un diamètre est une corde qui passe par le centre.", "Tous les rayons d'un même cercle ont la même longueur.", "Le diamètre d'un cercle mesure le double de son rayon.", "Le centre d'un cercle est le milieu de chacun de ses diamètres.", "Un point du cercle est à une distance du centre égale au rayon."];
  const VF_FAUX = [["Une corde passe toujours par le centre du cercle.", "Seul le diamètre est une corde qui passe par le centre."], ["Le rayon d'un cercle mesure le double de son diamètre.", "C'est l'inverse : le diamètre est le double du rayon."], ["Un point situé à moins d'un rayon du centre est sur le cercle.", "Il est à l'intérieur : dans le disque, pas sur le cercle."], ["Un rayon joint deux points du cercle.", "Un rayon joint le centre à un point du cercle."], ["Une corde peut être plus longue qu'un diamètre.", "Le diamètre est la plus longue des cordes."]];
  const vocabVF = () => { const vrai = R.rand() < 0.6, opts = vrai ? [[pk(VF_VRAI), true]].concat(shuffle(VF_FAUX.slice()).slice(0, 2).map(([t, m]) => [t, false, m])) : [[pk(VF_FAUX)[0], true]].concat(shuffle(VF_VRAI.slice()).slice(0, 2).map((t) => [t, false, "Cette phrase est vraie : relis la consigne."])), sh = shuffle(opts.slice()), good = sh.find((o) => o[1])[0];
    const why = vrai ? "Vrai : « " + good + " » Les deux autres sont fausses." : "« " + good + " » est faux : " + VF_FAUX.find((f) => f[0] === good)[1];
    return QC("Laquelle de ces phrases est " + (vrai ? "vraie" : "fausse") + " ?", sh, why, vrai ? "vocab-vrai" : "vocab-faux", [GR("Combien de phrases sont " + (vrai ? "vraies" : "fausses") + " parmi les trois ?", 1, "Une seule.")]); };
  /* lire sur une figure : diamètre ou rayon donné, on demande l'autre (la réponse n'est pas sur la figure) */
  const lireFig = () => { const r = pk([2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7.5]), a0 = R.int(0, 40) - 20, m0 = a0 + R.int(100, 150), toD = R.rand() < 0.5, P = (d) => onC(d);
    const segs = fl(...P(a0), ...P(a0 + 180)) + fl(CX, CY, ...P(m0), "f-accent", 2, "5 4") + [a0, a0 + 180, m0].map((d) => fd(...P(d))).join("");
    const rad = (d) => (d * Math.PI) / 180, [mx, my] = onC(m0, 0.5);
    const cu = Math.cos(rad(m0 - 90)), anc = cu > 0.3 ? "start" : cu < -0.3 ? "end" : "middle";
    const cote = toD ? ft(mx + 10 * cu, my - 10 * Math.sin(rad(m0 - 90)) + 5, D(r) + " cm", anc, "f-accent f-txt f-halo-t", 14)
      : ft(CX, CY + RR + 20, "AB = " + D(2 * r) + " cm", "middle", "f-txt", 14);
    const fig = cercleFig(segs, lab(a0, "A") + lab(a0 + 180, "B") + lab(m0, "M") + cote, "cercle de centre O, diamètre [AB] et point M du cercle", [a0, a0 + 180, m0]);
    return Object.assign(toD ? QN("Sur la figure, [AB] est un diamètre du cercle de centre O et M est un point du cercle. Lis la figure : quelle est la longueur " + M("AB") + " (en cm) ?", 2 * r,
        M("[OM]") + " est un rayon : " + M("r = " + N(r)) + " cm. Le diamètre mesure deux rayons : " + M("AB = 2 \\times " + N(r) + " = " + N(2 * r)) + " cm.",
        { ctx: "lire-figure", guide: [GR("Longueur d'un rayon (en cm) ?", r, M(N(r)) + " cm (c'est OM)."), GR(M("AB") + " ?", 2 * r, M(N(2 * r)) + " cm.")], traps: [TR(r, "C'est le rayon OM ; [AB] passe par le centre : deux rayons."), TR(r / 2, "Le diamètre est le double du rayon, pas la moitié.")] })
      : QN("Sur la figure, [AB] est un diamètre du cercle de centre O et M est un point du cercle. Lis la figure : quelle est la longueur " + M("OM") + " (en cm) ?", r,
        M("M") + " est sur le cercle, donc " + M("OM") + " est un rayon. Le rayon est la moitié du diamètre : " + M("OM = " + N(2 * r) + " \\div 2 = " + N(r)) + " cm.",
        { ctx: "lire-figure", guide: [GR("Longueur du diamètre (en cm) ?", 2 * r, M(N(2 * r)) + " cm."), GR(M("OM") + " ?", r, M(N(r)) + " cm.")], traps: [TR(2 * r, "C'est le diamètre ; OM est un rayon."), TR(4 * r, "Le rayon est la moitié du diamètre.")] }), { fig }); };
  /* une corde est au plus aussi longue qu'un diamètre */
  const cordeMax = () => { const r = pk([2, 2.5, 3, 3.5, 4, 4.5, 5, 6]), k = R.int(0, 2), L = k === 0 ? rnd(2 * r - pk([0.5, 1, 1.5]), 6) : k === 1 ? 2 * r : rnd(2 * r + pk([0.5, 1, 2]), 6), ok = L <= 2 * r;
    return QC("Dans un cercle de rayon " + cm(r) + ", peut-on tracer une corde de " + cm(L) + " ?", [["oui", ok, "Compare la corde au diamètre, la plus longue des cordes."], ["non", !ok, "Compare la corde au diamètre, la plus longue des cordes."]],
      "Le diamètre mesure " + M("2 \\times " + N(r) + " = " + N(2 * r)) + " cm et c'est la plus longue des cordes. " + (k === 1 ? "Une corde de " + cm(L) + " est donc un diamètre : oui." : ok ? cm(L) + " est moins que " + cm(2 * r) + " : oui." : cm(L) + " est plus que " + cm(2 * r) + " : non, impossible."), "corde-max",
      [GR("Longueur du diamètre (en cm) ?", 2 * r, M(N(2 * r)) + " cm.")]); };
  /* boîte de balles alignées (rayons et diamètres) */
  const balles = () => { const [obj, un, r] = pk([["balles de tennis", "balle", 3.3], ["balles de ping-pong", "balle", 2], ["boules de pétanque", "boule", 3.7], ["billes", "bille", 0.8], ["oranges", "orange", 4]]), k = R.int(3, 6), lg = R.rand() < 0.7, v = rnd(lg ? 2 * r * k : 2 * r, 6);
    const W0 = lg ? 270 : 210, d = W0 / k, x0 = lg ? 15 : 12, y0 = 70 - d / 2;
    let g = `<rect x="${x0}" y="${y0.toFixed(1)}" width="${W0}" height="${d.toFixed(1)}" class="f-line" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < k; i++) g += `<circle cx="${(x0 + d / 2 + i * d).toFixed(1)}" cy="70" r="${(d / 2 - 1).toFixed(1)}" class="f-shape"/>`;
    const fig = fsvg(300, Math.round(y0 + d + 34), g + (lg ? ft(150, y0 + d + 24, "longueur ?", "middle", "f-accent f-txt", 14) : ft(x0 + W0 + 8, 75, "largeur ?", "start", "f-accent f-txt", 14)), k + " " + obj + " alignées dans une boîte");
    return Object.assign(QN("Une boîte rectangulaire contient " + k + " " + obj + " de rayon " + cm(r) + ", alignées : elles se touchent et touchent les bords de la boîte. Quelle est la " + (lg ? "longueur" : "largeur") + " intérieure de la boîte (en cm) ?", v,
      "Chaque " + un + " occupe un diamètre : " + M("2 \\times " + N(r) + " = " + N(2 * r)) + " cm. " + (lg ? "Longueur : " + M(k + " \\times " + N(2 * r) + " = " + N(v)) + " cm." : "Largeur : un seul diamètre, " + M(N(v)) + " cm."),
      { ctx: "balles-alignees", guide: [GR("Diamètre d'une " + un + " (en cm) ?", 2 * r, M(N(2 * r)) + " cm."), GR((lg ? "Longueur" : "Largeur") + " de la boîte (en cm) ?", v, M(N(v)) + " cm.")],
        traps: lg ? [TR(rnd(k * r, 6), "Chaque " + un + " occupe un diamètre, pas un rayon."), TR(rnd(2 * r, 6), "C'est la largeur ; la longueur compte les " + k + " diamètres.")] : [TR(r, "La largeur est un diamètre, pas un rayon."), TR(rnd(2 * r * k, 6), "C'est la longueur.")] }), { fig }); };
  const CE = {
    1: [
      () => { const d = dec(3, 15), toR = R.rand() < 0.6;
        return toR ? QN("Le segment " + M("[AB]") + " est un diamètre du cercle de centre " + M("O") + ", et " + M("AB = ") + cm(d) + ". Quelle est la distance " + M("OA") + " (en cm) ?", rnd(d / 2, 6),
            "Le centre " + M("O") + " est le milieu du diamètre : " + M("OA = " + N(d) + " \\div 2 = " + N(rnd(d / 2, 6))) + " cm. C'est le rayon : tous les points du cercle sont à cette distance de " + M("O") + ".",
            { ctx: "diametre-rayon", guide: [GR("Rayon = diamètre ÷ 2 ?", rnd(d / 2, 6), M(N(rnd(d / 2, 6))) + " cm.")], traps: [TR(d, "C'est le diamètre ; O est au milieu de [AB]."), TR(rnd(d * 2, 6), "Le rayon est la moitié du diamètre, pas le double.")] })
          : QN("Tous les points d'un cercle de centre " + M("O") + " sont à " + cm(d) + " de " + M("O") + ". Quelle est la longueur d'un diamètre de ce cercle (en cm) ?", rnd(d * 2, 6),
            "Un diamètre passe par le centre : il mesure deux rayons, " + M("2 \\times " + N(d) + " = " + N(rnd(2 * d, 6))) + " cm.",
            { ctx: "diametre-rayon", guide: [GR("Diamètre = 2 × rayon ?", rnd(2 * d, 6), M(N(rnd(2 * d, 6))) + " cm.")], traps: [TR(rnd(d / 2, 6), "Le diamètre est le double du rayon."), TR(d, "C'est le rayon.")] }); },
      () => { const o = R.int(5, 14); let r; do r = R.int(2, o - 1); while (2 * r === o); const v = [o - r, o + r];
        return QSet("Sur une droite graduée, le point " + M("O") + " a pour abscisse " + M(o) + ". Quelles sont les abscisses des points de la droite situés à " + M(r) + " unités de " + M("O") + " ? (sépare par « ; »)", v,
          "Il y en a deux, un de chaque côté de " + M("O") + " : " + M(o + " - " + r + " = " + (o - r)) + " et " + M(o + " + " + r + " = " + (o + r)) + ". Ce sont les points où le cercle de centre " + M("O") + " et de rayon " + M(r) + " coupe la droite.",
          { ctx: "graduee-distance", guide: [GR("Abscisse du point à gauche de " + M("O") + " ?", o - r, M(o - r) + "."), GSet("Les deux abscisses ?", v, M((o - r) + " \\,;\\, " + (o + r)) + ".")],
            traps: [TSt([o + r], "Il y a aussi un point de l'autre côté de O."), TSt([r], "On compte la distance à partir de O, pas à partir de 0."), TSt([o - r], "Il y a aussi un point à droite de O.")] }); },
      () => { const r = R.int(3, 8); let ds, v; do { ds = Array.from({ length: 5 }, () => (R.rand() < 0.25 ? r : dec(1, 2 * r))); v = ds.filter((d) => d <= r).length; } while (v < 2 || v > 4 || !ds.includes(r));
        const nm = ["A", "B", "C", "D", "E"];
        return QN("Le disque de centre " + M("O") + " et de rayon " + cm(r) + " est formé de tous les points situés à " + cm(r) + " ou moins de " + M("O") + ". On donne " + ds.map((d, i) => M("O" + nm[i] + " = " + N(d)) + " cm").join(", ") + ". Combien de ces cinq points sont dans le disque ?", v,
          "On garde les points dont la distance à " + M("O") + " est inférieure ou égale à " + M(r) + " : " + nm.filter((_, i) => ds[i] <= r).join(", ") + (ds.includes(r) ? " (un point à exactement " + r + " cm est sur le cercle, donc dans le disque)" : "") + " : " + v + ".",
          { ctx: "disque-ensemble", guide: [GR("Combien de points sont à moins de " + cm(r) + " (strictement) ?", ds.filter((d) => d < r).length, M(ds.filter((d) => d < r).length) + "."), GR("Avec ceux qui sont sur le cercle ?", v, M(v) + ".")],
            traps: [TR(ds.filter((d) => d < r).length, "Les points à exactement " + r + " cm sont sur le cercle : ils font partie du disque."), TR(5 - v, "Ce sont les points hors du disque.")] }); },
      vocabFig, vocabVF,
    ],
    2: [
      () => { const L = dec(6, 15), r = dec(2, L - 1.5), v = rnd(L - r, 6);
        return QN("Le cercle de centre " + M("A") + " et de rayon " + cm(r) + " coupe le segment " + M("[AB]") + " au point " + M("M") + ", et " + M("AB = ") + cm(L) + ". Calcule " + M("MB") + " (en cm).", v,
          M("M") + " est sur le cercle, donc " + M("AM = " + N(r)) + " cm (le rayon). " + M("MB = AB - AM = " + N(L) + " - " + N(r) + " = " + N(v)) + " cm.",
          { ctx: "segment-cercle", guide: [GR(M("AM") + " ?", r, M(N(r)) + " cm, le rayon."), GR(M("MB") + " ?", v, M(N(v)) + " cm.")], traps: [TR(rnd(L + r, 6), "M est entre A et B : on soustrait."), TR(r, "C'est AM ; on demande MB.")] }); },
      () => { const r = dec(2.5, 9), c = dec(1.5, 2 * r - 0.5), v = rnd(2 * r + c, 6);
        return QN("Les points " + M("A") + " et " + M("B") + " sont sur le cercle de centre " + M("O") + " et de rayon " + cm(r) + ", avec " + M("AB = ") + cm(c) + ". Calcule le périmètre du triangle " + M("OAB") + " (en cm).", v,
          M("OA = OB = " + N(r)) + " cm (deux rayons) : le triangle est isocèle en " + M("O") + ". Périmètre : " + M(N(r) + " + " + N(r) + " + " + N(c) + " = " + N(v)) + " cm.",
          { ctx: "triangle-rayons", guide: [GR(M("OA + OB") + " ?", rnd(2 * r, 6), M(N(rnd(2 * r, 6))) + " cm."), GR("Périmètre ?", v, M(N(v)) + " cm.")], traps: [TR(rnd(r + c, 6), "OA et OB sont deux rayons : compte-les tous les deux."), TR(rnd(4 * r + c, 6), "Ce sont des rayons, pas des diamètres.")] }); },
      () => { const a = R.int(1, 6), T = a + R.int(2, 6), b = T + R.int(2, 6), r1 = T - a, r2 = b - T;
        return QN("Sur une droite graduée, " + M("A") + " a pour abscisse " + M(a) + " et " + M("B") + " a pour abscisse " + M(b) + ". Un trésor est caché sur la droite, à " + M(r1) + " unités de " + M("A") + " et à " + M(r2) + " unités de " + M("B") + ". Quelle est son abscisse ?", T,
          "À " + M(r1) + " de " + M("A") + " : " + M(a - r1) + " ou " + M(a + r1) + ". À " + M(r2) + " de " + M("B") + " : " + M(b - r2) + " ou " + M(b + r2) + ". Le seul point commun est " + M(T) + ".",
          { ctx: "tresor", guide: [GSet("Points à " + M(r1) + " unités de " + M("A") + " ?", [a - r1, a + r1], M((a - r1) + " \\,;\\, " + (a + r1)) + "."), GR("Lequel est aussi à " + M(r2) + " unités de " + M("B") + " ?", T, M(T) + ".")],
            traps: [TR(a - r1, "Ce point est bien à " + r1 + " de A, mais pas à " + r2 + " de B."), TR(b + r2, "Ce point est à " + r2 + " de B, mais pas à " + r1 + " de A."), TR(r1 + r2, "On cherche une abscisse : pars de A (ou de B).")] }); },
      lireFig, cordeMax,
    ],
    3: [
      () => { const d = R.int(6, 12), r = R.int(Math.ceil(d / 2), d - 1), s = R.int(d - r + 1, d), quad = R.rand() < 0.5, v = quad ? 2 * (r + s) : d + r + s;
        return QN("Les cercles de centre " + M("A") + ", de rayon " + cm(r) + ", et de centre " + M("B") + ", de rayon " + cm(s) + ", se coupent en deux points " + M("M") + " et " + M("N") + ", avec " + M("AB = ") + cm(d) + ". Calcule le périmètre " + (quad ? "du quadrilatère " + M("AMBN") : "du triangle " + M("AMB")) + " (en cm).", v,
          M("M") + " est sur les deux cercles : " + M("AM = " + r) + " cm et " + M("BM = " + s) + " cm" + (quad ? " ; de même " + M("AN = " + r) + " cm et " + M("BN = " + s) + " cm. Périmètre : " + M("2 \\times " + r + " + 2 \\times " + s + " = " + v) : ". Périmètre : " + M(d + " + " + r + " + " + s + " = " + v)) + " cm.",
          { ctx: "deux-cercles", guide: [GR(M("AM") + " ?", r, M(r) + " cm (rayon du cercle de centre A)."), GR(M("BM") + " ?", s, M(s) + " cm."), GR("Périmètre ?", v, M(v) + " cm.")],
            traps: [TR(quad ? d + r + s : 2 * (r + s), quad ? "Le quadrilatère AMBN a quatre côtés : AM, MB, BN, NA ([AB] est une diagonale)." : "Le triangle AMB a pour côtés AB, AM et BM."), TR(quad ? 2 * d : r + s, "Utilise les rayons : M et N sont sur les deux cercles.")] }); },
      () => { const L = R.int(3, 12), two = R.rand() < 0.5, d = R.int(2 * L + 3, 2 * L + 15), L2 = R.int(2, L), v = two ? d - L - L2 : 2 * L;
        return two ? QN("Deux chèvres sont attachées à deux piquets distants de " + M(d) + " m, par des cordes de " + (L === L2 ? M(L) + " m chacune" : M(L) + " m et " + M(L2) + " m") /* 26.11 soir : « cordes de 3 m et 3 m » */ + ". Quelle est la plus petite distance possible entre les deux chèvres (en m) ?", v,
            "Chaque chèvre reste dans un disque. Au plus près, elles sont sur le segment qui joint les piquets, chacune au bout de sa corde : " + M(d + " - " + L + " - " + L2 + " = " + v) + " m.",
            { ctx: "chevres", guide: [GR("Longueurs des deux cordes ensemble ?", L + L2, M(L + L2) + " m."), GR("Distance minimale ?", v, M(v) + " m.")], traps: [TR(d - L, "Les deux chèvres s'approchent : retire les deux cordes."), TR(d + L + L2, "C'est la plus grande distance possible.")] })
          : QN("Une chèvre est attachée à un piquet par une corde de " + M(L) + " m : elle broute dans un disque. Quelle est la plus grande distance possible entre deux points où elle broute (en m) ?", v,
            "Les deux points les plus éloignés du disque sont aux extrémités d'un diamètre : " + M("2 \\times " + L + " = " + v) + " m.",
            { ctx: "chevre-diametre", guide: [GR("Rayon du disque ?", L, M(L) + " m."), GR("Plus grande distance (un diamètre) ?", v, M(v) + " m.")], traps: [TR(L, "C'est la distance au piquet ; deux points opposés sont à deux rayons l'un de l'autre."), TR(L * L, "On cherche une longueur, pas une aire.")] }); },
      () => { const r1 = R.int(2, 6), r2 = r1 + R.int(3, 8), large = R.rand() < 0.5, v = large ? r2 - r1 + 1 : r2 - r1 - 1;
        return QN("On considère les points situés " + (large ? "à au moins " + cm(r1) + " et au plus " + cm(r2) : "à plus de " + cm(r1) + " et à moins de " + cm(r2)) + " d'un point " + M("O") + " (une couronne). Sur une demi-droite graduée d'origine " + M("O") + " (en cm), combien de points d'abscisse entière sont dans cette couronne ?", v,
          (large ? "Les abscisses vont de " + M(r1) + " à " + M(r2) + ", bornes comprises" : "Les abscisses sont strictement entre " + M(r1) + " et " + M(r2)) + " : de " + M(large ? r1 : r1 + 1) + " à " + M(large ? r2 : r2 - 1) + ", soit " + M(v) + " points.",
          { ctx: "couronne", guide: [GR("Plus petite abscisse entière qui convient ?", large ? r1 : r1 + 1, M(large ? r1 : r1 + 1) + "."), GR("Nombre de points ?", v, M(v) + ".")], traps: [TR(r2 - r1, "Compte un par un : " + (large ? "les deux bornes sont comprises." : "les bornes sont exclues.")), TR(large ? r2 - r1 - 1 : r2 - r1 + 1, large ? "« Au moins » et « au plus » : les bornes sont comprises." : "« Plus de » et « moins de » : les bornes sont exclues.")] }); },
      balles,
    ],
  };

  // ======================= bissec6 : bissectrice d'un angle (6e.EG.11–12, 5e.EG.20) =======================
  const AG = (n) => M("\\widehat{" + n + "}");
  const BI = {
    1: [
      () => { const a = 2 * R.int(16, 80), v = a / 2;
        return QN("L'angle " + AG("xOy") + " mesure " + dg(a) + ". La demi-droite " + M("[Oz)") + " est sa bissectrice. Combien mesure " + AG("xOz") + " (en degrés) ?", v,
          "La bissectrice partage l'angle en deux angles de même mesure : " + M(N(a) + " \\div 2 = " + N(v)) + "°.",
          { ctx: "moitie", fig: GF.bisect(a, { lt: a + "°", l1: "?", names: true }), guide: [GR(AG("xOz") + " ?", v, M(N(v)) + "°.")], traps: [TR(a, "C'est l'angle entier ; la bissectrice le coupe en deux."), TR(180 - a, "La bissectrice partage l'angle xOy lui-même en deux.")] }); },
      () => { const b = R.int(14, 85), v = 2 * b;
        return QN("La demi-droite " + M("[Oz)") + " est la bissectrice de l'angle " + AG("xOy") + ", et " + AG("zOy") + " mesure " + dg(b) + ". Combien mesure " + AG("xOy") + " (en degrés) ?", v,
          AG("xOz") + " et " + AG("zOy") + " sont égaux : " + M("2 \\times " + b + " = " + v) + "°.",
          { ctx: "double", fig: GF.bisect(2 * b, { l2: b + "°", lt: "?", names: true }), guide: [GR(AG("xOz") + " ?", b, M(b) + "°."), GR(AG("xOy") + " ?", v, M(v) + "°.")], traps: [TR(b / 2, "zOy est déjà la moitié : on double."), TR(b, "C'est seulement la moitié de l'angle.")] }); },
      () => { const a = 2 * R.int(20, 75); let b; do b = R.int(10, a - 10); while (Math.abs(b - a / 2) < 2); const v = Math.abs(b - a / 2);
        return QN("La demi-droite " + M("[Ot)") + " partage l'angle " + AG("xOy") + " de " + dg(a) + " en " + AG("xOt") + " = " + dg(b) + " et " + AG("tOy") + " = " + dg(a - b) + ". De combien de degrés faut-il la tourner pour qu'elle devienne la bissectrice ?", v,
          "La bissectrice ferait " + M(N(a) + " \\div 2 = " + N(a / 2)) + "° avec " + M("[Ox)") + " ; " + M("[Ot)") + " en fait " + M(b) + " : il faut la tourner de " + M(N(v)) + "°.",
          { ctx: "ecart-bissectrice", guide: [GR("Angle entre " + M("[Ox)") + " et la bissectrice ?", a / 2, M(N(a / 2)) + "°."), GR("Écart ?", v, M(N(v)) + "°.")], traps: [TR(Math.abs(a - 2 * b), "C'est la différence entre les deux angles ; tourner [Ot) en change deux à la fois : prends la moitié."), TR(a / 2, "On demande de combien tourner, pas la mesure de la moitié.")] }); },
    ],
    2: [
      () => { const a = 2 * R.int(20, 80), v = 180 - a / 2;
        return QN("L'angle " + AG("xOy") + " mesure " + dg(a) + " ; " + M("[Oz)") + " est sa bissectrice et " + M("[Ot)") + " est la demi-droite opposée à " + M("[Ox)") + " (" + AG("xOt") + " est un angle plat). Combien mesure " + AG("zOt") + " (en degrés) ?", v,
          AG("xOz") + " = " + M(N(a) + " \\div 2 = " + N(a / 2)) + "° ; " + AG("xOt") + " = 180° : " + AG("zOt") + " = " + M("180 - " + N(a / 2) + " = " + N(v)) + "°.",
          { ctx: "angle-plat", guide: [GR(AG("xOz") + " ?", a / 2, M(N(a / 2)) + "°."), GR(AG("zOt") + " ?", v, M(N(v)) + "°.")], traps: [TR(180 - a, "C'est l'angle yOt ; on mesure à partir de la bissectrice [Oz)."), TR(a / 2, "C'est xOz ; zOt complète jusqu'à l'angle plat.")] }); },
      () => { let B, C; do { B = R.int(30, 90); C = R.int(25, 90); } while ((180 - B - C) % 2 || 180 - B - C < 20); const A = 180 - B - C, v = A / 2;
        return QN("Dans le triangle " + M("ABC") + ", " + AG("ABC") + " = " + dg(B) + " et " + AG("ACB") + " = " + dg(C) + ". La bissectrice de l'angle " + AG("BAC") + " coupe " + M("[BC]") + " en " + M("D") + ". Combien mesure " + AG("BAD") + " (en degrés) ?", v,
          "Somme des angles : " + AG("BAC") + " = " + M("180 - " + B + " - " + C + " = " + A) + "°. La bissectrice le coupe en deux : " + M(A + " \\div 2 = " + v) + "°.",
          { ctx: "triangle", guide: [GR(AG("BAC") + " ?", A, M(A) + "°."), GR(AG("BAD") + " ?", v, M(v) + "°.")], traps: [TR(A, "C'est l'angle entier BAC ; la bissectrice le partage en deux."), TR((B + C) / 2, "Calcule d'abord l'angle en A (somme des angles = 180°).")] }); },
      () => { const b = R.int(30, 80), v = 90 - b;
        return QN("Le triangle " + M("ABC") + " est isocèle en " + M("A") + " et ses angles à la base mesurent " + dg(b) + ". On trace la bissectrice de l'angle " + AG("BAC") + ". Quelle est la mesure de chacun des deux angles qu'elle forme en " + M("A") + " (en degrés) ?", v,
          AG("BAC") + " = " + M("180 - 2 \\times " + b + " = " + (180 - 2 * b)) + "° ; sa bissectrice donne deux angles de " + M(N(v)) + "°. (Dans un triangle isocèle, elle est aussi l'axe de symétrie.)",
          { ctx: "isocele", fig: GF.isoBis(b, b + "°", "?"), guide: [GR(AG("BAC") + " ?", 180 - 2 * b, M(180 - 2 * b) + "°."), GR("Chaque moitié ?", v, M(N(v)) + "°.")], traps: [TR(180 - 2 * b, "C'est l'angle entier en A ; la bissectrice le coupe en deux."), TR(b / 2, "C'est l'angle au sommet A qu'on partage, pas un angle de la base.")] }); },
    ],
    3: [
      () => { let a, b; do { a = 2 * R.int(15, 60); b = 2 * R.int(15, 60); } while (a + b >= 178 || (a + b) % 2); const v = (a + b) / 2;
        return QN("Les angles " + AG("xOy") + " = " + dg(a) + " et " + AG("yOt") + " = " + dg(b) + " ont le même sommet " + M("O") + " et le côté " + M("[Oy)") + " en commun, de part et d'autre de ce côté. " + M("[Ou)") + " est la bissectrice de " + AG("xOy") + " et " + M("[Ov)") + " celle de " + AG("yOt") + ". Combien mesure " + AG("uOv") + " (en degrés) ?", v,
          AG("uOy") + " = " + M(N(a / 2)) + "° et " + AG("yOv") + " = " + M(N(b / 2)) + "° : " + AG("uOv") + " = " + M(N(a / 2) + " + " + N(b / 2) + " = " + N(v)) + "°, la moitié de " + AG("xOt") + ".",
          { ctx: "deux-bissectrices", guide: [GR(AG("uOy") + " ?", a / 2, M(N(a / 2)) + "°."), GR(AG("yOv") + " ?", b / 2, M(N(b / 2)) + "°."), GR(AG("uOv") + " ?", v, M(N(v)) + "°.")], traps: [TR(a + b, "Chaque bissectrice ne garde que la moitié de son angle."), TR(Math.abs(a - b) / 2, "Les deux moitiés sont de part et d'autre de [Oy) : on les additionne.")] }); },
      () => { const b = R.int(25, 80); let c; do c = R.int(5, b - 5); while (c === b - c); const v = 2 * b - c;
        return QN("Dans l'angle " + AG("xOy") + ", on trace la bissectrice " + M("[Oz)") + " ; " + AG("zOy") + " = " + dg(b) + ". Une demi-droite " + M("[Ot)") + " est entre " + M("[Ox)") + " et " + M("[Oz)") + ", avec " + AG("xOt") + " = " + dg(c) + ". Combien mesure " + AG("tOy") + " (en degrés) ?", v,
          AG("xOy") + " = " + M("2 \\times " + b + " = " + 2 * b) + "° ; " + AG("tOy") + " = " + M(2 * b + " - " + c + " = " + v) + "°.",
          { ctx: "trois-demi-droites", guide: [GR(AG("xOy") + " ?", 2 * b, M(2 * b) + "°."), GR(AG("tOy") + " ?", v, M(v) + "°.")], traps: [TR(b - c, "C'est l'angle tOz ; ajoute encore zOy."), TR(b + c, "[Ot) est entre [Ox) et [Oz) : tOy = xOy − xOt.")] }); },
      () => { const a = 4 * R.int(8, 40), v = (3 * a) / 4;
        return QN("L'angle " + AG("xOy") + " mesure " + dg(a) + ". On trace sa bissectrice " + M("[Oz)") + ", puis la bissectrice " + M("[Ow)") + " de l'angle " + AG("xOz") + ". Combien mesure " + AG("wOy") + " (en degrés) ?", v,
          AG("xOz") + " = " + M(N(a / 2)) + "°, " + AG("xOw") + " = " + M(N(a / 4)) + "° ; " + AG("wOy") + " = " + M(N(a) + " - " + N(a / 4) + " = " + N(v)) + "°.",
          { ctx: "bissectrice-de-bissectrice", guide: [GR(AG("xOz") + " ?", a / 2, M(N(a / 2)) + "°."), GR(AG("xOw") + " ?", a / 4, M(N(a / 4)) + "°."), GR(AG("wOy") + " ?", v, M(N(v)) + "°.")], traps: [TR(a / 4, "C'est xOw ; on demande wOy."), TR(a / 2, "[Ow) n'est pas la bissectrice de xOy, mais celle de xOz.")] }); },
    ],
  };

  // ======================= filtre6 : filtrer les données d'un tableau (6e.DP.04) =======================
  const SORTIES = ["Musée", "Zoo", "Cinéma", "Piscine", "Château", "Parc", "Ferme", "Théâtre", "Port", "Cirque", "Jardin", "Grotte"];
  const table = () => { const names = shuffle(SORTIES.slice()).slice(0, 6); return names.map((n) => ({ n, p: R.int(4, 30), d: pk([1, 1.5, 2, 2.5, 3, 3.5, 4]), k: R.int(5, 60), e: R.int(2, 5) })); };
  const tabT = (rows) => M("\\begin{array}{l|c|c|c|c} \\text{Sortie} & \\text{Prix (€)} & \\text{Durée (h)} & \\text{Dist. (km)} & \\text{Note} \\\\ \\hline " + rows.map((r) => "\\text{" + r.n + "} & " + r.p + " & " + N(r.d) + " & " + r.k + " & " + r.e).join(" \\\\ ") + " \\end{array}");
  const INTRO = "Une classe compare des sorties (note des élèves sur 5) :<br>";
  const ok2 = (c, n = 6) => c >= 2 && c <= n - 1;
  const FI = {
    1: [
      () => { let rows, s, v; do { rows = table(); s = pk([10, 12, 15, 20]); v = rows.filter((r) => r.p < s).length; } while (!ok2(v));
        return QN(INTRO + tabT(rows) + "<br>Combien de sorties coûtent moins de " + M(s) + " € ?", v, "On garde les prix inférieurs à " + M(s) + " : " + rows.filter((r) => r.p < s).map((r) => r.n + " (" + r.p + " €)").join(", ") + ", soit " + M(v) + ".",
          { shownOk: true, ctx: "un-critere", guide: [GR("Nombre de sorties à moins de " + M(s) + " € ?", v, M(v) + ".")], traps: [TR(6 - v, "Ce sont celles qui coûtent " + s + " € ou plus."), TR(rows.filter((r) => r.p <= s).length, "« Moins de " + s + " € » : une sortie à " + s + " € exactement ne compte pas.")] }); },
      () => { let rows, t, L, v; do { rows = table(); t = pk([2, 2.5, 3]); L = rows.filter((r) => r.d < t); v = L.length ? Math.min(...L.map((r) => r.p)) : 0; } while (L.length < 2 || L.length > 5 || v === Math.min(...rows.map((r) => r.p)));
        return QN(INTRO + tabT(rows) + "<br>Parmi les sorties qui durent moins de " + M(N(t)) + " h, quel est le prix de la moins chère (en €) ?", v,
          "Sorties de moins de " + M(N(t)) + " h : " + L.map((r) => r.n + " (" + r.p + " €)").join(", ") + ". La moins chère coûte " + M(v) + " €.",
          { shownOk: true, ctx: "min-sous-critere", guide: [GR("Combien de sorties durent moins de " + M(N(t)) + " h ?", L.length, M(L.length) + "."), GR("Prix de la moins chère parmi elles ?", v, M(v) + " €.")], traps: [TR(Math.min(...rows.map((r) => r.p)), "C'est la moins chère de toutes ; il faut d'abord garder celles de moins de " + D(t) + " h."), TR(Math.max(...L.map((r) => r.p)), "C'est la plus chère du groupe.")] }); },
      () => { let rows, s, t, v; do { rows = table(); s = pk([15, 20, 25]); t = pk([2, 2.5, 3]); v = rows.filter((r) => r.p <= s && r.d >= t).length; } while (!ok2(v, 5));
        return QN(INTRO + tabT(rows) + "<br>Combien de sorties coûtent au plus " + M(s) + " € <b>et</b> durent au moins " + M(N(t)) + " h ?", v,
          "Les deux conditions à la fois : " + rows.filter((r) => r.p <= s && r.d >= t).map((r) => r.n).join(", ") + ", soit " + M(v) + ".",
          { shownOk: true, ctx: "deux-criteres", guide: [GR("Combien coûtent au plus " + M(s) + " € ?", rows.filter((r) => r.p <= s).length, M(rows.filter((r) => r.p <= s).length) + "."), GR("Parmi elles, combien durent au moins " + M(N(t)) + " h ?", v, M(v) + ".")], traps: [TR(rows.filter((r) => r.p <= s || r.d >= t).length, "« Et » : il faut les deux conditions en même temps."), TR(rows.filter((r) => r.p <= s).length, "Il faut aussi vérifier la durée.")] }); },
    ],
    2: [
      () => { let rows, k, e, v; do { rows = table(); k = pk([15, 20, 25]); e = pk([4, 5]); v = rows.filter((r) => r.k < k || r.e >= e).length; } while (!ok2(v) || v === rows.filter((r) => r.k < k).length);
        return QN(INTRO + tabT(rows) + "<br>Combien de sorties sont à moins de " + M(k) + " km <b>ou</b> ont une note d'au moins " + M(e) + " ? (une sortie qui vérifie les deux compte une fois)", v,
          "« Ou » : au moins une des deux conditions. " + rows.filter((r) => r.k < k || r.e >= e).map((r) => r.n).join(", ") + " : " + M(v) + ".",
          { shownOk: true, ctx: "ou", guide: [GR("Combien sont à moins de " + M(k) + " km ?", rows.filter((r) => r.k < k).length, M(rows.filter((r) => r.k < k).length) + "."), GR("Total avec celles qui ont une note d'au moins " + M(e) + " (sans compter deux fois) ?", v, M(v) + ".")], traps: [TR(rows.filter((r) => r.k < k && r.e >= e).length, "« Ou » : une seule des deux conditions suffit."), TR(rows.filter((r) => r.k < k).length + rows.filter((r) => r.e >= e).length, "Une sortie qui vérifie les deux ne compte qu'une fois.")] }); },
      () => { let rows, k, L, best; do { rows = table(); k = pk([20, 25, 30]); L = rows.filter((r) => r.k <= k); best = L.length ? Math.max(...L.map((r) => r.e)) : 0; } while (L.length < 2 || L.filter((r) => r.e === best).length !== 1);
        const w = L.find((r) => r.e === best), v = w.p;
        return QN(INTRO + tabT(rows) + "<br>La classe choisit, parmi les sorties à " + M(k) + " km au plus, celle qui a la meilleure note. Combien coûte-t-elle (en €) ?", v,
          "À " + M(k) + " km au plus : " + L.map((r) => r.n + " (note " + r.e + ")").join(", ") + ". La meilleure note est " + M(best) + " : " + w.n + ", " + M(v) + " €.",
          { shownOk: true, ctx: "choix", guide: [GR("Meilleure note parmi les sorties à " + M(k) + " km au plus ?", best, M(best) + "."), GR("Prix de cette sortie ?", v, M(v) + " €.")], traps: [TR(Math.min(...L.map((r) => r.p)), "On choisit la meilleure note, pas le prix le plus bas."), TR(best, "On demande le prix de la sortie choisie.")] }); },
      () => { let rows, t, L, v; do { rows = table(); t = pk([2, 2.5, 3]); L = rows.filter((r) => r.d > t); v = L.reduce((s, r) => s + r.p, 0); } while (!ok2(L.length));
        return QN(INTRO + tabT(rows) + "<br>Combien coûtent en tout les sorties qui durent plus de " + M(N(t)) + " h (en €) ?", v,
          "Plus de " + M(N(t)) + " h : " + L.map((r) => r.n + " (" + r.p + " €)").join(", ") + ". Total : " + M(L.map((r) => r.p).join(" + ") + " = " + v) + " €.",
          { shownOk: true, ctx: "total", guide: [GR("Combien de sorties durent plus de " + M(N(t)) + " h ?", L.length, M(L.length) + "."), GR("Total des prix ?", v, M(v) + " €.")], traps: [TR(rows.filter((r) => r.d >= t).reduce((s, r) => s + r.p, 0), "« Plus de " + D(t) + " h » : une durée de " + D(t) + " h exactement ne compte pas."), TR(rows.reduce((s, r) => s + r.p, 0), "On n'additionne que les sorties qui vérifient le critère.")] }); },
    ],
    3: [
      () => { let rows, s, k, e, v; do { rows = table(); s = pk([15, 20, 25]); k = pk([20, 30, 40]); e = pk([3, 4]); v = rows.filter((r) => r.p <= s && r.k <= k && r.e >= e).length; } while (v < 2);
        return QN(INTRO + tabT(rows) + "<br>Combien de sorties coûtent au plus " + M(s) + " €, sont à " + M(k) + " km au plus <b>et</b> ont une note d'au moins " + M(e) + " ?", v,
          "On filtre trois fois : " + rows.filter((r) => r.p <= s && r.k <= k && r.e >= e).map((r) => r.n).join(", ") + " : " + M(v) + ".",
          { shownOk: true, ctx: "trois-criteres", guide: [GR("Après le premier critère (prix), combien en reste-t-il ?", rows.filter((r) => r.p <= s).length, M(rows.filter((r) => r.p <= s).length) + "."), GR("Après les deux premiers (prix, distance) ?", rows.filter((r) => r.p <= s && r.k <= k).length, M(rows.filter((r) => r.p <= s && r.k <= k).length) + "."), GR("Avec les trois ?", v, M(v) + ".")],
            traps: [TR(rows.filter((r) => r.p <= s && r.k <= k).length, "Il reste à vérifier la note."), TR(rows.filter((r) => r.p <= s || r.k <= k || r.e >= e).length, "Les trois conditions doivent être vraies en même temps.")] }); },
      () => { let rows, B, t, L, v; do { rows = table(); t = pk([2, 2.5]); B = pk([30, 40, 50]); L = rows.filter((r) => r.d >= t).map((r) => r.p).sort((a, b) => a - b); v = 0; let s = 0; for (const p of L) if (s + p <= B) { s += p; v++; } } while (v < 2 || v === L.length);
        return QN(INTRO + tabT(rows) + "<br>Avec un budget de " + M(B) + " €, combien de sorties différentes durant au moins " + M(N(t)) + " h peut-on faire au maximum ?", v,
          "Sorties d'au moins " + M(N(t)) + " h, de la moins chère à la plus chère : " + M(L.join(" ; ")) + " €. On en prend le plus possible en commençant par les moins chères : " + M(v) + " (" + M(L.slice(0, v).join(" + ") + " = " + L.slice(0, v).reduce((a, b) => a + b, 0)) + " € ; une de plus dépasserait " + M(B) + " €).",
          { shownOk: true, ctx: "budget", guide: [GR("Combien de sorties durent au moins " + M(N(t)) + " h ?", L.length, M(L.length) + "."), GR("Nombre maximal dans le budget ?", v, M(v) + ".")], traps: [TR(L.length, "Toutes ne tiennent pas dans le budget de " + B + " € : additionne les prix."), TR(v - 1, "Commence par les moins chères : une de plus rentre.")] }); },
      () => { let rows, k, L, v; do { rows = table(); k = pk([20, 30, 40]); L = rows.filter((r) => r.k < k); v = L.length ? Math.max(...L.map((r) => r.p)) - Math.min(...L.map((r) => r.p)) : 0; } while (L.length < 3 || v < 2);
        return QN(INTRO + tabT(rows) + "<br>Parmi les sorties à moins de " + M(k) + " km, quel est l'écart de prix entre la plus chère et la moins chère (en €) ?", v,
          "Moins de " + M(k) + " km : " + L.map((r) => r.n + " (" + r.p + " €)").join(", ") + ". Écart : " + M(Math.max(...L.map((r) => r.p)) + " - " + Math.min(...L.map((r) => r.p)) + " = " + v) + " €.",
          { shownOk: true, ctx: "ecart", guide: [GR("Prix le plus élevé parmi elles ?", Math.max(...L.map((r) => r.p)), M(Math.max(...L.map((r) => r.p))) + " €."), GR("Écart ?", v, M(v) + " €.")], traps: [TR(Math.max(...rows.map((r) => r.p)) - Math.min(...rows.map((r) => r.p)), "On ne garde que les sorties à moins de " + k + " km."), TR(Math.max(...L.map((r) => r.p)), "C'est le prix le plus élevé ; retire le plus bas.")] }); },
    ],
  };

  // ======================= tabform5 : tableaux de valeurs et graphiques (5e.PF.11, 12, 14, 15) =======================
  /* formules sans f(x) : [grandeur, formule TeX, calcul, variable, unité] */
  const FORM = [
    () => { const a = pk([2.5, 3, 4, 6]), b = R.int(2, 9); return ["le prix à payer (en €) pour " + M("n") + " places, frais de réservation compris", "\\text{prix} = " + N(a) + " \\times n + " + b, (n) => a * n + b, "n", "€", (n) => a * (n + b), "On multiplie d'abord, puis on ajoute " + b + "."]; },
    () => { const b = R.int(4, 9); return ["le périmètre (en cm) d'un rectangle de largeur " + M("x") + " cm", "\\text{périmètre} = 2 \\times (x + " + b + ")", (x) => 2 * (x + b), "x", "cm", (x) => 2 * x + b, "Les parenthèses d'abord : " + M("x + " + b) + ", puis × 2."]; },
    () => { const t0 = R.int(15, 25), r = pk([2, 3]) /* 26.11 soir : avec 4 °C/h, 15 − 4 · 12 = −33 °C (un congélateur descend vers −18 à −24 °C) */; return ["la température (en °C) à l'intérieur d'un congélateur, " + M("t") + " heures après sa mise en marche" /* 26.11 (vraisemblance) : un liquide ne perd pas 4 °C par minute */, "\\text{température} = " + t0 + " - " + r + " \\times t", (t) => t0 - r * t, "t", "°C", (t) => (t0 - r) * t, "La multiplication " + M(r + " \\times t") + " passe avant la soustraction."]; },
    () => { const c = R.int(1, 5); return ["l'aire (en cm²) d'une figure formée d'un carré de côté " + M("x") + " cm et d'un rectangle de " + c + " cm²", "\\text{aire} = x \\times x + " + c, (x) => x * x + c, "x", "cm²", (x) => 2 * x + c, "\\(x \\times x\\), c'est \\(x\\) fois \\(x\\) (le carré), pas 2 fois \\(x\\)."]; },
  ];
  /* 07.12 (testeur collège FR, 3e ronde, n° 3 : corrigé « Parenthèses et multiplications d'abord : = 20 ») : la formule avec la
     valeur remplacée, puis le résultat (« 4 \times 4 + 4 = 20 »). */
  const subF = (f, x, xv, v) => { const rhs = f.split(" = ").slice(1).join(" = "); return M(rhs.replace(new RegExp("(?<![a-zA-Z\\\\])" + x + "(?![a-zA-Z])", "g"), String(xv)) + " = " + N(v)); };
  const TF = {
    1: [
      () => { const [g, f, h, x, , w, wm] = pk(FORM)(), xv = R.int(3, 12), v = rnd(h(xv), 6);
        return QN("La formule " + M(f) + " donne " + g + ". Calcule cette grandeur pour " + M(x + " = " + xv) + ".", v,
          "On remplace " + M(x) + " par " + M(xv) + " et on calcule en respectant les priorités : " + subF(f, x, xv, v) + ".",
          { ctx: "formule-valeur", guide: [GR("Résultat pour " + M(x + " = " + xv) + " ?", v, M(N(v)) + ".")], traps: [TR(rnd(w(xv), 6), wm), TR(rnd(h(xv + 1), 6), "Remplace " + x + " par " + xv + " exactement.")] }); },
      () => { const [g, f, h, x, , w, wm] = pk(FORM)(), xs = [1, 2, 3, R.int(5, 10)], ys = xs.map((t) => rnd(h(t), 6)), k = R.int(0, 3), v = ys[k];
        return QN("La formule " + M(f) + " donne " + g + ". Complète le tableau de valeurs : quel nombre remplace « ? »<br>" + M("\\begin{array}{c|cccc} " + x + " & " + xs.join(" & ") + " \\\\ \\hline \\text{valeur} & " + ys.map((y, i) => (i === k ? "?" : N(y))).join(" & ") + " \\end{array}"), v,
          "Pour " + M(x + " = " + xs[k]) + ", la formule donne " + M(N(v)) + ".",
          { ctx: "tableau-formule", guide: [GR("Valeur pour " + M(x + " = " + xs[k]) + " ?", v, M(N(v)) + ".")], traps: [TR(rnd(w(xs[k]), 6), wm), TR(rnd(h(xs[k] + 1), 6), "Prends la valeur de " + x + " de la colonne du « ? ».")] }); },
      () => { const pas = pk([1, 2]), xs = [1, 2, 3, 4, 5, 6].map((t) => t * pas) /* 26.11 soir : le pas était tiré pour chaque colonne (n = 1, 4, 6, 8, 5, 6 : colonnes en désordre et répétées) */, mult = R.int(3, 9), add = R.int(0, 9), ys = xs.map((t) => mult * t + add), k = R.int(1, 5), y = ys[k], v = xs[k];
        return QN("Le tableau donne la masse (en g) d'un sac selon le nombre " + M("n") + " de billes qu'il contient :<br>" + M("\\begin{array}{c|cccccc} n & " + xs.join(" & ") + " \\\\ \\hline \\text{masse (g)} & " + ys.join(" & ") + " \\end{array}") + "<br>Combien de billes contient un sac de " + M(y) + " g ?", v,
          "On cherche " + M(y) + " dans la ligne des masses, puis on lit le nombre de billes au-dessus : " + M(v) + ".",
          { ctx: "lecture-inverse", guide: [GR("Nombre de billes au-dessus de " + M(y) + " g ?", v, M(v) + ".")], traps: [TR(y, "C'est la masse ; on lit le nombre de billes, dans la première ligne."), TR(xs[k - 1], "Regarde la colonne de " + y + " g exactement.")] }); },
    ],
    2: [
      () => { const [g, f, h, x, , w, wm] = pk(FORM.slice(1))(), xv = R.int(3, 9), v = rnd(h(xv), 6);
        return QN("La formule " + M(f) + " donne " + g + ". Calcule-la pour " + M(x + " = " + xv) + " (attention aux priorités).", v,
          "On remplace " + M(x) + " par " + M(xv) + ", puis " + (/\(/.test(f) ? "les parenthèses d'abord" : "la multiplication d'abord") + " : " + subF(f, x, xv, v) + ".",
          { ctx: "deux-etapes", guide: [GR("Résultat ?", v, M(N(v)) + ".")], traps: [TR(rnd(w(xv), 6), wm), TR(rnd(h(xv + 1), 6), "Remplace " + x + " par " + xv + " exactement.")] }); },
      () => { const a = R.int(2, 9), b = R.int(2, 15), xs = [1, 2, 3, 4], ys = xs.map((t) => a * t + b);
        return QN("Ce tableau a été fait avec la formule " + M("y = " + a + " \\times x + \\ldots") + " :<br>" + M("\\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\\\ \\hline y & " + ys.join(" & ") + " \\end{array}") + "<br>Quel nombre manque dans la formule ?", b,
          "Pour " + M("x = 1") + " : " + M(a + " \\times 1 = " + a) + " et " + M("y = " + ys[0]) + " : il manque " + M(ys[0] + " - " + a + " = " + b) + ". Vérification avec " + M("x = 2") + " : " + M(a + " \\times 2 + " + b + " = " + ys[1]) + ".",
          { ctx: "retrouver-nombre", guide: [GR(M(a + " \\times 1") + " ?", a, M(a) + "."), GR("Nombre manquant ?", b, M(b) + ".")], traps: [TR(ys[0], "C'est \\(y\\) pour \\(x = 1\\) ; retire " + M(a + " \\times 1") + "."), TR(ys[1] - ys[0], "C'est l'écart entre deux valeurs (le " + a + " de la formule).")] }); },
      () => { const a = pk([0.5, 1, 2]), b = R.int(-2, 4), xs0 = [-4, -2, 0, 2, 4], k = pk([-3, -1, 1, 3, 5].filter((t) => a * t + b === Math.round(a * t + b) && Math.abs(a * t + b) <= 8)), v = a * k + b, f = (t) => a * t + b;
        if (k === undefined || v === 0) return null;
        return QN("Le graphique montre comment une grandeur " + M("y") + " dépend d'une grandeur " + M("x") + ". Lis la valeur de " + M("y") + " pour " + M("x = " + N(k)) + ".", v,
          "On part de " + M(N(k)) + " sur l'axe horizontal, on monte (ou on descend) jusqu'à la droite, puis on lit sur l'axe vertical : " + M(N(v)) + ".",
          { ctx: "graphique-lecture", fig: FIG.plot([{ f }], xs0.map((t) => [t, f(t), ""]).filter((p) => Math.abs(p[1]) <= 8), { numbers: true, xr: [-6, 6], yr: [-6, 8], maxH: 300, label: "graphique" }),
            guide: [GR("Valeur lue de " + M("y") + " ?", v, M(N(v)) + ".")], traps: [TR(k, "C'est la valeur de x ; on lit y sur l'axe vertical."), TR(rnd(v + a * 2, 6), "Pars bien de " + M("x = " + D(k)) + ".")] }); },
    ],
    3: [
      () => { const pa = pk([2, 3, 4]), pb = pa + pk([1, 2, 3]), fix = (pb - pa) * R.int(3, 9), v = fix / (pb - pa);
        return QN("Une piscine propose deux tarifs : tarif A, " + M(fix) + " € d'abonnement puis " + M(pa) + " € par entrée ; tarif B, " + M(pb) + " € par entrée sans abonnement. Pour combien d'entrées les deux tarifs coûtent-ils la même somme ?", v,
          "Tarif A : " + M(fix + " + " + pa + " \\times n") + " ; tarif B : " + M(pb + " \\times n") + ". Chaque entrée coûte " + M(pb - pa) + " € de plus en B ; l'abonnement est rattrapé après " + M(fix + " \\div " + (pb - pa) + " = " + v) + " entrées (" + M(pb * v) + " € des deux côtés).",
          { ctx: "deux-tarifs", guide: [GR("Écart de prix par entrée ?", pb - pa, M(pb - pa) + " €."), GR("Nombre d'entrées ?", v, M(v) + ".")], traps: [TR(fix / pa, "L'abonnement se rattrape avec l'écart par entrée (" + (pb - pa) + " €)."), TR(fix / pb, "Compare les deux tarifs : divise par l'écart " + (pb - pa) + " €.")] }); },
      () => { const h = R.int(-2, 2), m = pk([1, 2, 3]), k = R.int(-3, 1), f = (t) => (t - h) ** 2 + k, y = m * m + k, v = [h - m, h + m];
        if (y === h + m || y === h - m) return null;
        return QSet("Le graphique montre comment une grandeur " + M("y") + " dépend de " + M("x") + ". Pour quelles valeurs de " + M("x") + " la grandeur " + M("y") + " vaut-elle " + M(y) + " ? (sépare par « ; »)", v,
          "On trace la droite horizontale à la hauteur " + M(y) + " : elle coupe la courbe en deux points, d'abscisses " + M(h - m) + " et " + M(h + m) + ".",
          { ctx: "graphique-valeurs", fig: FIG.plot([{ f }, { f: () => y, cls: "f-line", dash: true }], [], { numbers: true, xr: [-6, 6], yr: [Math.min(-2, k - 1), 9], maxH: 300, label: "courbe" }),
            guide: [GR("En combien de points la droite " + M("y = " + y) + " coupe-t-elle la courbe ?", 2, "En deux points."), GSet("Valeurs de " + M("x") + " ?", v, M((h - m) + " \\,;\\, " + (h + m)) + ".")],
            traps: [TSt([h + m], "Il y a un second point, de l'autre côté."), TSt([y], "On cherche des valeurs de x (axe horizontal).")] }); },
      () => { const a = pk([1.5, 2.5, 3, 4]), b = R.int(2, 12), x1 = R.int(2, 6), x2 = x1 + R.int(2, 6), v = rnd(a * (x2 - x1), 6);
        return QN("Avec la formule " + M("\\text{coût} = " + N(a) + " \\times n + " + b) + " (en €), de combien le coût augmente-t-il quand " + M("n") + " passe de " + M(x1) + " à " + M(x2) + " (en €) ?", v,
          "Coût pour " + M(x1) + " : " + M(N(rnd(a * x1 + b, 6))) + " € ; pour " + M(x2) + " : " + M(N(rnd(a * x2 + b, 6))) + " €. Augmentation : " + M(N(v)) + " € (" + M(N(a) + " \\times " + (x2 - x1)) + " : le " + M(b) + " ne change pas).",
          { ctx: "variation", guide: [GR("Coût pour " + M("n = " + x1) + " ?", rnd(a * x1 + b, 6), M(N(rnd(a * x1 + b, 6))) + " €."), GR("Coût pour " + M("n = " + x2) + " ?", rnd(a * x2 + b, 6), M(N(rnd(a * x2 + b, 6))) + " €."), GR("Augmentation ?", v, M(N(v)) + " €.")], traps: [TR(rnd(a * x2 + b, 6), "C'est le coût pour " + x2 + " ; on demande l'augmentation."), TR(rnd(v + b, 6), "Les " + b + " € fixes sont payés dans les deux cas : ils ne comptent pas dans l'augmentation.")] }); },
    ],
  };

  // ======================= hauteurs5 : hauteurs d'un triangle (5e.EG.29–31) =======================
  const HA = {
    1: [
      () => { const b = dec(3, 14), h = dec(2, 10), v = rnd((b * h) / 2, 6);
        return QN("Dans le triangle " + M("ABC") + ", " + M("BC = ") + cm(b) + " et la hauteur issue de " + M("A") + " mesure " + cm(h) + ". Calcule l'aire du triangle (en cm²).", v,
          M("\\mathcal{A} = \\text{base} \\times \\text{hauteur} \\div 2 = " + N(b) + " \\times " + N(h) + " \\div 2 = " + N(v)) + " cm².",
          { ctx: "aire", fig: GF.triH(b, h, { lb: N(b).replace("{,}", ",") + " cm", lh: N(h).replace("{,}", ",") + " cm" }), guide: [GR(M(N(b) + " \\times " + N(h)) + " ?", rnd(b * h, 6), M(N(rnd(b * h, 6)))), GR("Aire ?", v, M(N(v)) + " cm².")], traps: [TR(rnd(b * h, 6), "N'oublie pas de diviser par 2."), TR(rnd(b + h, 6), "L'aire est un produit, pas une somme.")] }); },
      () => { const b = R.int(4, 16), h = R.int(3, 12), A = (b * h) / 2;
        return QN("Un triangle a une aire de " + M(N(A)) + " cm². Le côté " + M("[BC]") + " mesure " + cm(b) + ". Quelle est la hauteur relative à ce côté (en cm) ?", h,
          M("\\text{base} \\times \\text{hauteur} = 2 \\times " + N(A) + " = " + b * h) + ", donc " + M("\\text{hauteur} = " + b * h + " \\div " + b + " = " + h) + " cm.",
          { ctx: "hauteur-depuis-aire", fig: GF.triH(b, 0.62 * b, { lb: b + " cm", lh: "?" }) /* hauteur dessinée sans rapport avec la réponse */, guide: [GR(M("2 \\times \\text{aire}") + " ?", b * h, M(b * h) + "."), GR("Hauteur ?", h, M(h) + " cm.")], traps: [TR(rnd(A / b, 6), "Aire = base × hauteur ÷ 2 : multiplie d'abord l'aire par 2."), TR(rnd(2 * A * b, 6), "On divise par la base.")] }); },
      () => { const a = R.int(3, 14), b = R.int(3, 14), v = (a * b) / 2;
        return QN("Le triangle " + M("ABC") + " est rectangle en " + M("A") + ", avec " + M("AB = ") + cm(a) + " et " + M("AC = ") + cm(b) + ". Calcule son aire (en cm²).", v,
          "Dans un triangle rectangle, chaque côté de l'angle droit est une hauteur relative à l'autre : " + M("\\mathcal{A} = " + a + " \\times " + b + " \\div 2 = " + N(v)) + " cm².",
          { ctx: "rectangle-hauteurs", fig: GF.rightTri(a, b, { la: a + " cm", lb: b + " cm", names: ["A", "B", "C"] }), guide: [GR("Hauteur relative à " + M("[AC]") + " ?", a, M("AB = " + a) + " cm."), GR("Aire ?", v, M(N(v)) + " cm².")], traps: [TR(a * b, "N'oublie pas de diviser par 2."), TR(rnd((a + b) / 2, 6), "Base × hauteur : on multiplie.")] }); },
    ],
    2: [
      () => { /* triangles réels [AB, hauteur issue de C, BC, hauteur issue de A] (côtés et aires entiers) */
        const [c, hc, a, v] = pk([[6, 4, 5, 4.8], [12, 8, 10, 9.6], [18, 12, 15, 14.4], [14, 24, 25, 13.44], [14, 12, 15, 11.2], [15, 5.6, 20, 4.2], [15, 5.6, 7, 12], [10, 16.8, 21, 8], [21, 8, 10, 16.8]]), A = rnd((c * hc) / 2, 6);
        return QN("Dans le triangle " + M("ABC") + ", " + M("AB = ") + cm(c) + " et la hauteur issue de " + M("C") + " mesure " + cm(hc) + ". De plus " + M("BC = ") + cm(a) + ". Quelle est la longueur de la hauteur issue de " + M("A") + " (en cm) ?", v,
          "L'aire se calcule avec n'importe quelle base et sa hauteur : " + M(N(c) + " \\times " + N(hc) + " \\div 2 = " + N(A)) + " cm². Avec la base " + M("[BC]") + " : " + M("\\text{hauteur} = 2 \\times " + N(A) + " \\div " + a + " = " + N(v)) + " cm.",
          { ctx: "deux-hauteurs", guide: [GR("Aire du triangle ?", A, M(N(A)) + " cm²."), GR("Hauteur issue de " + M("A") + " ?", v, M(N(v)) + " cm.")], traps: [TR(hc, "Chaque hauteur dépend de son côté : l'aire est la même, pas la hauteur."), TR(rnd(A / a, 6), "Aire = base × hauteur ÷ 2 : hauteur = 2 × aire ÷ base.")] }); },
      () => { const B = R.int(25, 80), v = 90 - B;
        return QN("Dans le triangle " + M("ABC") + ", " + AG("ABC") + " = " + dg(B) + ". La hauteur issue de " + M("A") + " coupe " + M("[BC]") + " en " + M("H") + ". Combien mesure " + AG("BAH") + " (en degrés) ?", v,
          "La hauteur est perpendiculaire à " + M("(BC)") + " : le triangle " + M("ABH") + " est rectangle en " + M("H") + ". " + AG("BAH") + " = " + M("180 - 90 - " + B + " = " + v) + "°.",
          { ctx: "angle-hauteur", fig: GF.footH(B, B + "°", "?"), guide: [GR("Angle " + AG("AHB") + " ?", 90, "90° : la hauteur est perpendiculaire au côté."), GR(AG("BAH") + " ?", v, M(v) + "°.")], traps: [TR(180 - B, "Le triangle ABH a aussi un angle droit en H."), TR(B, "Ce n'est pas l'angle en B.")] }); },
      () => { const b = R.int(3, 10), h = R.int(3, 9), out = R.int(1, 4), v = (b * h) / 2;
        return QN("Le triangle " + M("ABC") + " a un angle obtus en " + M("B") + ", et la hauteur issue de " + M("A") + " tombe sur le prolongement de " + M("[BC]") + ", en " + M("H") + ", à " + cm(out) + " de " + M("B") + ". On a " + M("BC = ") + cm(b) + " et " + M("AH = ") + cm(h) + ". Calcule l'aire du triangle " + M("ABC") + " (en cm²).", v,
          "La formule reste la même, avec la base " + M("[BC]") + " et la hauteur " + M("[AH]") + " (à l'extérieur du triangle) : " + M(b + " \\times " + h + " \\div 2 = " + N(v)) + " cm². La distance " + M("BH") + " ne sert pas.",
          { ctx: "obtus", guide: [GR("Base ?", b, M(b) + " cm."), GR("Aire ?", v, M(N(v)) + " cm².")], traps: [TR(((b + out) * h) / 2, "C'est l'aire du triangle AHC ; la base de ABC est [BC] seulement."), TR(b * h, "N'oublie pas de diviser par 2.")] }); },
    ],
    3: [
      () => { const [a, b, c] = pk([[6, 8, 10], [3, 4, 5], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), v = (a * b) / c; /* 26.11 (recalcul) : valeur exacte (r6 refusait la fraction exacte) */ const gd = ((u, w) => { while (w) [u, w] = [w, u % w]; return u; })(a * b, c), vT = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6 ? N(v) : "\\frac{" + (a * b) / gd + "}{" + c / gd + "} \\approx " + N(Math.round(v * 100) / 100);
        return QN("Le triangle " + M("ABC") + " est rectangle en " + M("A") + ", avec " + M("AB = ") + cm(a) + ", " + M("AC = ") + cm(b) + " et " + M("BC = ") + cm(c) + ". Calcule la hauteur issue de " + M("A") + " (en cm).", v,
          "Aire avec les côtés de l'angle droit : " + M(a + " \\times " + b + " \\div 2 = " + N((a * b) / 2)) + " cm². Avec la base " + M("[BC]") + " : " + M("\\text{hauteur} = 2 \\times " + N((a * b) / 2) + " \\div " + c + " = " + vT) + " cm.",
          { ctx: "hauteur-hypotenuse", guide: [GR("Aire ?", (a * b) / 2, M(N((a * b) / 2)) + " cm²."), GR("Hauteur issue de " + M("A") + " ?", v, M(vT) + " cm.")], traps: [TR(rnd((a + b) / 2, 6), "Calcule l'aire de deux façons."), TR(rnd((a * b) / 2 / c, 6), "Hauteur = 2 × aire ÷ base.")] }); },
      () => { const C = R.int(30, 80), B = R.int(30, 80); if (B + C >= 170) return null; const v = 90 - C;
        return QN("Le triangle " + M("ABC") + " a ses trois angles aigus : " + AG("ABC") + " = " + dg(B) + " et " + AG("ACB") + " = " + dg(C) + ". Ses trois hauteurs se coupent en un même point " + M("H") + " (l'orthocentre). La hauteur issue de " + M("B") + " coupe " + M("[AC]") + " en " + M("K") + ". Combien mesure " + AG("HBC") + " (en degrés) ?", v,
          M("H") + " est sur la hauteur " + M("[BK]") + ", perpendiculaire à " + M("(AC)") + ". Dans le triangle " + M("BKC") + " rectangle en " + M("K") + " : " + AG("KBC") + " = " + M("180 - 90 - " + C + " = " + v) + "°, et " + AG("HBC") + " = " + AG("KBC") + ".",
          { ctx: "orthocentre", guide: [GR("Angle " + AG("BKC") + " ?", 90, "90°."), GR(AG("HBC") + " ?", v, M(v) + "°.")], traps: [TR(90 - B, "La hauteur issue de B est perpendiculaire à (AC) : utilise l'angle en C."), TR(180 - B - C, "C'est l'angle en A.")] }); },
      () => { const m = R.int(3, 9), h = R.int(4, 12), v = (m * h) / 2;
        return QN("Le triangle " + M("ABC") + " est isocèle en " + M("A") + ", avec " + M("BC = ") + cm(2 * m) + " et la hauteur " + M("AH = ") + cm(h) + " (" + M("H") + " sur " + M("[BC]") + "). Dans un triangle isocèle, cette hauteur coupe la base en son milieu. Calcule l'aire du triangle " + M("ABH") + " (en cm²).", v,
          M("H") + " est le milieu de " + M("[BC]") + " : " + M("BH = " + m) + " cm. " + M("ABH") + " est rectangle en " + M("H") + " : " + M(m + " \\times " + h + " \\div 2 = " + N(v)) + " cm², la moitié de l'aire de " + M("ABC") + ".",
          { ctx: "isocele-moitie", guide: [GR(M("BH") + " ?", m, M(m) + " cm."), GR("Aire de " + M("ABH") + " ?", v, M(N(v)) + " cm².")], traps: [TR(m * h, "C'est l'aire de ABC tout entier ; ABH en est la moitié."), TR((m * h) / 4, "BH = " + m + " : l'aire de ABH vaut BH × AH ÷ 2.")] }); },
    ],
  };

  /* 26.11 soir (agent defisfr) : les 5 défis tirés au hasard avec 3 ou 4 contextes chacun (tag ctx) ; avant : hauteurs5
     (2 énoncés), tabform5 (4), cercle6, bissec6 et filtre6 (un seul contexte). Recalcul : tests/recalc_oracles_fr.js. */
  const PR = (ctx, q, parts, hints, sol) => ({ ctx, q, hints, sol, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value: rnd(value) }, round ? { round } : {}) })) });
  const rdv = (v, s) => rnd(Math.round(rnd(v / s, 9)) * s, 9);
  const nett = (v, s) => Math.abs((Math.abs(rnd(v / s, 9)) % 1) - 0.5) > 0.02;
  const eqa = (v) => (Number.isInteger(rnd(v * 10, 6)) ? " = " + N(rnd(v, 4)) : " \\approx " + N(rdv(v, 0.1))); /* valeur exacte au dixième, ou arrondie */
  const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26]];
  const PROBS = {
    cercle6: [() => {
      const cx = pk(["deux-cercles", "chevre", "piste", "antenne"]);
      if (cx === "deux-cercles") {
        let r, s, d; do { r = R.int(3, 8); s = R.int(3, 8); d = R.int(Math.abs(r - s) + 1, r + s - 1); } while (d < 3);
        const meme = r === s;
        return PR(cx, "Le cercle de centre A a pour rayon " + r + " cm, le cercle de centre B a pour rayon " + s + " cm, et AB = " + d + " cm. Les deux cercles se coupent en M et N.",
          [["a) Longueur AM (cm)", r], ["b) Périmètre du triangle AMB (cm)", d + r + s], ["c) Périmètre du quadrilatère AMBN (cm)", 2 * (r + s)]],
          ["M est sur les deux cercles : AM est un rayon du premier, BM un rayon du second.", "AMBN a quatre côtés : AM, MB, BN et NA ([AB] est une diagonale)."],
          "a) " + r + " cm (rayon) ; b) " + M(d + " + " + r + " + " + s + " = " + (d + r + s)) + " cm ; c) " + M(r + " + " + s + " + " + s + " + " + r + " = " + 2 * (r + s)) + " cm" + (meme ? " (c'est un losange)" : "") + ".");
      }
      if (cx === "chevre") {
        const r = R.int(3, 9), dd = r + R.int(2, 8), x = R.int(1, 4), [animal, ferme] = pk([["chèvre", "Dans une ferme du Périgord"], ["chèvre", "Dans un pré des Vosges"], ["brebis", "Dans un alpage de Savoie"], ["chèvre", "Dans un jardin de Provence"]]);
        return PR(cx, ferme + ", une " + animal + " est attachée à un piquet P par une corde de " + r + " m : elle peut brouter tous les points situés à " + r + " m ou moins de P (un disque). Un pommier est à " + dd + " m du piquet.",
          [["a) Diamètre de la zone où elle peut brouter (m)", 2 * r], ["b) Distance entre le pommier et le bord de cette zone (m)", dd - r], ["c) On rallonge la corde de " + x + " m. Nouveau diamètre de la zone (m)", 2 * (r + x)]],
          ["La zone broutée est un disque de centre P et de rayon " + r + " m.", "Le bord de la zone le plus proche du pommier est sur le segment [P pommier], à " + r + " m de P."],
          "a) " + M("2 \\times " + r + " = " + 2 * r) + " m ; b) " + M(dd + " - " + r + " = " + (dd - r)) + " m ; c) rayon " + (r + x) + " m, diamètre " + M(2 * (r + x)) + " m.");
      }
      if (cx === "piste") {
        let a, r1, r2; do { a = R.int(3, 15); r1 = R.int(2, 9); r2 = R.int(2, 9); } while (r1 === r2 || a <= r1);
        const T0 = a + r1, b = T0 + r2, lieu = pk(["le long du canal du Midi", "au bord de la Loire", "sur l'ancienne voie ferrée du Morvan", "le long du lac d'Annecy"]);
        return PR(cx, "Une piste cyclable rectiligne " + lieu + " est graduée en kilomètres. La borne A est au km " + a + " et la borne B au km " + b + ". Une fontaine est sur la piste, à " + r1 + " km de A et à " + r2 + " km de B.",
          [["a) Distance AB (km)", b - a], ["b) Au kilomètre combien se trouve la fontaine ?", T0], ["c) Un autre point de la piste est aussi à " + r1 + " km de A : à quel kilomètre ?", a - r1]],
          ["Sur une droite, deux points sont à " + r1 + " km de A : un de chaque côté.", "Cherche celui qui est aussi à " + r2 + " km de B."],
          "a) " + M(b + " - " + a + " = " + (b - a)) + " km ; b) à " + r1 + " km de A : km " + (a - r1) + " ou km " + T0 + " ; à " + r2 + " km de B : km " + T0 + " ou km " + (b + r2) + ". La fontaine est au km " + T0 + " ; c) km " + M(a + " - " + r1 + " = " + (a - r1)) + ".");
      }
      const r = R.int(8, 20); let ds; do { ds = [r, ...Array.from({ length: 4 }, () => R.int(2 * r - 2 * r + 3, r + 9) + pk([0, 0.5]))]; } while (new Set(ds).size < 5 || ds.filter((x) => x <= r).length < 2 || ds.filter((x) => x <= r).length > 4);
      ds = ds.sort(() => R.rand() - 0.5); const nom = ["Saint-Jean", "Lavaur", "Montfort", "Beaulieu", "Villeneuve"], cov = ds.filter((x) => x <= r).length, mx = Math.max(...ds);
      return PR(cx, "Une antenne relais couvre tous les points situés à " + r + " km ou moins d'elle (un disque). Voici les distances de cinq villages à l'antenne : " + ds.map((x, i) => nom[i] + " " + D(x) + " km").join(", ") + ".",
        [["a) Nombre de villages couverts", cov], ["b) De combien de km faut-il augmenter la portée pour couvrir les cinq villages ?", mx - r], ["c) Diamètre de la zone couverte (km)", 2 * r]],
        ["Un village est couvert si sa distance à l'antenne est inférieure ou égale à " + r + " km.", "Un village à exactement " + r + " km est sur le cercle : il est couvert."],
        "a) Villages à " + r + " km au plus : " + ds.filter((x) => x <= r).map(D).join(" ; ") + ", soit " + cov + " villages ; b) le plus loin est à " + D(mx) + " km : " + M(N(mx) + " - " + r + " = " + N(rnd(mx - r))) + " km ; c) " + M("2 \\times " + r + " = " + 2 * r) + " km.");
    }],
    bissec6: [() => {
      const cx = pk(["adjacents", "plat", "triangle", "tarte"]);
      /* 13.12 (commentaire de l'auteur bissec6-4-57798l : « chapeaux sur les angles ? ») : notation française des angles,
         \\widehat{xOy} dans l'énoncé, les parties et le corrigé (les indices restent en texte simple) */
      const W = (t) => String(t).replace(/\b(xOy|yOt|uOy|yOv|uOv|yOz|xOz|BAD|ADB)\b/g, (m) => "\\(\\widehat{" + m + "}\\)"),
        PRh = (c, t, parts, hints, sol) => PR(c, W(t), parts.map(([l, v]) => [W(l), v]), hints, W(sol));
      if (cx === "adjacents") {
        let a, b; do { a = 2 * R.int(15, 60); b = 2 * R.int(12, 45); } while (a === b || a + b >= 180);
        return PRh(cx, "Les angles xOy = " + a + "° et yOt = " + b + "° ont le même sommet O et le côté [Oy) en commun, l'un de chaque côté de [Oy). [Ou) est la bissectrice de xOy et [Ov) celle de yOt.",
          [["a) Angle uOy (°)", a / 2], ["b) Angle yOv (°)", b / 2], ["c) Angle uOv (°)", (a + b) / 2]],
          ["Chaque bissectrice partage son angle en deux angles égaux.", "uOv = uOy + yOv."], "a) " + M(a + " \\div 2 = " + a / 2) + "° ; b) " + M(b + " \\div 2 = " + b / 2) + "° ; c) " + M(a / 2 + " + " + b / 2 + " = " + (a + b) / 2) + "°.");
      }
      if (cx === "plat") {
        let a; do a = 2 * R.int(12, 78); while (a === 90);
        return PRh(cx, "Les angles xOy et yOz ont le côté [Oy) en commun, et [Ox) et [Oz) sont dans le prolongement l'une de l'autre (angle plat xOz). xOy = " + a + "°. [Ou) est la bissectrice de xOy et [Ov) celle de yOz.",
          [["a) Angle yOz (°)", 180 - a], ["b) Angle uOy (°)", a / 2], ["c) Angle uOv (°)", 90]],
          ["Un angle plat mesure 180°.", "uOv = moitié de xOy + moitié de yOz = moitié de 180°."],
          "a) " + M("180 - " + a + " = " + (180 - a)) + "° ; b) " + M(a + " \\div 2 = " + a / 2) + "° ; c) " + M(a / 2 + " + " + (180 - a) / 2 + " = 90") + "° : les deux bissectrices sont perpendiculaires.");
      }
      if (cx === "triangle") {
        let A, B; do { A = 2 * R.int(15, 50); B = R.int(25, 85); } while (A + B >= 165);
        return PRh(cx, "Dans le triangle ABC, l'angle Â mesure " + A + "° et l'angle B̂ mesure " + B + "°. La bissectrice de l'angle Â coupe le côté [BC] en D.",
          [["a) Angle Ĉ (°)", 180 - A - B], ["b) Angle BAD (°)", A / 2], ["c) Angle ADB (°)", 180 - B - A / 2]],
          ["La somme des angles d'un triangle vaut 180°.", "Dans le triangle ABD : B̂, BAD et ADB."],
          "a) " + M("180 - " + A + " - " + B + " = " + (180 - A - B)) + "° ; b) " + M(A + " \\div 2 = " + A / 2) + "° ; c) dans ABD : " + M("180 - " + B + " - " + A / 2 + " = " + (180 - B - A / 2)) + "°.");
      }
      const a = pk([40, 48, 60, 72, 80, 96, 120]) /* 13.12 (tests/separation, page complète) : 90 retiré (360 ÷ 22,5 hors programme en 6e) ; « angle au centre » retiré */, qui = pk(["tarte aux pommes", "pizza", "galette des rois", "quiche lorraine"]);
      return PR(cx, "Pour un goûter, on coupe dans une " + qui + " ronde une part dont l'angle mesure " + a + "° (le sommet de l'angle est au centre). On partage cette part en deux selon la bissectrice de son angle, puis on partage encore chaque morceau en deux selon sa bissectrice.",
        [["a) Angle d'un morceau après le premier partage (°)", a / 2], ["b) Angle d'un petit morceau à la fin (°)", a / 4], ["c) Combien de petits morceaux de cette taille faudrait-il pour faire toute la " + qui.split(" ")[0] + " ?", 1440 / a]],
        ["La bissectrice partage un angle en deux angles égaux.", "Un tour complet mesure 360°."],
        "a) " + M(a + " \\div 2 = " + N(a / 2)) + "° ; b) " + M(N(a / 2) + " \\div 2 = " + N(a / 4)) + "° ; c) " + M("360 \\div " + N(a / 4) + " = " + 1440 / a) + ".");
    }],
    filtre6: [() => {
      const cx = pk(["sorties", "smartphones", "campings"]), sh = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const tab = (H, rows) => M("\\begin{array}{l|c|c|c|c} " + H.map((h) => "\\text{" + h + "}").join(" & ") + " \\\\ \\hline " + rows.map((r) => "\\text{" + r[0] + "} & " + r.slice(1).map(N).join(" & ")).join(" \\\\ ") + " \\end{array}");
      if (cx === "sorties") {
        let rows, s, L; do { rows = sh(SORTIES.slice()).slice(0, 6).map((n) => [n, R.int(4, 30), pk([1, 1.5, 2, 2.5, 3, 3.5, 4]), R.int(5, 60), R.int(2, 5)]); s = pk([12, 15, 18, 20, 25]); L = rows.filter((r) => r[1] <= s); } while (L.length < 2 || L.length > 5);
        const best = Math.max(...L.map((r) => r[4])), tot = rows.reduce((t, r) => t + r[1], 0);
        return PR(cx, INTRO + tab(["Sortie", "Prix (€)", "Durée (h)", "Dist. (km)", "Note"], rows),
          [["a) Nombre de sorties à " + s + " € au plus", L.length], ["b) Meilleure note parmi les sorties à " + s + " € au plus", best], ["c) Prix total de toutes les sorties du tableau (€)", tot]],
          ["Filtre d'abord par le prix (« au plus " + s + " € » : le prix de " + s + " € est compris).", "Additionne tous les prix pour c)."], "a) " + L.map((r) => r[0] + " (" + r[1] + " €)").join(", ") + ", soit " + L.length + " ; b) " + best + " ; c) " + tot + " €.");
      }
      if (cx === "smartphones") {
        const MOD = ["Alto", "Brio", "Cosmo", "Delta", "Éclat", "Furio", "Gamma", "Hélio"];
        let rows, s, h, L; do { rows = sh(MOD.slice()).slice(0, 6).map((n) => [n, 10 * R.int(15, 80), R.int(14, 40), pk([64, 128, 256]), R.int(2, 5)]); s = 10 * R.int(35, 60); h = R.int(20, 30); L = rows.filter((r) => r[1] < s && r[2] >= h); } while (L.length < 1 || L.length > 4);
        const four = rows.filter((r) => r[4] >= 4); if (!four.length) rows[0][4] = 4;
        const F4 = rows.filter((r) => r[4] >= 4), cheap = Math.min(...F4.map((r) => r[1])), ec = Math.max(...rows.map((r) => r[1])) - Math.min(...rows.map((r) => r[1]));
        return PR(cx, "Un site compare six smartphones (note des clients sur 5) :<br>" + tab(["Modèle", "Prix (€)", "Autonomie (h)", "Mémoire (Go)", "Note"], rows),
          [["a) Nombre de modèles à moins de " + s + " € ET avec au moins " + h + " h d'autonomie", L.length], ["b) Prix du moins cher des modèles notés 4 ou plus (€)", cheap], ["c) Écart de prix entre le plus cher et le moins cher des six (€)", ec]],
          ["Deux critères à la fois : un modèle doit vérifier les deux.", "« Moins de " + s + " € » : le prix de " + s + " € est exclu ; « au moins " + h + " h » : la durée de " + h + " h est comprise."], "a) " + (L.map((r) => r[0]).join(", ") || "aucun") + ", soit " + L.length + " ; b) notés 4 ou plus : " + F4.map((r) => r[0] + " (" + r[1] + " €)").join(", ") + ", donc " + cheap + " € ; c) " + ec + " €.");
      }
      const CAMP = ["Les Pins", "La Dune", "Le Phare", "Les Mouettes", "L'Estuaire", "La Pinède", "Les Oyats", "Le Moulin"], cote = pk(["en Vendée", "dans les Landes", "en Bretagne", "en Charente-Maritime"]);
      let rows, d, L; do { rows = sh(CAMP.slice()).slice(0, 6).map((n) => [n, R.int(14, 45), pk([0.2, 0.5, 0.8, 1, 1.5, 2, 3, 4]), R.int(40, 250), R.int(2, 5)]); d = pk([0.5, 1, 1.5, 2]); L = rows.filter((r) => r[2] <= d); } while (L.length < 2 || L.length > 5);
      const cheap = Math.min(...L.map((r) => r[1])), n = R.int(3, 7);
      return PR(cx, "Une famille compare six campings " + cote + " (prix d'un emplacement pour une nuit, note des clients sur 5) :<br>" + tab(["Camping", "Prix (€)", "Plage (km)", "Places", "Note"], rows),
        [["a) Nombre de campings à " + D(d) + " km de la plage au plus", L.length], ["b) Prix d'une nuit dans le moins cher des campings à " + D(d) + " km de la plage au plus (€)", cheap], ["c) Prix de " + n + " nuits dans ce camping, le moins cher à " + D(d) + " km de la plage au plus (€)", n * cheap]],
        ["« Au plus " + D(d) + " km » : la distance de " + D(d) + " km est comprise.", "Parmi les campings retenus, cherche le plus petit prix."], "a) " + L.map((r) => r[0] + " (" + D(r[2]) + " km)").join(", ") + ", soit " + L.length + " ; b) " + cheap + " € ; c) " + M(n + " \\times " + cheap + " = " + n * cheap) + " €.");
    }],
    tabform5: [() => {
      const cx = pk(["club", "location", "congelateur", "bougie"]);
      if (cx === "club" || cx === "location") {
        const club = cx === "club", a = club ? R.int(3, 9) : pk([1.5, 2, 2.5, 3, 3.5, 4]), b = club ? R.int(5, 25) : pk([2, 3, 4, 5, 6]), n1 = R.int(2, 6), n2 = R.int(8, 12), n3 = R.int(13, 24);
        const [qui, var1, unit] = club ? pk([["Un club d'escalade de Grenoble facture ses séances", "séances", "n"], ["L'école de musique de Rouen facture ses cours", "cours", "n"], ["La piscine municipale de Nantes facture ses entrées avec une carte", "entrées", "n"]]) : pk([["Pour louer un vélo électrique à La Rochelle, on paie", "heures", "t"], ["Pour louer un kayak sur l'Ardèche, on paie", "heures", "t"], ["Pour louer un paddle sur le lac d'Annecy, on paie", "heures", "t"]]);
        const E2 = (v) => (Number.isInteger(v) ? D(v) : v.toFixed(2).replace(".", ","));
        const f = (n) => rnd(a * n + b);
        return PR(cx, qui + " : " + M("\\text{prix} = " + N(a) + " \\times " + unit + " + " + b) + " (en €) pour " + M(unit) + " " + var1 + ".",
          [["a) Prix pour " + n1 + " " + var1 + " (€)", f(n1)], ["b) Prix pour " + n2 + " " + var1 + " (€)", f(n2)], ["c) Nombre de " + var1 + " pour un prix de " + E2(f(n3)) + " €", n3]],
          ["Remplace " + unit + " par " + n1 + ", puis par " + n2 + ".", "c) Retire " + b + ", puis divise par " + D(a) + "."],
          "a) " + M(N(a) + " \\times " + n1 + " + " + b + " = " + N(f(n1))) + " ; b) " + M(N(a) + " \\times " + n2 + " + " + b + " = " + N(f(n2))) + " ; c) " + M("(" + N(f(n3)) + " - " + b + ") \\div " + N(a) + " = " + n3) + ".");
      }
      if (cx === "congelateur") {
        const r = pk([2, 3]), T0 = pk([18, 20, 22]), t1 = R.int(2, 5), t2 = t1 + R.int(2, 4); let t3; do t3 = R.int(t2 + 1, Math.floor((T0 + 21) / r)); while (T0 - r * t3 > -6);
        const f = (t) => T0 - r * t;
        return PR(cx, "On met en marche un congélateur. " + M("t") + " heures après, la température à l'intérieur est " + M("T = " + T0 + " - " + r + " \\times t") + " (en °C), jusqu'à ce qu'il atteigne sa température de réglage.",
          [["a) Température après " + t1 + " h (°C)", f(t1)], ["b) Température après " + t2 + " h (°C)", f(t2)], ["c) Au bout de combien d'heures la température est-elle de " + D(f(t3)).replace("-", "−") + " °C ?", t3]],
          ["Remplace t par " + t1 + ".", "c) La température baisse de " + r + " °C par heure : de " + T0 + " °C à " + D(f(t3)).replace("-", "−") + " °C, elle baisse de " + (T0 - f(t3)) + " °C."],
          "a) " + M(T0 + " - " + r + " \\times " + t1 + " = " + f(t1)) + " °C ; b) " + M(T0 + " - " + r + " \\times " + t2 + " = " + N(f(t2))) + " °C ; c) " + M("(" + T0 + " - (" + N(f(t3)) + ")) \\div " + r + " = " + t3) + " h.");
      }
      let h0, c; do { h0 = pk([12, 15, 18, 20, 24, 25, 30]); c = pk([0.5, 1, 1.5, 2, 2.5]); } while (!Number.isInteger(h0 / c) || h0 / c < 6 || h0 / c > 40);
      const tot = h0 / c, t1 = R.int(1, Math.floor(tot / 3)), t2 = R.int(Math.ceil(tot / 3) + 1, tot - 1), f = (t) => rnd(h0 - c * t), obj = pk(["Une bougie", "Un cierge", "Une bougie parfumée"]);
      return PR(cx, obj + " allumé" + (obj === "Un cierge" ? "" : "e") + " mesure " + M("h = " + h0 + " - " + N(c) + " \\times t") + " cm de haut, " + M("t") + " heures après avoir été allumé" + (obj === "Un cierge" ? "" : "e") + ".",
        [["a) Hauteur après " + t1 + " h (cm)", f(t1)], ["b) Hauteur après " + t2 + " h (cm)", f(t2)], ["c) Au bout de combien d'heures est-" + (obj === "Un cierge" ? "il" : "elle") + " entièrement consumé" + (obj === "Un cierge" ? "" : "e") + " (\\(h = 0\\)) ?", tot]],
        ["Remplace t par " + t1 + ", puis par " + t2 + ".", "c) Elle perd " + D(c) + " cm par heure : combien d'heures pour perdre " + h0 + " cm ?"],
        "a) " + M(h0 + " - " + N(c) + " \\times " + t1 + " = " + N(f(t1))) + " cm ; b) " + M(h0 + " - " + N(c) + " \\times " + t2 + " = " + N(f(t2))) + " cm ; c) " + M(h0 + " \\div " + N(c) + " = " + tot) + " h.");
    }],
    hauteurs5: [() => {
      const cx = pk(["rectangle", "terrain", "pignon", "voile"]);
      if (cx === "rectangle" || cx === "voile") {
        let a, b, c, k = 1; do { [a, b, c] = pk(TRIP); if (R.rand() < 0.5) [a, b] = [b, a]; k = cx === "voile" ? pk([0.5, 1]) : 1; } while ((!nett((a * b) / c, 0.1) && !Number.isInteger((a * b * 10) / c)) || c > 26 || (cx === "voile" && (c * k > 9 || Math.min(a, b) * k < 1.5)));
        const Ar = (a * b) / 2, hA = (a * b) / c, fromB = R.rand() < 0.5, p = pk([12, 15, 18, 20, 25]);
        if (cx === "rectangle") return PR(cx, "Le triangle ABC est rectangle en A, avec AB = " + a + " cm, AC = " + b + " cm et BC = " + c + " cm.",
          [["a) Aire du triangle (cm²)", Ar], ["b) Longueur de la hauteur issue de A (cm, au dixième)", hA, 0.1], ["c) Longueur de la hauteur issue de " + (fromB ? "B" : "C") + " (cm)", fromB ? a : b]],
          ["Les deux côtés de l'angle droit sont aussi des hauteurs : aire = AB × AC ÷ 2.", "Hauteur issue de A (relative à [BC]) = 2 × aire ÷ BC."],
          "a) " + M(a + " \\times " + b + " \\div 2 = " + N(Ar)) + " cm² ; b) " + M("2 \\times " + N(Ar) + " \\div " + c + " = " + N(rnd(hA, 4)) + (Number.isInteger(hA * 10) ? "" : " \\approx " + N(rdv(hA, 0.1)))) + " cm ; c) la hauteur issue de " + (fromB ? "B est [BA] : " + a : "C est [CA] : " + b) + " cm.");
        const [m, bo, hy] = [a * k, b * k, c * k], ARv = (m * bo) / 2, hv = (m * bo) / hy;
        return PR(cx, "La voile d'un dériveur, sur le lac de Serre-Ponçon, a la forme d'un triangle ABC rectangle en A : le côté le long du mât, [AB], mesure " + D(m) + " m, le côté le long de la bôme, [AC], mesure " + D(bo) + " m, et [BC] mesure " + D(hy) + " m.",
          [["a) Aire de la voile (m²)", ARv], ["b) Longueur de la hauteur issue de A (m, au dixième)", hv, 0.1], ["c) Prix de la toile à " + p + " € le m² (€)", ARv * p]],
          ["Dans un triangle rectangle, les côtés de l'angle droit sont des hauteurs.", "Hauteur issue de A : 2 × aire ÷ BC."],
          "a) " + M(N(m) + " \\times " + N(bo) + " \\div 2 = " + N(ARv)) + " m² ; b) " + M("2 \\times " + N(ARv) + " \\div " + N(hy) + eqa(hv)) + " m ; c) " + M(N(ARv) + " \\times " + p + " = " + N(rnd(ARv * p))) + " €.");
      }
      if (cx === "terrain") {
        let bh, h, c, b; do { [bh, h, c] = pk(TRIP); if (R.rand() < 0.5) [bh, h] = [bh, h].reverse(); b = bh + R.int(2, 20); } while (c > 26 || b === c || !nett((b * h) / c, 0.1));
        const Ar = (b * h) / 2, hC = (b * h) / c, p = pk([2, 3, 4, 5]), lieu = pk(["à Angers", "près de Toulouse", "en Normandie", "dans la Drôme"]);
        return PR(cx, "Un terrain triangulaire ABC " + lieu + " a un côté [BC] de " + b + " m. La hauteur issue de A mesure " + h + " m et le côté [AB] mesure " + c + " m.",
          [["a) Aire du terrain (m²)", Ar], ["b) Longueur de la hauteur issue de C, relative au côté [AB] (m, au dixième)", hC, 0.1], ["c) Prix du gazon pour tout le terrain, à " + p + " € le m² (€)", Ar * p]],
          ["Aire = base × hauteur ÷ 2, avec la hauteur relative à cette base.", "L'aire ne change pas si on prend [AB] comme base : hauteur = 2 × aire ÷ AB."],
          "a) " + M(b + " \\times " + h + " \\div 2 = " + N(Ar)) + " m² ; b) " + M("2 \\times " + N(Ar) + " \\div " + c + eqa(hC)) + " m ; c) " + M(N(Ar) + " \\times " + p + " = " + N(rnd(Ar * p))) + " €.");
      }
      const [hb, h, s] = pk([[3, 4, 5], [4, 3, 5], [6, 2.5, 6.5], [4.5, 6, 7.5], [6, 4.5, 7.5], [2.4, 3.2, 4], [3.2, 2.4, 4], [2.5, 6, 6.5]]), b = 2 * hb, Ar = (b * h) / 2, hB = (b * h) / s;
      return PR(cx, "Le pignon d'une maison " + pk(["normande", "alsacienne", "savoyarde", "bretonne"]) + " est un triangle isocèle ABC : la base [BC] mesure " + D(b) + " m, AB = AC = " + D(s) + " m, et la hauteur issue de A mesure " + D(h) + " m.",
        [["a) Aire du pignon (m²)", Ar], ["b) Longueur de la hauteur issue de B, relative au côté [AC] (m, au dixième)", hB, 0.1], ["c) Aire à peindre pour les deux pignons de la maison (m²)", 2 * Ar]],
        ["Aire = base × hauteur ÷ 2.", "Avec [AC] comme base : hauteur issue de B = 2 × aire ÷ AC."],
        "a) " + M(N(b) + " \\times " + N(h) + " \\div 2 = " + N(Ar)) + " m² ; b) " + M("2 \\times " + N(Ar) + " \\div " + N(s) + (Number.isInteger(hB * 10) ? " = " + N(rnd(hB, 4)) : " \\approx " + N(rdv(hB, 0.1)))) + " m ; c) " + M("2 \\times " + N(Ar) + " = " + N(2 * Ar)) + " m².");
    }],
  };

  const DEFS = [
    { id: "cercle6", theme: "es", label: "Cercle, disque et distance à un point", ex: "M \\in \\mathcal{C} \\iff OM = r", FR: [6], againFR: [7], g: CE, probs: PROBS.cercle6,
      hint: "Le cercle de centre O et de rayon r est formé de tous les points situés à r de O ; le disque, de tous les points situés à r ou moins de O. Un rayon joint le centre à un point du cercle ; une corde joint deux points du cercle ; un diamètre est une corde qui passe par le centre : diamètre = 2 × rayon, et c'est la plus longue des cordes. Sur une droite graduée, deux points sont à une distance donnée d'un point O : un de chaque côté.",
      comps: ["Vocabulaire (centre, rayon, diamètre, corde), diamètre = 2 × rayon, points à une distance donnée, disque", "Lire une figure, corde et diamètre, segment, triangle isocèle, trésor sur une droite", "Deux cercles, balles alignées, chèvres, couronne"],
      lesson: ["Cercle et disque", "Un cercle, c'est tous les points à la même distance de son centre.",
        "Le cercle de centre \\(O\\) et de rayon \\(r\\) est l'ensemble des points \\(M\\) tels que \\(OM = r\\). Le disque de centre \\(O\\) et de rayon \\(r\\) est l'ensemble des points \\(M\\) tels que \\(OM \\leqslant r\\) (le cercle et son intérieur). Un rayon joint le centre à un point du cercle ; une corde joint deux points du cercle ; un diamètre est une corde qui passe par le centre : il mesure \\(2r\\), et c'est la plus longue des cordes. Pour trouver un point situé à une distance donnée de deux points \\(A\\) et \\(B\\), on cherche l'intersection de deux cercles.",
        ["Rayon 4 cm : un point à 3,5 cm de \\(O\\) est dans le disque, un point à 4 cm est sur le cercle.", "Diamètre 9 cm : rayon 4,5 cm ; une corde de ce cercle mesure au plus 9 cm.", "Sur une droite graduée, les points à 3 unités de 8 sont 5 et 11."],
        "Une corde ne passe pas forcément par le centre ; seul le diamètre, la plus longue des cordes, y passe."],
      act: { retiens: { regle: "Cercle de centre \\(O\\), rayon \\(r\\) : tous les points à \\(r\\) de \\(O\\). Disque : tous les points à \\(r\\) ou moins de \\(O\\).", exemple: ["Sur une droite graduée, les points à 3 unités de 8 sont 5 et 11.", "Diamètre d'un cercle de rayon 4,5 cm : 9 cm."], piege: "Il y a deux points à une distance donnée de \\(O\\) sur une droite : un de chaque côté." },
        predict: { q: "Sur une droite graduée, combien de points sont à 4 unités du point d'abscisse 6 ?", choices: ["2", "1", "une infinité"], good: 0, why: "Un à gauche (2) et un à droite (10). Dans le plan, il y en aurait une infinité : tout un cercle." },
        defis: ["Tape l'abscisse du point situé à 3 unités à gauche du point d'abscisse 8.", "Un cercle a un rayon de 4,5 cm. Tape la longueur de son diamètre (en cm)."],
        play: toi(["À gauche de 8, on retire 3", "Diamètre = 2 × rayon"], [W(5, "8 − 3 = 5 (et à droite : 8 + 3 = 11)."), W(9, "2 × 4,5 = 9 cm.")]) } },
    { id: "bissec6", theme: "es", label: "Bissectrice d'un angle", ex: "\\widehat{xOz} = \\widehat{zOy} = \\frac{\\widehat{xOy}}{2}", FR: [6], againFR: [7], g: BI, probs: PROBS.bissec6,
      hint: "La bissectrice d'un angle est la demi-droite qui le partage en deux angles de même mesure : chacun vaut la moitié de l'angle. Dans un triangle, la somme des angles vaut 180° ; un angle plat vaut 180°.",
      comps: ["Moitié, double, écart à la bissectrice", "Angle plat, triangle, triangle isocèle", "Deux bissectrices, trois demi-droites, bissectrice d'une bissectrice"],
      lesson: ["Bissectrice d'un angle", "La bissectrice coupe un angle en deux angles égaux.",
        "La bissectrice de l'angle \\(\\widehat{xOy}\\) est la demi-droite \\([Oz)\\), d'origine \\(O\\), telle que \\(\\widehat{xOz} = \\widehat{zOy}\\). Chacun de ces deux angles mesure la moitié de \\(\\widehat{xOy}\\). On la reconnaît sur une figure codée (deux angles marqués du même signe) ou en mesurant au rapporteur. C'est aussi l'axe de symétrie de l'angle.",
        ["\\(\\widehat{xOy} = 74°\\) : \\(\\widehat{xOz} = 37°\\).", "\\(\\widehat{zOy} = 28°\\) et \\([Oz)\\) bissectrice : \\(\\widehat{xOy} = 56°\\)."],
        "La bissectrice partage l'angle, pas le segment opposé dans un triangle : elle ne passe pas forcément par le milieu du côté."],
      act: { retiens: { regle: "\\([Oz)\\) est la bissectrice de \\(\\widehat{xOy}\\) si \\(\\widehat{xOz} = \\widehat{zOy}\\) : chacun vaut la moitié de \\(\\widehat{xOy}\\).", exemple: ["\\(\\widehat{xOy} = 74°\\) : \\(\\widehat{xOz} = 37°\\).", "Bissectrices de deux angles adjacents de 60° et 40° : elles font \\(30 + 20 = 50°\\)."], piege: "La moitié de l'angle, pas la moitié de 180°." },
        predict: { q: "La bissectrice d'un angle de 70° forme avec chaque côté un angle de…", choices: ["35°", "70°", "90°"], good: 0, why: "Elle partage l'angle en deux angles égaux : 70 ÷ 2 = 35°." },
        defis: ["L'angle xOy mesure 74°. Tape la mesure de l'angle entre [Ox) et la bissectrice.", "Deux angles côte à côte, de 60° et 40°, avec un côté commun : tape l'angle entre leurs bissectrices."],
        play: toi(["La moitié de 74°", "La moitié de 60° plus la moitié de 40°"], [W(37, "74 ÷ 2 = 37°."), W(50, "30° + 20° = 50°, la moitié de 100°.")]) } },
    { id: "filtre6", theme: "no", label: "Filtrer les données d'un tableau", ex: "\\text{prix} \\leqslant 20\\text{ € et durée} \\geqslant 2\\text{ h}", FR: [6], againFR: [7], g: FI, probs: PROBS.filtre6,
      hint: "Lis le critère mot à mot : « moins de 20 » exclut 20, « au plus 20 » l'inclut. « Et » : les deux conditions à la fois ; « ou » : au moins une. Filtre une colonne après l'autre, en barrant les lignes qui ne conviennent pas.",
      comps: ["Un critère, deux critères avec « et »", "Critère avec « ou », choix, total", "Trois critères, budget, écart"],
      lesson: ["Filtrer un tableau", "Pour faire un choix, on garde seulement les lignes qui vérifient le critère.",
        "On lit le critère colonne par colonne. « Moins de 20 € » : strictement inférieur à 20 ; « au plus 20 € » : 20 compris ; « au moins 2 h » : 2 h compris. Avec « et », une ligne doit vérifier toutes les conditions ; avec « ou », une seule suffit. On peut ensuite compter les lignes gardées, chercher la plus petite ou la plus grande valeur, ou additionner.",
        ["Prix 12, 25, 18, 30 € : trois sorties ne dépassent pas 25 € (« au plus 25 € »).", "Moins de 25 € : seulement deux (12 et 18)."],
        "« Moins de » exclut la valeur limite ; « au plus » l'inclut."],
      act: { retiens: { regle: "On garde les lignes qui vérifient le critère, puis on compte, on compare ou on additionne. « Et » : toutes les conditions ; « ou » : au moins une.", exemple: ["Prix 12, 25, 18, 30 € : « au plus 25 € » → 3 sorties.", "« Moins de 25 € » → 2 sorties."], piege: "« Moins de 25 » n'inclut pas 25." },
        predict: { q: "Prix : 12 €, 25 €, 18 €, 30 €. Combien de sorties coûtent moins de 25 € ?", choices: ["2", "3", "1"], good: 0, why: "12 et 18 seulement : 25 n'est pas « moins de 25 »." },
        defis: ["Prix : 12 €, 25 €, 18 €, 30 €. Tape le nombre de sorties qui coûtent au plus 25 €.", "Durées : 1 h, 3 h, 2 h, 4 h (dans le même ordre). Tape le prix de la moins chère des sorties d'au moins 3 h."],
        play: toi(["« Au plus 25 » : 25 compris", "Au moins 3 h : la 2e (25 €) et la 4e (30 €)"], [W(3, "12, 25 et 18 : trois sorties."), W(25, "Parmi 25 € et 30 €, la moins chère coûte 25 €.")]) } },
    { id: "tabform5", theme: "fa", label: "Tableaux de valeurs et graphiques", ex: "\\text{prix} = 3 \\times n + 5", FR: [7], againFR: [8], g: TF, probs: PROBS.tabform5,
      hint: "Pour compléter un tableau, on remplace la lettre par chaque valeur dans la formule, en respectant les priorités. Pour lire un graphique : on part de la valeur sur l'axe horizontal, on va jusqu'à la courbe, puis on lit sur l'axe vertical (ou l'inverse).",
      comps: ["Calculer avec une formule, compléter et lire un tableau", "Priorités, retrouver un nombre, lire un graphique", "Comparer deux tarifs, lire des valeurs sur une courbe, variation"],
      lesson: ["Tableaux de valeurs", "Une formule relie deux grandeurs : un tableau ou un graphique montre plusieurs valeurs d'un coup.",
        "Quand une grandeur dépend d'une autre (le prix dépend du nombre de places), une formule permet de la calculer : on remplace la lettre par un nombre. Un tableau de valeurs rassemble plusieurs résultats ; on peut le lire dans les deux sens. Un graphique représente ces valeurs par des points : la grandeur de départ sur l'axe horizontal, la grandeur calculée sur l'axe vertical.",
        ["\\(\\text{prix} = 3 \\times n + 5\\) : pour \\(n = 4\\), \\(3 \\times 4 + 5 = 17\\).", "Pour \\(n = 10\\) : \\(35\\)."],
        "Priorités : dans \\(3 \\times n + 5\\), on multiplie avant d'ajouter."],
      act: { retiens: { regle: "On remplace la lettre par la valeur, puis on calcule en respectant les priorités.", exemple: ["\\(\\text{prix} = 3 \\times n + 5\\), \\(n = 4\\) : \\(17\\).", "Prix de 29 € : \\((29 - 5) \\div 3 = 8\\) places."], piege: "\\(3 \\times 4 + 5 = 17\\), pas \\(3 \\times 9\\)." },
        predict: { q: "Avec \\(\\text{prix} = 4 \\times n + 3\\), combien coûtent 5 places ?", choices: ["23 €", "35 €", "20 €"], good: 0, why: "On multiplie d'abord : 4 × 5 = 20, puis on ajoute 3 : 23 €." },
        defis: ["\\(\\text{prix} = 3 \\times n + 5\\). Tape le prix pour \\(n = 4\\).", "Pour quel nombre de places le prix vaut-il 29 € ?"],
        play: toi(["3 × 4, puis + 5", "29 − 5 = 24, puis ÷ 3"], [W(17, "3 × 4 + 5 = 17 €."), W(8, "(29 − 5) ÷ 3 = 8 places.")]) } },
    { id: "hauteurs5", theme: "es", label: "Hauteurs d'un triangle", ex: "\\mathcal{A} = \\frac{\\text{base} \\times \\text{hauteur}}{2}", FR: [7], againFR: [8], g: HA, probs: PROBS.hauteurs5,
      hint: "Une hauteur part d'un sommet et coupe perpendiculairement le côté opposé (ou son prolongement). Aire = base × hauteur ÷ 2, avec n'importe quel côté comme base et la hauteur qui lui correspond. Les trois hauteurs se coupent en un même point, l'orthocentre.",
      comps: ["Aire avec une hauteur, retrouver une hauteur, triangle rectangle", "Deux hauteurs, angle avec une hauteur, triangle obtus", "Hauteur relative à l'hypoténuse, orthocentre, triangle isocèle"],
      lesson: ["Hauteurs d'un triangle", "Une hauteur tombe perpendiculairement d'un sommet sur le côté opposé.",
        "La hauteur issue de \\(A\\) est la droite qui passe par \\(A\\) et qui est perpendiculaire à \\((BC)\\) ; on appelle aussi hauteur la longueur \\(AH\\), où \\(H\\) est son pied. L'aire du triangle vaut \\(\\text{base} \\times \\text{hauteur} \\div 2\\) pour chacun des trois côtés : la même aire, donc une hauteur plus courte pour un côté plus long. Dans un triangle rectangle, les deux côtés de l'angle droit sont des hauteurs. Dans un triangle obtus, deux hauteurs tombent à l'extérieur. Les trois hauteurs sont concourantes en l'orthocentre.",
        ["\\(BC = 8\\) cm, \\(AH = 5\\) cm : aire \\(8 \\times 5 \\div 2 = 20\\) cm².", "Aire 20 cm², \\(AB = 10\\) cm : hauteur issue de \\(C\\) : \\(2 \\times 20 \\div 10 = 4\\) cm."],
        "Chaque hauteur va avec son côté : on ne multiplie pas \\(AB\\) par la hauteur issue de \\(A\\)."],
      act: { retiens: { regle: "Aire = base × hauteur ÷ 2, pour n'importe quel côté et la hauteur qui lui correspond ; donc hauteur = 2 × aire ÷ base.", exemple: ["\\(BC = 8\\), \\(AH = 5\\) : aire 20.", "Même triangle, \\(AB = 10\\) : hauteur issue de \\(C\\) = \\(2 \\times 20 \\div 10 = 4\\)."], piege: "Une hauteur est perpendiculaire au côté : ce n'est pas un côté du triangle (sauf dans un triangle rectangle)." },
        predict: { q: "Un triangle a pour base 6 cm et pour hauteur 7 cm. Son aire est…", choices: ["21 cm²", "42 cm²", "13 cm²"], good: 0, why: "6 × 7 = 42 serait l'aire du rectangle ; le triangle en est la moitié : 21 cm²." },
        defis: ["BC = 8 cm et la hauteur issue de A mesure 5 cm. Tape l'aire (en cm²).", "Dans ce même triangle, AB = 10 cm. Tape la hauteur issue de C (en cm)."],
        play: toi(["8 × 5 ÷ 2", "2 × aire ÷ 10"], [W(20, "8 × 5 ÷ 2 = 20 cm²."), W(4, "2 × 20 ÷ 10 = 4 cm : la même aire avec une autre base.")]) } },
  ];
  reg(DEFS);
  /* 07.12 soir (décision 5) : techniques de cercle6 en 6e (la 5e a les siennes, morceau fr5 de fr_act.js) */
  if (typeof TECH !== "undefined") TECH.cercle6 = [["Rayon, diamètre, corde : vocabulaire, diamètre = 2 × rayon, lecture d'une figure", ["diametre-rayon", "vocab-figure", "vocab-vrai", "vocab-faux", "corde-max", "lire-figure"]],
    ["Points à une distance donnée du centre : cercle et disque", ["graduee-distance", "disque-ensemble", "segment-cercle", "triangle-rayons", "tresor", "couronne"]],
    ["Deux cercles, balles alignées, chèvres : distances et diamètres", ["deux-cercles", "balles-alignees", "chevres", "chevre-diametre"]]];
  /* leçons actives (FRX.reg ne les enregistre pas) */
  for (const d of DEFS) if (d.act) actReg({ [d.id]: d.act });
})();

/* 13.12 soir (/contenu ; enseignant : « applique la règle N1 = automatisme ») : automatismes de niveau 1 qui manquaient en 4e et
   3e (trous du rapport tools/archive/analyse_automatismes_fr_13-12.md, rédaction maison) : conventions du calcul littéral
   (3 × x = 3x, x + x + x, x × x, coefficients d'un produit), nombre pair 2n et impair 2n + 1, × et ÷ de deux fractions,
   fraction-quotient (6 × 2/3), moyenne de quelques valeurs. Une étape, méthode connue, données mâchées, de tête.
   Branchement : VARX[id][1], réservé aux classes FR indiquées ; si la classe a déjà ses propres niveaux pour la notion
   (entrée f.only de fr_act.js), l'entrée est « only » elle aussi (sinon elle serait écartée du tirage). */
(function () {
  if (typeof FRX === "undefined" || typeof VARX === "undefined") return;
  const { pk, N, F, FS, QN, GR, TR } = FRX;
  const g2 = (a, b) => (b ? g2(b, a % b) : Math.abs(a));
  const fr = (n, d) => { const g = g2(n, d); n /= g; d /= g; return d === 1 ? String(n) : "\\frac{" + n + "}{" + d + "}"; };
  const choix = (q, opts, sol, ctx) => { const o = opts.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    const k = o.findIndex((x) => x[1]) + 1;
    const x = QN(q + o.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".",
      { ctx, canon: String(k), shownOk: true, traps: o.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la convention d'écriture."))).filter(Boolean) });
    x.choix = o.length; return x; };
  const L = () => pk(["x", "y", "a", "t", "n"]);
  const A = {
    /* reduire : conventions d'écriture (4e : 3 × x s'écrit 3x ; x + x = 2x ; x × x = x²) */
    "conv-fois": () => { const a = R.int(2, 9), x = L();
      return choix("Avec les conventions d'écriture, comment écrit-on " + M(a + " \\times " + x) + " ?", [[M(a + x), true], [M(x + "^{" + a + "}"), false, M(x + "^{" + a + "}") + " vaut " + M(x + " \\times " + x + " \\times \\dots") + " : " + a + " facteurs " + M(x) + "."], [M(a + " + " + x), false, "C'est un produit, pas une somme."], [M(a + x + "^2"), false, "Il n'y a qu'un seul facteur " + M(x) + " : pas de carré."]],
        "On supprime le signe × entre un nombre et une lettre : " + M(a + " \\times " + x + " = " + a + x) + ".", "conv-fois"); },
    "somme-repetee": () => { const k = R.int(3, 5), x = L(), s = Array(k).fill(x).join(" + ");
      return choix("Écris plus simplement " + M(s) + ".", [[M(k + x), true], [M(x + "^{" + k + "}"), false, "Une somme répétée est un produit par " + k + ", pas une puissance."], [M(x + " + " + k), false, "On ajoute " + k + " fois " + M(x) + " : c'est " + M(k + " \\times " + x) + "."], [M((k + 1) + x), false, "Compte les termes : il y en a " + k + "."]],
        M(s + " = " + k + " \\times " + x + " = " + k + x) + " (" + k + " fois " + M(x) + ").", "somme-repetee"); },
    "produit-repete": () => { const k = R.int(2, 4), x = L(), s = Array(k).fill(x).join(" \\times ");
      return choix("Écris plus simplement " + M(s) + ".", [[M(x + "^{" + k + "}"), true], [M(k + x), false, M(k + x) + " vaut " + M(Array(k).fill(x).join(" + ")) + " : c'est une somme."], [M(x + " + " + k), false, "C'est un produit de " + k + " facteurs " + M(x) + "."], [M(x + "^{" + (k + 1) + "}"), false, "Compte les facteurs : il y en a " + k + "."]],
        "Un produit de " + k + " facteurs égaux à " + M(x) + " s'écrit " + M(x + "^{" + k + "}") + ".", "produit-repete"); },
    "coef-produit": () => { const a = R.int(2, 9), b = R.int(2, 9), x = L(); if (a === b) return null;
      return choix("Écris plus simplement " + M(a + " \\times " + x + " \\times " + b) + ".", [[M(a * b + x), true], [M(a + b + x), false, "On multiplie les nombres, on ne les ajoute pas."], [M(a + "" + b + x), false, "Les chiffres ne se collent pas : on calcule " + M(a + " \\times " + b) + "."], [M(a * b + " + " + x), false, "C'est un produit : " + M(a * b + " \\times " + x) + "."]],
        "On regroupe les nombres : " + M(a + " \\times " + b + " = " + a * b) + ", donc " + M(a + " \\times " + x + " \\times " + b + " = " + a * b + x) + ".", "coef-produit"); },
    /* litelab : nombre pair 2n, impair 2n + 1, entiers consécutifs (3e, trou n° 1 du rapport) */
    "pair": () => choix(M("n") + " désigne un nombre entier. Quelle expression désigne toujours un nombre pair ?", [[M("2n"), true], [M("n + 2"), false, "Si " + M("n") + " est impair, " + M("n + 2") + " l'est aussi."], [M("2n + 1"), false, "C'est un nombre impair : un de plus qu'un nombre pair."], [M("n^2"), false, "Si " + M("n") + " est impair, " + M("n^2") + " est impair."]],
      "Un nombre pair est un multiple de 2 : il s'écrit " + M("2n") + ".", "pair"),
    "impair": () => choix(M("n") + " désigne un nombre entier. Quelle expression désigne toujours un nombre impair ?", [[M("2n + 1"), true], [M("n + 1"), false, "Si " + M("n") + " est impair, " + M("n + 1") + " est pair."], [M("2n"), false, "C'est un nombre pair (multiple de 2)."], [M("3n"), false, "Si " + M("n") + " est pair, " + M("3n") + " est pair."]],
      "Un nombre impair vaut un de plus qu'un nombre pair : il s'écrit " + M("2n + 1") + ".", "impair"),
    "consecutif": () => { const up = R.rand() < 0.5, b = up ? "2n + 1" : "2n";
      return choix(M("n") + " désigne un nombre entier. Quel est l'entier qui vient juste " + (up ? "après" : "avant") + " " + M(b) + " ?", up ? [[M("2n + 2"), true], [M("2n + 1 + n"), false, "Juste après : on ajoute 1."], [M("3n + 1"), false, "Juste après : on ajoute 1 au nombre, pas " + M("n") + "."], [M("2n"), false, "C'est l'entier juste avant."]] : [[M("2n - 1"), true], [M("2n + 1"), false, "C'est l'entier juste après."], [M("n - 1"), false, "On enlève 1 à " + M("2n") + ", pas à " + M("n") + "."], [M("2n - 2"), false, "Juste avant : on enlève 1, pas 2."]],
        "Deux entiers consécutifs diffèrent de 1 : " + M(up ? "2n + 1 + 1 = 2n + 2" : "2n - 1") + ".", "consecutif"); },
    /* fracops : × et ÷ de deux fractions, en direct (3e, liste des automatismes) */
    "fois-direct": () => { const [a, b] = pk([[2, 3], [3, 4], [1, 2], [2, 5], [3, 5], [5, 6], [4, 7]]), [c, d] = pk([[3, 5], [5, 7], [1, 3], [3, 4], [2, 9], [7, 2]]), v = (a * c) / (b * d);
      if (a * c === b * d) return null;
      return QN("Calcule " + M(fr(a, b) + " \\times " + fr(c, d)) + ". Donne le résultat sous forme d'une fraction simplifiée au maximum.", v,
        "On multiplie les numérateurs entre eux et les dénominateurs entre eux : " + M("\\frac{" + a + " \\times " + c + "}{" + b + " \\times " + d + "} = " + F(v)) + ".",
        { ctx: "fois-direct", guide: [GR("Résultat ?", v, M(F(v)) + ".")], traps: [TR((a + c) / (b + d), "On ne fait pas d'addition : numérateur × numérateur et dénominateur × dénominateur."), TR((a * d) / (b * c), "Ça, c'est la division : pour le produit, pas d'inverse.")] }); },
    "div-direct": () => { const [a, b] = pk([[2, 3], [3, 4], [1, 2], [3, 5], [5, 6], [4, 9]]), [c, d] = pk([[1, 3], [3, 4], [2, 5], [5, 2], [1, 6], [2, 3]]), v = (a * d) / (b * c);
      if (a * d === b * c || (a === c && b === d)) return null;
      return QN("Calcule " + M(fr(a, b) + " \\div " + fr(c, d)) + ". Donne le résultat sous forme d'une fraction simplifiée au maximum.", v,
        "Diviser par " + M(fr(c, d)) + ", c'est multiplier par son inverse " + M(fr(d, c)) + " : " + M(fr(a, b) + " \\times " + fr(d, c) + " = " + F(v)) + ".",
        { ctx: "div-direct", guide: [GR("Résultat ?", v, M(F(v)) + ".")], traps: [TR((a * c) / (b * d), "On multiplie par l'INVERSE de la deuxième fraction."), TR((b * c) / (a * d), "C'est la deuxième fraction qu'on inverse, pas la première.")] }); },
    "entier-fraction": () => { const [a, b] = pk([[2, 3], [3, 4], [2, 5], [5, 6], [3, 7], [4, 9], [3, 8]]), k = b * R.int(2, 5), v = (k * a) / b;
      return QN("Calcule de tête " + M(k + " \\times " + fr(a, b)) + ".", v,
        M(k + " \\times " + fr(a, b) + " = \\frac{" + k + " \\times " + a + "}{" + b + "} = " + (k / b) + " \\times " + a + " = " + N(v)) + ".",
        { ctx: "entier-fraction", guide: [GR("Résultat ?", v, M(N(v)) + ".")], traps: [TR((k * a) / (k * b), "On multiplie seulement le numérateur par " + k + "."), TR(k / b, "Il reste à multiplier par " + a + ".")] }); },
    /* diagr : moyenne directe de 3 ou 4 valeurs (4e et 3e, liste des automatismes) */
    "moyenne-directe": () => { const n = pk([3, 4]); let v; do { v = Array.from({ length: n }, () => R.int(6, 19)); } while (v.reduce((s, x) => s + x, 0) % n || new Set(v).size < n);
      const S = v.reduce((s, x) => s + x, 0), m = S / n, c = pk(["Notes d'un élève (sur 20)", "Températures relevées (en °C)", "Nombres de points marqués", "Durées d'attente (en min)"]);
      return QN(c + " : " + M(v.join(" ; ")) + ". Calcule la moyenne de ces " + n + " valeurs.", m,
        "Somme : " + M(v.join(" + ") + " = " + S) + " ; moyenne : " + M(S + " \\div " + n + " = " + N(m)) + ".",
        { ctx: "moyenne-directe", guide: [GR("Somme des valeurs ?", S, M(S) + "."), GR("Moyenne ?", m, M(N(m)) + ".")], traps: [TR(S, "Il reste à diviser la somme par le nombre de valeurs (" + n + ")."), TR(S / (n + 1), "On divise par " + n + ", le nombre de valeurs.")] }); },
  };
  const own = (id, g) => ((VARX[id] && VARX[id][1]) || []).some((f) => !f.autoN1 && f.only && f.fr && f.fr.includes(g));
  const brancher = (id, grades, ctxs) => { for (const g of grades) { const f = () => { for (let t = 0; t < 20; t++) { const q = A[pk(ctxs)](); if (q) return q; } return A[ctxs[0]](); };
    f.fr = [g]; f.co = []; /* f.co vide : jamais dans les réserves (old) des autres classes */ f.autoN1 = true; Object.defineProperty(f, "only", { get: () => own(id, g) }); VARX[id] = VARX[id] || {}; VARX[id][1] = (VARX[id][1] || []).concat([f]); } };
  brancher("reduire", [8, 9], ["conv-fois", "somme-repetee", "produit-repete", "coef-produit"]);
  brancher("litelab", [9], ["pair", "impair", "consecutif"]);
  brancher("fracops", [9], ["fois-direct", "div-direct", "entier-fraction"]);
  brancher("diagr", [8, 9], ["moyenne-directe"]);
  globalThis.AUTO_N1_FR = A; /* pour les pages de test */
})();
