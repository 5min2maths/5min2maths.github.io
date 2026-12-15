// @paquet x (dessin et vitrine ; règles et compteurs : morceau commun « @paquet - » plus bas)
// Collection de minéraux rares (06.12, plan « côté fun » validé le 03.12, partie 1 ; règles à valider : tools/mineraux.md).
// Chaque minéral se gagne par un vrai accomplissement, calculé sur l'état existant ; plus la pierre est rare, plus c'est
// exigeant. Garde-fous : un minéral gagné ne se perd jamais (records, jamais de série en cours), aucun classement, aucune
// notification, rien qui pousse au-delà de la séance ; ni boutique, ni monnaie, ni coffre, ni tirage au hasard.
// Données : state.mineraux = { got: { id: date }, n: { compteurs } } (champ facultatif : les anciennes sauvegardes se
// chargent sans lui ; aucune clé de stockage m2m-* touchée). Le dessin et la vitrine (premier morceau) sont dans le paquet « x »,
// chargé après le premier écran ; les règles et les compteurs (second morceau, « @paquet - ») sont communs.
// ---- Dessin (SVG en code, aucune image importée) et vitrine ----
// Cristaux bruts sur leur gangue grise : formes et couleurs propres à chaque minéral, distinctes des pépites dorées (gains)
// et des gemmes taillées bleues (difficulté). Verrouillé : la même silhouette en gris, la règle en clair.
const MIN_RARE = ["", "Commun", "Peu commun", "Rare", "Très rare", "Exceptionnel"];
const MinVue = {
  // noms et règles posés sur Mineraux.L à la première utilisation (ce morceau peut arriver avant ou après les règles)
  noms() { if (!this.nm) { this.nm = 1; for (const x of Mineraux.L) if (this.T[x.id]) [x.nom, x.court, x.regle] = this.T[x.id]; } },
  // noms, règle courte (sous la pierre), règle complète (au toucher) ; le lapis-lazuli a sa règle par système
  T: {
    quartz: ["Quartz", "Retiens 5 notions 4 semaines", "Retenir 5 notions : chacune réussie du premier coup 4 semaines ou plus après l'avoir maîtrisée."],
    pyrite: ["Pyrite", "Finis 5 problèmes de la semaine", "Finir le problème de la semaine (La mine) 5 semaines différentes."],
    fluorite: ["Fluorite", "Garde ton filon 14 jours", "Garder ton filon 14 jours (le joker de filon compte)."],
    calcite: ["Calcite", "Maîtrise 15 notions", "Maîtriser 15 notions (chacune réussie plusieurs jours différents)."],
    amethyste: ["Améthyste", "Garde ton filon 30 jours", "Garder ton filon 30 jours (le joker de filon compte)."],
    malachite: ["Malachite", "Finis 10 problèmes de la semaine", "Finir le problème de la semaine (La mine) 10 semaines différentes."],
    agate: ["Agate", "10 difficultés 3 d'affilée", "Réussir 10 questions de difficulté 3 de suite, chacune du premier coup (un raté ou un 2e essai en difficulté 3 remet la série à zéro ; ta meilleure série est gardée)."],
    topaze: ["Topaze", "Difficulté 3 dans 15 notions", "Réussir du premier coup une question de difficulté 3 dans 15 notions différentes."],
    citrine: ["Citrine", "2 tests complets réussis", "Réussir au moins 80 % au test complet de Jour J, pour 2 évaluations différentes."],
    turquoise: ["Turquoise", "Trouve 40 trésors cachés", "Trouver 40 trésors cachés différents (réponse juste)."],
    azurite: ["Azurite", "10 semaines à 3 jours", "S'entraîner au moins 3 jours dans une même semaine, 10 semaines (pas forcément de suite)."],
    tourmaline: ["Tourmaline", "8 compétences solides 4 semaines", (fr) => (fr ? "Garder 8 compétences bien maîtrisées pendant 4 semaines de suite." : "Garder 8 compétences à 5 ou plus pendant 4 semaines de suite.")],
    lapis: ["Lapis-lazuli", "Retiens 20 notions 4 semaines", "Retenir 20 notions : chacune réussie du premier coup 4 semaines ou plus après l'avoir maîtrisée."],
    opale: ["Opale", "4 tests complets réussis", "Réussir au moins 80 % au test complet de Jour J, pour 4 évaluations différentes."],
    grenat: ["Grenat", "Maîtrise 40 notions", "Maîtriser 40 notions (chacune réussie plusieurs jours différents)."],
    emeraude: ["Émeraude", "Garde ton filon 60 jours", "Garder ton filon 60 jours (le joker de filon compte)."],
    saphir: ["Saphir", "Finis 20 problèmes de la semaine", "Finir le problème de la semaine (La mine) 20 semaines différentes."],
    rubis: ["Rubis", "20 semaines à 3 jours", "S'entraîner au moins 3 jours dans une même semaine, 20 semaines (pas forcément de suite)."],
    diamant: ["Diamant", "30 semaines à 3 jours", "S'entraîner au moins 3 jours dans une même semaine, 30 semaines : une année entière de travail régulier."],
  },

  // palettes [sombre, moyen, clair]
  PAL: {
    quartz: ["#b9c6d2", "#e3eaf1", "#ffffff"], pyrite: ["#8a7424", "#c9ae45", "#efe08f"], fluorite: ["#4f8f6a", "#8fd1a6", "#d6c2f2"],
    calcite: ["#c9a77a", "#ead3ae", "#fbf1df"], amethyste: ["#5b2c86", "#8f5cc2", "#d2b6ee"], malachite: ["#0d5c3a", "#1f9460", "#7fd3a6"],
    topaze: ["#b2621a", "#e39a3c", "#f8d08c"], agate: ["#8c3b1e", "#d07a4a", "#f2d2b8"], citrine: ["#b9851a", "#e8bb38", "#fbe79a"],
    azurite: ["#1b2a7a", "#3048b8", "#7d92e6"], tourmaline: ["#2f7a3c", "#d0457e", "#f7b6cf"], lapis: ["#1c2f86", "#2e4ab8", "#d9b545"],
    opale: ["#9fc9d8", "#eef3f6", "#ffd1e8"], turquoise: ["#1d8f8a", "#46c2bb", "#a8ebe4"], grenat: ["#6b0f22", "#a3213b", "#e06a7d"],
    emeraude: ["#0b6b3a", "#1ea05a", "#8fe0b0"], saphir: ["#14306e", "#2a5bd0", "#9fbaf5"], rubis: ["#8e0c25", "#d21e3e", "#ff95a6"],
    diamant: ["#a9bccb", "#dfe9f1", "#f8fbfe"],
  },
  GRIS: ["#9aa1ab", "#b9bfc7", "#d6dadf"],
  p: (a) => a.map((x) => x.toFixed(1)).join(","),
  poly(pts, f, o = 1) { return `<polygon points="${pts.map(this.p).join(" ")}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ""}/>`; },
  // prisme hexagonal à pointe (quartz) : base (x, y), largeur w, hauteur h, inclinaison r (degrés), pointe t (fraction de w)
  prisme(x, y, w, h, r, C, t = 0.7, plat) {
    const a = [x - w / 2, y], b = [x - w / 2, y - h], c = [x, y - h - w * t], d = [x, y], e = [x + w / 2, y - h], f = [x + w / 2, y];
    const top = plat ? [[x - w / 2, y - h], [x, y - h - w * 0.22], [x + w / 2, y - h], [x, y - h + w * 0.22]] : null;
    const bb = plat ? [x - w / 2, y - h] : b, cc = plat ? [x, y - h + w * 0.22] : c, ee = plat ? [x + w / 2, y - h] : e;
    return `<g transform="rotate(${r} ${x} ${y})">${this.poly([a, bb, cc, d], C[0])}${this.poly([d, cc, ee, f], C[1])}${plat ? this.poly(top, C[2]) : this.poly([b, c, [x - w * 0.1, y - h]], C[2], 0.8)}<path d="M${x - w * 0.3} ${y - 4}V${y - h + 2}" stroke="${C[2]}" stroke-width="1.6" opacity=".7"/></g>`;
  },
  cube(x, y, s, C, k = 0.5) { // cube vu de trois quarts : (x, y) = sommet bas du milieu
    const u = s * 0.87, v = s * k;
    return this.poly([[x, y], [x - u, y - v], [x - u, y - v - s], [x, y - s]], C[0]) + this.poly([[x, y], [x, y - s], [x + u, y - v - s], [x + u, y - v]], C[1])
      + this.poly([[x, y - s], [x - u, y - v - s], [x, y - 2 * v - s], [x + u, y - v - s]], C[2]);
  },
  gangue(G) { return `<path d="M8 90 Q14 74 30 76 Q40 68 54 73 Q68 66 80 74 Q92 76 94 90 Z" fill="${G[0]}"/><path d="M14 90 Q22 80 34 82 Q50 77 64 81 Q80 79 88 90 Z" fill="${G[1]}"/>`; },
  forme(id, C) {
    const P = this.prisme.bind(this), Q = this.poly.bind(this);
    switch (id) {
      case "quartz": case "amethyste": case "citrine":
        return P(50, 80, 18, 38, -2, C) + P(36, 82, 14, 26, -22, C) + P(64, 82, 13, 24, 20, C) + P(72, 84, 9, 12, 38, C);
      case "pyrite": return this.cube(50, 82, 30, C) + [0, 1, 2].map((i) => `<path d="M${30 + i * 3} ${66 - i * 4} L${50} ${55 - i * 4}" stroke="${C[2]}" stroke-width="1.2" opacity=".6"/>`).join("") + this.cube(74, 84, 12, C);
      case "fluorite": return this.cube(44, 82, 26, [C[0], C[1], C[2]], 0.5) + this.cube(68, 84, 18, ["#6a4c9c", "#9c7fd0", "#d6c2f2"]);
      case "calcite": return `<g transform="skewX(-14) translate(14 0)">${this.cube(50, 82, 28, C, 0.32)}</g>`;
      case "topaze": return P(50, 82, 24, 34, 0, C, 0.45) + P(70, 84, 12, 16, 18, C, 0.45);
      case "tourmaline": return `<g>${[[42, 84, 11, 46, -8], [55, 82, 13, 52, 4], [67, 84, 9, 36, 16]].map(([x, y, w, h, r]) => `<g transform="rotate(${r} ${x} ${y})">${Q([[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]], C[0])}${Q([[x - w / 2, y - h * 0.45], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y - h * 0.45]], C[1])}${Q([[x - w / 2, y - h], [x, y - h - 3], [x + w / 2, y - h], [x, y - h + 3]], C[2])}<path d="M${x - w * 0.2} ${y - 2}V${y - h + 2}M${x + w * 0.15} ${y - 2}V${y - h + 2}" stroke="#ffffff" stroke-width=".9" opacity=".35"/></g>`).join("")}</g>`;
      case "emeraude": return P(50, 82, 26, 36, -4, C, 0, true) + P(72, 84, 13, 18, 16, C, 0, true);
      case "saphir": case "rubis": { // tonneau hexagonal court, marques triangulaires
        return P(46, 84, 30, 34, -4, C, 0, true) + `<path d="M36 72 l5 -7 l5 7 Z M50 68 l4 -6 l4 6 Z" fill="none" stroke="${C[2]}" stroke-width="1.4" opacity=".85"/>` + P(70, 85, 13, 14, 16, C, 0, true);
      }
      case "diamant": { const O = (x, y, r) => `<g stroke="#7f95a8" stroke-width="1" stroke-linejoin="round">${Q([[x, y - r], [x - r * 0.8, y], [x, y + r * 0.25]], C[1])}${Q([[x, y - r], [x + r * 0.8, y], [x, y + r * 0.25]], C[2])}${Q([[x - r * 0.8, y], [x, y + r], [x, y + r * 0.25]], C[0])}${Q([[x + r * 0.8, y], [x, y + r], [x, y + r * 0.25]], C[1])}</g>`;
        return O(48, 56, 24) + O(73, 74, 9) + `<path d="M64 34 l2 -5 l2 5 l-2 5 Z M58 32 h20 M68 22 v20" stroke="#ffffff" stroke-width="0" fill="#ffffff"/>`; }
      case "grenat": { // dodécaèdre rhombique : hexagone et losanges
        const R = 20, cx = 50, cy = 62, H = [...Array(6)].map((_, i) => [cx + R * Math.cos(Math.PI / 6 + (i * Math.PI) / 3), cy + R * Math.sin(Math.PI / 6 + (i * Math.PI) / 3)]);
        return Q(H, C[0]) + Q([H[3], H[4], H[5], [cx, cy]], C[2]) + Q([H[5], H[0], H[1], [cx, cy]], C[1]) + `<circle cx="72" cy="80" r="7" fill="${C[1]}"/><circle cx="70" cy="78" r="2.4" fill="${C[2]}"/>`;
      }
      case "malachite": case "azurite": { // grappe arrondie à bandes
        const B = [[38, 72, 15], [58, 70, 17], [48, 56, 13], [70, 78, 9]];
        return B.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C[0]}"/><circle cx="${x}" cy="${y}" r="${(r * 0.68).toFixed(1)}" fill="none" stroke="${C[1]}" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="${(r * 0.34).toFixed(1)}" fill="none" stroke="${C[2]}" stroke-width="2"/>`).join("")
          + (id === "azurite" ? P(66, 64, 7, 12, 25, ["#1b2a7a", "#3048b8", "#9fb0f0"]) : "");
      }
      case "opale": return `<ellipse cx="50" cy="66" rx="24" ry="17" fill="${C[1]}" stroke="${C[0]}" stroke-width="2"/>` + [["#7fd1e8", 40, 62, 7], ["#ffb3d9", 56, 60, 6], ["#b6f0a0", 52, 72, 6], ["#ffe08a", 62, 70, 4], ["#c7a6ff", 42, 72, 4]].map(([c, x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".8"/>`).join("") + `<ellipse cx="44" cy="58" rx="8" ry="3" fill="#ffffff" opacity=".8"/>`;
      case "agate": return [24, 19, 14, 9, 4].map((r, i) => `<ellipse cx="50" cy="64" rx="${r * 1.2}" ry="${r}" fill="${C[i % 3]}"/>`).join("") + `<ellipse cx="50" cy="64" rx="3" ry="2.4" fill="#ffffff" opacity=".8"/>`;
      case "lapis": case "turquoise": {
        const g = Q([[26, 80], [30, 56], [46, 46], [66, 50], [76, 64], [72, 82]], C[0]) + Q([[30, 56], [46, 46], [66, 50], [52, 60]], C[1]);
        return g + (id === "lapis" ? [[40, 62], [58, 66], [50, 74], [64, 58], [36, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${C[2]}"/>`).join("") + `<path d="M34 70 Q48 64 62 72" stroke="#ffffff" stroke-width="1.4" fill="none" opacity=".5"/>`
          : `<path d="M32 66 L44 60 L52 68 L64 60 M44 60 L46 50 M52 68 L50 80" stroke="#2b3a3a" stroke-width="1.3" fill="none" opacity=".55"/>`);
      }
      default: return P(50, 80, 18, 38, 0, C);
    }
  },
  // silhouette : toute couleur propre du dessin ramenée à l'un des trois gris, selon sa clarté
  gris(t) { return t.replace(/#[0-9a-f]{6}/gi, (c) => { const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), l = 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]; return this.GRIS[l < 110 ? 0 : l < 190 ? 1 : 2]; }); },
  /* 15.12 : fr = part du cristal déjà formée (0 à 1, facettes gagnées / facettes) : la pierre grise se colore de bas en haut,
     comme un cristal qui pousse ; on = minéral complet. */
  svg(id, on, px = 60, fr = 0) {
    const C = on ? this.PAL[id] || this.GRIS : this.GRIS, G = on || fr > 0 ? ["#8d8478", "#a89e90"] : ["#c3c7cc", "#d3d6da"];
    const grow = !on && fr > 0 ? (() => { const k = "mc" + id + Math.round(fr * 100), y = (90 - 62 * fr).toFixed(1); return `<clipPath id="${k}"><rect x="0" y="${y}" width="100" height="${(100 - +y).toFixed(1)}"/></clipPath><g clip-path="url(#${k})">${this.forme(id, this.PAL[id] || this.GRIS)}</g>`; })() : "";
    return `<svg class="min-ic${on ? "" : " off"}${grow ? " grow" : ""}" viewBox="0 0 100 100" width="${px}" height="${px}" aria-hidden="true">${this.gangue(G)}<g${on ? "" : ' opacity=".75"'}>${on ? this.forme(id, C) : this.gris(this.forme(id, C))}</g>${grow}</svg>`;
  },
  /* ---- 15.12 (décision de l'enseignant) : les badges fondus dans les minéraux, « cristal qui pousse » ----
     Chaque minéral se forme facette par facette ; chaque facette = un vrai pas. La DERNIÈRE facette est la règle du minéral
     (inchangée : le minéral est trouvé quand elle l'est). Les petits badges deviennent les premières facettes des minéraux
     communs (b:<badge> : gagnée si le badge l'est, state.badges, jamais retiré) ; ailleurs, des paliers de la même mesure (records
     et cumuls : ils ne baissent pas). Une facette gagnée est notée (state.mineraux.fac, date) et ne se perd JAMAIS. Pas de
     hasard, pas de monnaie, pas de message à chaque facette (le message bref reste réservé au minéral complet).
     Les badges de chapitre (th-*) deviennent les cristaux des GÉODES : une géode par grand thème (chThemes, src/app.js). */
  FAC: {
    fluorite: [["b:premier", "Première séance"], ["b:serie3", "Filon de 3 jours"], ["b:semaine", "5 jours dans une même semaine"], ["best:7", "Filon de 7 jours"]],
    calcite: [["b:comp5", (fr) => (fr ? "Une compétence bien maîtrisée" : "Une compétence à 5")], ["b:notion", "Une notion maîtrisée"], ["mx:5", "5 notions maîtrisées"], ["b:expert", (fr) => (fr ? "Une compétence parfaitement maîtrisée" : "Une compétence à 6")], ["mx:10", "10 notions maîtrisées"]],
    quartz: [["b:lecteur", "10 rappels de cours ouverts"], ["b:compris", "Comprendre après « pas compris » (3 réussites de suite)"], ["ret:1", "1 notion retenue 4 semaines"], ["ret:3", "3 notions retenues 4 semaines"]],
    /* 15.12 (décision de l'enseignant, règle du 06.12 v3 : rien de simulable par une erreur volontaire) : « réussites au deuxième
       essai » et « Remonter une compétence » retirées de la Pyrite ; du travail positif à la place */
    pyrite: [["b:d3", "5 difficultés 3 du premier coup"], ["wk:1", "1 problème de la semaine fini"], ["wk:2", "2 problèmes de la semaine finis"], ["wk:3", "3 problèmes de la semaine finis"]],
    turquoise: [["b:testeur", "Donner un avis (👍 / 👎 ou commentaire)"], ["cur:10", "10 trésors cachés"], ["cur:20", "20 trésors cachés"], ["cur:30", "30 trésors cachés"]],
    azurite: [["b:mois", "4 semaines pleines"], ["b:rentree", "Reprendre après une pause de 10 jours"], ["w3:5", "5 semaines à 3 jours"], ["b:s50", "50 jours d'entraînement"]],
  },
  /* facettes d'un minéral : [{ k, label, on }] ; la dernière = la règle du minéral. Les gagnées sont notées (jamais retirées). */
  facets(state, x, c) {
    this.noms(); c = c || Mineraux.ctx(state);
    const m = Mineraux.of(state), F = (m.fac = m.fac && typeof m.fac === "object" && !Array.isArray(m.fac) ? m.fac : {}), mine = (F[x.id] = F[x.id] && typeof F[x.id] === "object" ? F[x.id] : {});
    const fr = !!(state.profile && state.profile.system === "FR"), B = state.badges || {}, [a, t] = x.f(c);
    let defs = this.FAC[x.id];
    if (!defs) { const st = [...new Set([Math.round(t / 4), Math.round(t / 2), Math.round((3 * t) / 4)])].filter((v) => v > 0 && v < t); defs = st.map((v) => ["n:" + v, v + " / " + t]); }
    const L = defs.map(([k, lab]) => { const [kind, v] = k.split(":"), ok = kind === "b" ? !!B[v] : kind === "n" ? a >= +v : (+c[kind] || 0) >= +v; return { k, label: typeof lab === "function" ? lab(fr) : lab, ok }; });
    L.push({ k: "fin", label: x.court, ok: a >= t });
    const done = !!m.got[x.id];
    for (const f of L) { if ((f.ok || done) && !mine[f.k]) mine[f.k] = day(); f.on = !!mine[f.k]; }
    return L;
  },
  /* Géodes (une par grand thème de l'année) : cristaux = chapitres dont toutes les notions ouvertes sont maîtrisées (ancien
     badge de chapitre th-*, gardé dans state.badges : rien de perdu). Géode ouverte quand tous ses chapitres sont cristallisés. */
  geodes(state) {
    const p = state.profile; if (!p || typeof Badges === "undefined" || typeof Engine === "undefined") return [];
    const B = state.badges || {}, cur = Engine.catalog(p).filter((c) => c.current), byLab = {};
    for (const th of Engine.themeOrder(cur, p)) byLab[Engine.themeLabel(th, p)] = th;
    const chs = (typeof progChapters === "function" ? progChapters().filter((c) => !c.older).map((c) => c.label) : Object.keys(byLab)).filter((l) => byLab[l]);
    const T = typeof chThemes === "function" ? chThemes(chs.map((label) => ({ label, ids: [] }))) : null;
    const G = T ? T.map((t) => ({ name: t.name, chs: t.chs.map((c) => c.label) })) : chs.map((l) => ({ name: typeof chNu === "function" ? chNu(l) : l, chs: [l] }));
    return G.map((g) => { const L = g.chs.map((l) => ({ label: typeof chNu === "function" ? chNu(l) : l, on: !!B["th-" + byLab[l]], d: B["th-" + byLab[l]] || null })); return { name: g.name, chs: L, k: L.filter((x) => x.on).length }; });
  },
  geodeSvg(k, n, px = 64) { /* coupe de géode : roche, cavité sombre, cristaux qui se colorent un à un (k / n) */
    const open = n && k >= n, fr = n ? k / n : 0, col = ["#7d5bd0", "#b597f0", "#e6dbff"], N = 9;
    const sp = [...Array(N)].map((_, i) => { const a = Math.PI + (i / (N - 1)) * Math.PI, on = i < Math.round(fr * N), bx = 50 + 25 * Math.cos(a), by = 64 + 18 * Math.sin(a), tx = 50 + 10 * Math.cos(a), ty = 64 + 6 * Math.sin(a), w = 5;
      return `<polygon points="${(bx - w * Math.sin(a)).toFixed(1)},${(by + w * Math.cos(a)).toFixed(1)} ${(bx + w * Math.sin(a)).toFixed(1)},${(by - w * Math.cos(a)).toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}" fill="${on ? col[i % 3] : "#7b7470"}"/>`; }).join("");
    return `<svg class="geo-ic${open ? " open" : ""}" viewBox="0 0 100 100" width="${px}" height="${px}" aria-hidden="true"><path d="M12 66 Q14 34 50 30 Q86 34 88 66 Z" fill="${fr > 0 ? "#8d8478" : "#a9adb4"}"/><path d="M20 66 Q22 42 50 39 Q78 42 80 66 Z" fill="#4a403a"/>${sp}<path d="M8 66 H92 Q90 80 50 82 Q10 80 8 66 Z" fill="${fr > 0 ? "#a89e90" : "#c3c7cc"}"/></svg>`;
  },
  css: `.min-sec summary{list-style:none;cursor:pointer}.min-sec summary::-webkit-details-marker{display:none}.min-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.min{display:flex;flex-direction:column;align-items:center;text-align:center;gap:1px;padding:4px 2px 6px;min-height:44px;min-width:44px;background:var(--min-bg,#f4f1ec);border:1.5px solid transparent;border-radius:12px;color:var(--ink);font:inherit;cursor:pointer;box-shadow:none}
.min[aria-pressed="true"]{border-color:#7a6a55}.min-n{font-weight:700;font-size:.8125rem;line-height:1.15}.min.off .min-n{color:var(--ink-soft)}.min-r{font-size:.6875rem;letter-spacing:1px;color:#8a7a62}.min.off .min-r{color:var(--ink-soft)}
.min-c{line-height:1.2;font-size:.75rem}.min-info{min-height:2.6em;border-top:1px dashed var(--line);padding-top:8px}.min-mini{display:flex;gap:2px;align-items:center}
.min-toast{display:flex;align-items:center;gap:8px;text-align:left}.min-toast svg{flex:none}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .min{--min-bg:#2b2925}}:root[data-theme="dark"] .min{--min-bg:#2b2925}
.min-f{font-size:.625rem;letter-spacing:1px;color:#8a7a62;line-height:1}.min.off .min-f{color:var(--ink-soft)}.min.pousse .min-n{color:var(--ink)}
.geo-h{margin-top:10px}.geo-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.geo{display:flex;flex-direction:column;align-items:center;text-align:center;gap:1px;padding:4px 2px 6px;min-height:44px;min-width:44px;background:var(--min-bg,#f4f1ec);border:1.5px solid transparent;border-radius:12px;color:var(--ink);font:inherit;cursor:pointer}.geo[aria-pressed="true"]{border-color:#7a6a55}.geo .min-n{font-size:.75rem}`,
  style() { if (!document.getElementById("min-css")) { const s = document.createElement("style"); s.id = "min-css"; s.textContent = this.css; document.head.appendChild(s); } },
  stars: (r) => "★".repeat(r),
  // Vitrine (Mon butin) : repliée ; le résumé montre le compte et les trois derniers minéraux gagnés.
  section(state, open) {
    this.style(); this.noms();
    const m = Mineraux.of(state), got = m.got, c = Mineraux.ctx(state), L = Mineraux.L, k = L.filter((x) => got[x.id]).length;
    const last = L.filter((x) => got[x.id]).sort((a, b) => (got[b.id] > got[a.id] ? 1 : got[b.id] < got[a.id] ? -1 : 0)).slice(0, 3);
    const cell = (x) => {
      const on = !!got[x.id], p = Mineraux.prog(state, x, c), rg = Mineraux.regle(x, state), F = this.facets(state, x, c), fk = F.filter((f) => f.on).length;
      /* 15.12 : facettes (◆ gagnée, ◇ à venir) ; au toucher : la liste des facettes, la dernière = la règle du minéral */
      const fl = F.map((f) => (f.on ? "✓ " : "○ ") + f.label).join(" · ");
      const info = on ? `${x.nom} (${MIN_RARE[x.r].toLowerCase()}) : trouvé le ${ddmm(got[x.id])}. ${rg}` : `${x.nom} (${MIN_RARE[x.r].toLowerCase()}) : ${rg} Facettes (${fk} sur ${F.length}) : ${fl}.${p[1] > 1 ? ` Où tu en es : ${p[0]} / ${p[1]}.` : ""}`;
      return `<button type="button" class="min${on ? "" : " off"}${!on && fk ? " pousse" : ""}" data-id="${x.id}" data-info="${esc(info)}" aria-label="${esc(info)}">${this.svg(x.id, on, 56, on ? 1 : fk / F.length)}<span class="min-n">${x.nom}</span><span class="min-f" aria-hidden="true">${F.map((f) => (f.on || on ? "◆" : "◇")).join("")}</span><span class="small muted min-c">${on ? ddmm(got[x.id]) : esc(x.court)}</span>${!on && p[1] > 1 ? `<span class="small muted min-c">${p[0]} / ${p[1]}</span>` : ""}</button>`;
    };
    const GE = this.geodes(state), geo = GE.length ? `<div class="eyebrow geo-h">Mes géodes</div><p class="small muted">Une géode par grand thème : chaque chapitre dont toutes les notions ouvertes sont maîtrisées y fait pousser un cristal. Tous ses chapitres : la géode s'ouvre.</p>
  <div class="geo-grid">${GE.map((g) => `<button type="button" class="geo${g.k >= g.chs.length ? " open" : ""}" data-info="${esc(g.name + " : " + g.chs.map((x) => (x.on ? "✓ " : "○ ") + x.label).join(" · ") + ".")}">${this.geodeSvg(g.k, g.chs.length, 56)}<span class="min-n">${esc(g.name)}</span><span class="small muted min-c">${g.k} / ${g.chs.length} chapitre${g.chs.length > 1 ? "s" : ""}</span></button>`).join("")}</div>` : "";
    return `<details class="card flat stack min-sec"${open ? " open" : ""}><summary class="spread"><h3>🪨 Ma vitrine de minéraux</h3><span class="min-mini">${last.map((x) => this.svg(x.id, true, 28)).join("")}<b>${k} / ${L.length}</b></span></summary>
  <p class="small muted">${k ? "Des pierres rares, trouvées par ton travail régulier. Une pierre trouvée reste dans ta vitrine pour toujours." : "Les minéraux récompensent le travail régulier : le premier demande quelques semaines. Sous chaque pierre, sa règle et où tu en es ; rien de ce que tu fais ne se perd."} Chaque pierre se forme facette par facette (◆) : une facette gagnée ne se perd jamais.</p>
  <div class="min-grid">${L.map(cell).join("")}</div>${geo}
  <p class="small muted min-info" aria-live="polite">Touche une pierre pour savoir comment la trouver.</p></details>`;
  },
  bind(root) {
    const info = root.querySelector(".min-info");
    root.querySelectorAll(".min[data-info], .geo[data-info]").forEach((x) => (x.onclick = () => { info.textContent = x.dataset.info; root.querySelectorAll(".min, .geo").forEach((y) => y.setAttribute("aria-pressed", y === x)); }));
  },
  // Message bref, jamais bloquant : un seul par séance (tous les minéraux de la séance dans le même message).
  toast(ids) {
    this.style(); this.noms();
    const xs = ids.map((id) => Mineraux.L.find((x) => x.id === id)).filter(Boolean);
    if (!xs.length) return;
    const t = document.createElement("div");
    t.className = "toast pop min-toast"; t.setAttribute("role", "status");
    t.innerHTML = this.svg(xs[0].id, true, 36) + `<span>${xs.length > 1 ? `${xs.length} nouveaux minéraux dans ta vitrine : ${xs.map((x) => x.nom).join(", ")}` : `Nouveau minéral dans ta vitrine : ${xs[0].nom}`}</span>`;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4000);
  },
};
// @paquet - (code commun : règles, compteurs, sauvegarde)
const MINERAUX = [
  // [id, rareté 1–5 (★), mesure (contexte) → [où, cible]] ; noms et règles en clair : paquet « x » (MinVue.T, plus haut).
  // 06.12 (décision de l'enseignant) : AUCUN recoupement avec les badges (src/badges.js : les badges récompensent le facile),
  // des minéraux durs dès le premier : plusieurs semaines de travail régulier ou un résultat exigeant (tools/mineraux.md).
  // 06.12 (v3, enseignant : « on pourrait le faire exprès ») : rien ne récompense l'erreur volontaire ni un niveau baissé exprès
  // (plus de pépites polies ni de compétence remontée) : seulement du travail positif, durable et difficile à simuler.
  ["quartz", 1, (c) => [c.ret, 5]],
  ["pyrite", 1, (c) => [c.wk, 5]],
  ["fluorite", 1, (c) => [c.best, 14]],
  ["calcite", 1, (c) => [c.mx, 15]],
  ["amethyste", 2, (c) => [c.best, 30]],
  ["malachite", 2, (c) => [c.wk, 10]],
  ["agate", 2, (c) => [c.d3s, 10]],
  ["topaze", 2, (c) => [c.d3n, 15]],
  ["citrine", 2, (c) => [c.ft, 2]],
  ["turquoise", 2, (c) => [c.cur, 40]],
  ["azurite", 3, (c) => [c.w3, 10]],
  ["tourmaline", 3, (c) => [c.c5, 8]],
  ["lapis", 3, (c) => [c.ret, 20]],
  ["opale", 3, (c) => [c.ft, 4]],
  ["grenat", 3, (c) => [c.mx, 40]],
  ["emeraude", 4, (c) => [c.best, 60]],
  ["saphir", 4, (c) => [c.wk, 20]],
  ["rubis", 4, (c) => [c.w3, 20]],
  ["diamant", 5, (c) => [c.w3, 30]],
];
const Mineraux = {
  L: MINERAUX.map(([id, r, f]) => ({ id, nom: id, r, court: "", regle: "", f })),
  of(state) {
    const m = state.mineraux && typeof state.mineraux === "object" && !Array.isArray(state.mineraux) ? state.mineraux : (state.mineraux = {});
    if (!m.got || typeof m.got !== "object") m.got = {};
    if (!m.n || typeof m.n !== "object") m.n = {};
    return m;
  },
  regle(x, state) { return typeof x.regle === "function" ? x.regle(!!(state && state.profile && state.profile.system === "FR")) : x.regle; },
  // Contexte : records et cumuls seulement (jamais une série en cours, qui pourrait retomber) ; les listes (semaines,
  // évaluations, compétences) ne font que grandir.
  ctx(state) {
    const m = this.of(state), n = m.n, b = typeof Badges !== "undefined" ? Badges.bc(state) : {}, st = state.streak || {};
    const add = (k, v) => { const L = (n[k] = Array.isArray(n[k]) ? n[k] : []); if (v && !L.includes(v)) L.push(v); return L; };
    const wh = Array.isArray(state.weeklyHist) ? state.weeklyHist.filter((e) => e && e.done).length : 0;
    // semaines d'au moins 3 jours (bc.weeks ne garde que 60 jours : liste propre, qui ne fait que grandir)
    for (const [w, k] of Object.entries(b.weeks || {})) if (k >= 3) add("w3", w);
    // Jour J : test complet terminé avec au moins 80 % de réponses justes, une fois par évaluation (clé = notions de l'évaluation)
    const FT = state.fullTest;
    if (FT && FT.done && Array.isArray(FT.rows) && FT.rows.length && Object.values(FT.res || {}).filter((x) => x === 1).length >= 0.8 * FT.rows.length) add("ftK", String(FT.key || FT.start || "?"));
    // compétences solides : note 5 ou plus (FR : bien maîtrisée) vue sans interruption depuis 28 jours ou plus, chacune comptée une fois
    const c5 = (n.c5 = n.c5 && typeof n.c5 === "object" && !Array.isArray(n.c5) ? n.c5 : {}), t = day(), lim = typeof addDays === "function" ? addDays(t, -28) : t;
    if (typeof compNote === "function") for (const [cid, rec] of Object.entries(state.comps || {})) { const v = compNote(rec); if (v !== null && v >= 5) { if (!c5[cid]) c5[cid] = t; if (c5[cid] <= lim) add("c5ok", cid); } else delete c5[cid]; }
    // notions maîtrisées : date où la maîtrise est vue pour la première fois (pour la rétention, onAnswer)
    const mxD = (n.mxD = n.mxD && typeof n.mxD === "object" && !Array.isArray(n.mxD) ? n.mxD : {});
    const mxOk = (x) => !!x && (typeof Engine !== "undefined" && Engine.mastered ? Engine.mastered(x) : !!x.mx);
    let mx = 0; for (const [id, x] of Object.entries(state.notions || {})) if (mxOk(x)) { mx++; if (!mxD[id]) mxD[id] = t; }
    return { best: Math.max(+st.best || 0, +st.count || 0), cur: add("curK").length, wk: Math.max(+n.wk || 0, wh), d3s: +n.d3b || 0,
      d3n: add("d3n").length, ret: add("ret").length, c5: add("c5ok").length, ft: add("ftK").length, w3: add("w3").length, mx };
  },
  prog(state, x, c) { const [a, t] = x.f(c || this.ctx(state)); return [Math.min(a, t), t]; },
  // Minéraux nouvellement gagnés (ajoutés à got avec la date du jour) ; un minéral gagné n'est jamais retiré.
  check(state) {
    if (!state || !state.profile) return [];
    const m = this.of(state), c = this.ctx(state), fresh = [];
    for (const x of this.L) { if (m.got[x.id]) continue; const [a, t] = x.f(c); if (a >= t) { m.got[x.id] = day(); fresh.push(x.id); } }
    return fresh;
  },
  // ---- Événements (compteurs cumulés) ----
  // série de questions de difficulté 3 (ou plus) réussies du premier coup ; la meilleure série est gardée (d3b)
  // rétention : réussite du premier coup sur une notion maîtrisée depuis 28 jours ou plus ; difficulté 3 du premier coup par notion
  onAnswer(state, d, first, id) {
    const n = this.of(state).n, L = (k) => (n[k] = Array.isArray(n[k]) ? n[k] : []);
    if (first && id && n.mxD && n.mxD[id] && typeof addDays === "function" && n.mxD[id] <= addDays(day(), -28) && !L("ret").includes(id)) L("ret").push(id);
    if (!(d >= 3)) return;
    n.d3s = first ? (+n.d3s || 0) + 1 : 0; n.d3b = Math.max(+n.d3b || 0, n.d3s);
    if (first && id && !L("d3n").includes(id)) L("d3n").push(id);
  },
  onCur(state, key) { const n = this.of(state).n, L = (n.curK = Array.isArray(n.curK) ? n.curK : []); if (key != null && !L.includes(String(key))) L.push(String(key)); }, // trésors DIFFÉRENTS
  onWeekly(state, wk) { const n = this.of(state).n; if (n.wkL !== wk) { n.wk = (+n.wk || 0) + 1; n.wkL = wk; } },
  // Sauvegarde par code (backup.js) : [minéraux gagnés en jours relatifs, compteurs]
  pack(s, off) { const m = s.mineraux; if (!m || !m.got) return null; const g = Object.fromEntries(Object.entries(m.got).map(([k, d]) => [k, off(d)])); const F = m.fac && typeof m.fac === "object" ? Object.fromEntries(Object.entries(m.fac).map(([k, o]) => [k, Object.fromEntries(Object.entries(o || {}).map(([f, d]) => [f, off(d)]))])) : null; /* 15.12 : facettes */ return Object.keys(g).length || Object.keys(m.n || {}).length || (F && Object.keys(F).length) ? (F && Object.keys(F).length ? [g, m.n || {}, F] : [g, m.n || {}]) : null; },
  unpack(s, a, on) { if (!Array.isArray(a) || !a[0] || typeof a[0] !== "object") return; s.mineraux = { got: Object.fromEntries(Object.entries(a[0]).map(([k, d]) => [k, on(d)])), n: a[1] && typeof a[1] === "object" ? { ...a[1] } : {} }; if (a[2] && typeof a[2] === "object") s.mineraux.fac = Object.fromEntries(Object.entries(a[2]).map(([k, o]) => [k, Object.fromEntries(Object.entries(o || {}).map(([f, d]) => [f, on(d)]))])); },
};
