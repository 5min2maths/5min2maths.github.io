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
    quartz: ["Quartz", "Entraîne-toi 3 jours", "S'entraîner 3 jours (pas forcément de suite)."],
    pyrite: ["Pyrite", "Garde ton filon 3 jours", "Garder ton filon 3 jours."],
    fluorite: ["Fluorite", "Polis 3 pépites", "Polir 3 pépites dans « À polir »."],
    calcite: ["Calcite", "Trouve 3 trésors cachés", "Trouver 3 trésors cachés (réponse juste)."],
    amethyste: ["Améthyste", "Garde ton filon 7 jours", "Garder ton filon 7 jours."],
    malachite: ["Malachite", "Finis un problème de la semaine", "Finir un problème de la semaine (La mine)."],
    topaze: ["Topaze", "Lis 5 histoires", "Lire 5 histoires des Chercheurs d'or."],
    agate: ["Agate", "Réussis 10 questions de difficulté 3", "Réussir 10 questions de difficulté 3 du premier coup."],
    citrine: ["Citrine", "Finis un sujet de préparation", "Faire un sujet de préparation jusqu'au bout (Jour J)."],
    azurite: ["Azurite", "Finis 4 problèmes de la semaine", "Finir 4 problèmes de la semaine (La mine)."],
    tourmaline: ["Tourmaline", "Polis 25 pépites", "Polir 25 pépites dans « À polir »."],
    lapis: ["Lapis-lazuli", "Fais remonter une compétence fragile", (fr) => (fr ? "Faire remonter une compétence très fragile jusqu'à bien maîtrisée." : "Faire remonter une compétence de 3 ou moins à 5 ou plus.")],
    opale: ["Opale", "Réussis un test complet", "Réussir au moins 80 % d'un test complet de Jour J."],
    turquoise: ["Turquoise", "Trouve 15 trésors cachés", "Trouver 15 trésors cachés (réponse juste)."],
    grenat: ["Grenat", "Entraîne-toi 30 jours", "S'entraîner 30 jours (pas forcément de suite)."],
    emeraude: ["Émeraude", "Garde ton filon 21 jours", "Garder ton filon 21 jours (le joker de filon compte)."],
    saphir: ["Saphir", "Maîtrise 10 notions", "Maîtriser 10 notions (réussies plusieurs jours différents)."],
    rubis: ["Rubis", "Entraîne-toi 60 jours", "S'entraîner 60 jours (pas forcément de suite)."],
    diamant: ["Diamant", "Entraîne-toi 100 jours", "S'entraîner 100 jours (pas forcément de suite)."],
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
  svg(id, on, px = 60) {
    const C = on ? this.PAL[id] || this.GRIS : this.GRIS, G = on ? ["#8d8478", "#a89e90"] : ["#c3c7cc", "#d3d6da"];
    return `<svg class="min-ic${on ? "" : " off"}" viewBox="0 0 100 100" width="${px}" height="${px}" aria-hidden="true">${this.gangue(G)}<g${on ? "" : ' opacity=".75"'}>${on ? this.forme(id, C) : this.gris(this.forme(id, C))}</g></svg>`;
  },
  css: `.min-sec summary{list-style:none;cursor:pointer}.min-sec summary::-webkit-details-marker{display:none}.min-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.min{display:flex;flex-direction:column;align-items:center;text-align:center;gap:1px;padding:4px 2px 6px;min-height:44px;min-width:44px;background:var(--min-bg,#f4f1ec);border:1.5px solid transparent;border-radius:12px;color:var(--ink);font:inherit;cursor:pointer;box-shadow:none}
.min[aria-pressed="true"]{border-color:#7a6a55}.min-n{font-weight:700;font-size:.8125rem;line-height:1.15}.min.off .min-n{color:var(--ink-soft)}.min-r{font-size:.6875rem;letter-spacing:1px;color:#8a7a62}.min.off .min-r{color:var(--ink-soft)}
.min-c{line-height:1.2;font-size:.75rem}.min-info{min-height:2.6em;border-top:1px dashed var(--line);padding-top:8px}.min-mini{display:flex;gap:2px;align-items:center}
.min-toast{display:flex;align-items:center;gap:8px;text-align:left}.min-toast svg{flex:none}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .min{--min-bg:#2b2925}}:root[data-theme="dark"] .min{--min-bg:#2b2925}`,
  style() { if (!document.getElementById("min-css")) { const s = document.createElement("style"); s.id = "min-css"; s.textContent = this.css; document.head.appendChild(s); } },
  stars: (r) => "★".repeat(r),
  // Vitrine (Mon butin) : repliée ; le résumé montre le compte et les trois derniers minéraux gagnés.
  section(state, open) {
    this.style(); this.noms();
    const m = Mineraux.of(state), got = m.got, c = Mineraux.ctx(state), L = Mineraux.L, k = L.filter((x) => got[x.id]).length;
    const last = L.filter((x) => got[x.id]).sort((a, b) => (got[b.id] > got[a.id] ? 1 : got[b.id] < got[a.id] ? -1 : 0)).slice(0, 3);
    const cell = (x) => {
      const on = !!got[x.id], p = Mineraux.prog(state, x, c), rg = Mineraux.regle(x, state);
      const info = on ? `${x.nom} (${MIN_RARE[x.r].toLowerCase()}) : trouvé le ${ddmm(got[x.id])}. ${rg}` : `${x.nom} (${MIN_RARE[x.r].toLowerCase()}) : ${rg}${p[1] > 1 ? ` Où tu en es : ${p[0]} / ${p[1]}.` : ""}`;
      return `<button type="button" class="min${on ? "" : " off"}" data-id="${x.id}" data-info="${esc(info)}" aria-label="${esc(info)}">${this.svg(x.id, on, 56)}<span class="min-n">${x.nom}</span><span class="min-r" aria-hidden="true">${this.stars(x.r)}</span><span class="small muted min-c">${on ? ddmm(got[x.id]) : esc(x.court)}</span>${!on && p[1] > 1 ? `<span class="small muted min-c">${p[0]} / ${p[1]}</span>` : ""}</button>`;
    };
    return `<details class="card flat stack min-sec"${open ? " open" : ""}><summary class="spread"><h3>🪨 Ma vitrine de minéraux</h3><span class="min-mini">${last.map((x) => this.svg(x.id, true, 28)).join("")}<b>${k} / ${L.length}</b></span></summary>
  <p class="small muted">Des pierres rares, trouvées par ton travail : chacune a sa règle. Une pierre trouvée reste dans ta vitrine pour toujours.</p>
  <div class="min-grid">${L.map(cell).join("")}</div>
  <p class="small muted min-info" aria-live="polite">Touche une pierre pour savoir comment la trouver.</p></details>`;
  },
  bind(root) {
    const info = root.querySelector(".min-info");
    root.querySelectorAll(".min[data-info]").forEach((x) => (x.onclick = () => { info.textContent = x.dataset.info; root.querySelectorAll(".min").forEach((y) => y.setAttribute("aria-pressed", y === x)); }));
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
  // [id, rareté 1–5 (★), mesure (contexte) → [où, cible]] ; noms et règles en clair : paquet « x » (MinVue.T, plus bas)
  ["quartz", 1, (c) => [c.days, 3]],
  ["pyrite", 1, (c) => [c.best, 3]],
  ["fluorite", 1, (c) => [c.pol, 3]],
  ["calcite", 1, (c) => [c.cur, 3]],
  ["amethyste", 2, (c) => [c.best, 7]],
  ["malachite", 2, (c) => [c.wk, 1]],
  ["topaze", 2, (c) => [c.hist, 5]],
  ["agate", 2, (c) => [c.d3, 10]],
  ["citrine", 2, (c) => [c.mk, 1]],
  ["azurite", 3, (c) => [c.wk, 4]],
  ["tourmaline", 3, (c) => [c.pol, 25]],
  ["lapis", 3, (c) => [c.pente, 1]],
  ["opale", 3, (c) => [c.ft, 1]],
  ["turquoise", 3, (c) => [c.cur, 15]],
  ["grenat", 3, (c) => [c.days, 30]],
  ["emeraude", 4, (c) => [c.best, 21]],
  ["saphir", 4, (c) => [c.mx, 10]],
  ["rubis", 4, (c) => [c.days, 60]],
  ["diamant", 5, (c) => [c.days, 100]],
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
  // Contexte : records et cumuls seulement (jamais une série en cours, qui pourrait retomber).
  ctx(state) {
    const m = this.of(state), n = m.n, b = typeof Badges !== "undefined" ? Badges.bc(state) : {}, st = state.streak || {};
    const wh = Array.isArray(state.weeklyHist) ? state.weeklyHist.filter((e) => e && e.done).length : 0;
    const co = Array.isArray(state.carnetOut) ? state.carnetOut.length : 0;
    // Jour J : test complet terminé avec au moins 80 % de réponses justes ; sujet de préparation fini (mémorisés : ils changent à chaque évaluation)
    const FT = state.fullTest;
    if (FT && FT.done && Array.isArray(FT.rows) && FT.rows.length && Object.values(FT.res || {}).filter((x) => x === 1).length >= 0.8 * FT.rows.length) n.ft = 1;
    if (state.mock && state.mock.done) n.mk = 1;
    const mx = Object.values(state.notions || {}).filter((x) => x && (typeof Engine !== "undefined" && Engine.mastered ? Engine.mastered(x) : x.mx)).length;
    return { days: +b.days || 0, best: Math.max(+st.best || 0, +st.count || 0), pol: Math.max(+n.pol || 0, co), cur: +n.cur || 0,
      hist: Array.isArray(state.histSeen) ? state.histSeen.length : 0, wk: Math.max(+n.wk || 0, wh), d3: +b.d3 || 0, mk: +n.mk || 0, ft: +n.ft || 0,
      pente: b.pente ? 1 : 0, mx };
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
  onPolish(state, k) { if (!(k > 0)) return; const n = this.of(state).n; if (!(+n.pol >= 0)) n.pol = Math.max(0, (Array.isArray(state.carnetOut) ? state.carnetOut.length : 0) - k); n.pol += k; }, // départ : pépites polies des 7 derniers jours (seule trace d'avant)
  onCur(state) { const n = this.of(state).n; n.cur = (+n.cur || 0) + 1; },
  onWeekly(state, wk) { const n = this.of(state).n; if (n.wkL !== wk) { n.wk = (+n.wk || 0) + 1; n.wkL = wk; } },
  // Sauvegarde par code (backup.js) : [minéraux gagnés en jours relatifs, compteurs]
  pack(s, off) { const m = s.mineraux; if (!m || !m.got) return null; const g = Object.fromEntries(Object.entries(m.got).map(([k, d]) => [k, off(d)])); return Object.keys(g).length || Object.keys(m.n || {}).length ? [g, m.n || {}] : null; },
  unpack(s, a, on) { if (!Array.isArray(a) || !a[0] || typeof a[0] !== "object") return; s.mineraux = { got: Object.fromEntries(Object.entries(a[0]).map(([k, d]) => [k, on(d)])), n: a[1] && typeof a[1] === "object" ? { ...a[1] } : {} }; },
};
