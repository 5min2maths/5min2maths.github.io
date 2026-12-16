// Chantier 11e · 4. Proportionnalité (15.11) : leçons actives (devine / manipule / retiens) et rappels de cours
// réécrits pour utemps, ucomp, vitesse, gquot. Chargé après active.js et lessons2.js.
// Rappels : une idée par phrase, exemples rédigés comme de petits corrigés, le piège le plus fréquent.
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
      "\\(v = \\frac{d}{t}\\), donc \\(d = v \\cdot t\\) et \\(t = \\frac{d}{v}\\). Les unités doivent aller ensemble : des km et des heures donnent des km/h. Une durée en heures et minutes s'écrit d'abord en heures décimales. Sur un graphe distance-temps, la vitesse est la pente : plus la droite est raide, plus on va vite. Sur un trajet en plusieurs parties, la vitesse moyenne est la distance totale divisée par la durée totale.",
      ["42 km en 1 h 45 min : \\(1{,}75\\ \\text{h}\\), donc \\(v = 42 : 1{,}75 = 24\\ \\text{km/h}\\).", "À 72 km/h pendant 25 min : \\(72 : 60 = 1{,}2\\) km par minute, donc \\(d = 1{,}2 \\cdot 25 = 30\\ \\text{km}\\).", "60 km à 72 km/h : \\(t = \\frac{60}{72} = \\frac{5}{6}\\ \\text{h}\\), soit \\(\\frac{5}{6} \\cdot 60 = 50\\ \\text{min}\\).", "Aller 120 km à 60 km/h (2 h), retour à 40 km/h (3 h) : \\(v = 240 : 5 = 48\\ \\text{km/h}\\)."],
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
    /* utemps : 16.12 (/contenu curseurs), ancienne barre à boutons − / + retirée : la leçon est celle de act_manip2.js (barre tirée au doigt, 23.11), qui l'écrasait. */
    // ---- Unités composées : le convertisseur à la main ----
    ucomp: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "En une heure (3600 s), on parcourt 3600 fois la distance d'une seconde. Comme 1 km = 1000 m, \\(1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}\\). Des m/s vers les km/h, on multiplie par 3,6. Des km/h vers les m/s, on divise par 3,6. Ce 3,6 ne sert QUE pour m/s ↔ km/h. Pour un débit ou une masse volumique, on convertit chaque unité séparément : \\(1\\ \\text{m}^3 = 1'000\\ \\text{L} = 1'000'000\\ \\text{cm}^3\\), donc \\(1\\ \\text{g/cm}^3 = 1\\ \\text{kg/L} = 1'000\\ \\text{kg/m}^3\\).", exemple: ["\\(30\\ \\text{m/s}\\) : en 1 h, 108'000 m, soit \\(108\\ \\text{km/h}\\).", "\\(90\\ \\text{km/h} = 90 : 3{,}6 = 25\\ \\text{m/s}\\).", "\\(12\\ \\text{L/min}\\) : en 1 h, 720 L, soit \\(0{,}72\\ \\text{m}^3\\text{/h}\\).", "\\(920\\ \\text{kg/m}^3 = 920'000\\ \\text{g}\\) pour \\(1'000'000\\ \\text{cm}^3\\), soit \\(0{,}92\\ \\text{g/cm}^3\\)."] },
      /* 05.12 (/contenu, audit du 04.12 : leçon partielle) : les questions de 11e portent aussi sur les débits et les masses volumiques) */
      plus: [{ d: "Un robinet a un débit de 12 L/min. Exprime ce débit en \\(\\text{m}^3\\text{/h}\\) (\\(1\\ \\text{m}^3 = 1'000\\ \\text{L}\\)).", ans: 0.72, ok: "En une heure : 12 · 60 = 720 L ; 720 L = 0,72 m³. Débit : 0,72 m³/h.", no: "D'abord le temps : en une heure, 60 fois plus de litres. Puis le volume : divise par 1000 pour des m³." },
        { d: "La glace a une masse volumique de \\(920\\ \\text{kg/m}^3\\). Exprime-la en \\(\\text{g/cm}^3\\).", ans: 0.92, ok: "920 kg = 920'000 g, et 1 m³ = 1'000'000 cm³ : 920'000 ÷ 1'000'000 = 0,92 g/cm³.", no: "Convertis séparément : les kg en g (× 1000), le m³ en cm³ (1 m³ = 1'000'000 cm³), puis divise." }],
      /* 16.12 (lecture critique 11e ch. 4, grave 2 : le Devine ne préparait que m/s ↔ km/h, alors que les N1–N3 portent sur
         les masses volumiques et les débits) : Devine sur 1 g/cm³ → kg/m³ (chaque unité séparément) ; la barre reste pour la vitesse. */
      predict: { q: "1 cm³ d'eau pèse 1 g. Combien pèse 1 m³ d'eau ?", choices: ["1 kg", "100 kg", "1'000 kg"], good: 2,
        why: "1 m³ = 1'000'000 cm³ : 1'000'000 g = 1'000 kg. Donc 1 g/cm³ = 1'000 kg/m³ : on convertit la masse ET le volume, chacun séparément." },
      defis: ["Trouve la vitesse en m/s qui fait exactement 36 km/h.", "Une voiture roule à 90 km/h : combien de m/s ?", "Quelle est la plus petite vitesse en m/s (nombre entier) qui dépasse 100 km/h ?"],
      /* 16.12 (/contenu curseurs) : plus de boutons − / + : on tire le bout d'une barre à double échelle (m/s en haut, km/h en
         bas, × 3,6) ; puis une question « à toi » tapée. Les repères km/h (50, 100, 150) ne donnent aucune réponse de défi. */
      play: (() => {
        const X = (v) => 20 + v * 6.2;
        const o = { W: 320, H: 98, aria: "barre à double échelle : mètres par seconde et kilomètres par heure",
          note: "Tire le bout rouge de la barre (ou flèches du clavier, 1 m/s par appui). En haut les m/s, en bas les km/h.",
          init: () => ({ v: 5 }),
          handles: (st) => [{ x: X(st.v), y: 50, label: st.v + " mètres par seconde", role: "slider", svg: '<rect x="-7" y="-22" width="14" height="44" rx="7" fill="var(--margin)" stroke="var(--paper)" stroke-width="2"/>', hit: { x: -22, y: -30, w: 44, h: 60 } }],
          move: (st, k, p) => { st.v = MANIP.clamp(Math.round((p.x - 20) / 6.2), 1, 45); },
          nudge: (st, k, dx, dy) => { st.v = MANIP.clamp(st.v + dx + dy, 1, 45); },
          draw: (st) => { let g = `<rect x="20" y="36" width="${45 * 6.2}" height="28" rx="6" fill="var(--grid)" stroke="var(--ink)" stroke-width="1.2"/><rect x="20" y="36" width="${(st.v * 6.2).toFixed(1)}" height="28" rx="6" fill="var(--blue)"/>`;
            for (let v = 0; v <= 45; v += 5) g += `<line x1="${X(v)}" y1="${v % 10 ? 28 : 24}" x2="${X(v)}" y2="36" stroke="var(--ink)"/>` + (v % 10 ? "" : `<text x="${X(v)}" y="18" text-anchor="middle" class="f-txt" font-size="10">${v} m/s</text>`);
            for (let k = 0; k <= 150; k += 10) g += `<line x1="${X(k / 3.6).toFixed(1)}" y1="64" x2="${X(k / 3.6).toFixed(1)}" y2="${k % 50 ? 70 : 76}" stroke="var(--warn)"/>` + (k % 50 ? "" : `<text x="${X(k / 3.6).toFixed(1)}" y="90" text-anchor="middle" class="f-txt" font-size="10" style="fill:var(--warn)">${k} km/h</text>`);
            return g; },
          out: (st) => `<b>${st.v} m/s</b> = ${st.v} · 3600 m par heure = <b>${dec(st.v * 3.6, 1)} km/h</b>`,
          hint: (st, s) => (s < 2 && st.v === [36, 90][s] ? st.v + " m/s, c'est " + dec(st.v * 3.6, 1) + " km/h : lis l'échelle du bas (en orange)." : s === 2 && st.v > 28 ? st.v + " m/s = " + dec(st.v * 3.6, 1) + " km/h dépasse bien 100 km/h… mais y a-t-il plus petit ?" : ""),
          goal: [(st) => (st.v === 10 ? "10 m/s : 36'000 m en une heure, soit 36 km/h. C'est le « × 3,6 »." : ""), (st) => (st.v === 25 ? "90 km/h = 90 ÷ 3,6 = 25 m/s. Des km/h vers les m/s, on divise par 3,6." : ""),
            (st) => (st.v === 28 ? "27 m/s = 97,2 km/h, mais 28 m/s = 100,8 km/h : c'est 28 m/s." : "")],
          ask: [{ q: "Un cycliste roule à 15 m/s. Combien de km/h ?", ans: 54, ok: "15 · 3,6 = 54 km/h.", no: "Des m/s vers les km/h, on multiplie par 3,6." },
            { q: "Une voiture roule à 72 km/h. Combien de m/s ?", ans: 20, ok: "72 ÷ 3,6 = 20 m/s.", no: "Des km/h vers les m/s, on divise par 3,6." }, null] };
        let f; return (box, onWin) => (f = f || manipLesson(o))(box, onWin);
      })(),
    },

    // ---- Vitesse : le point d'arrivée sur le graphe distance-temps ----
    /* 16.12 (/contenu curseurs ; enseignant, 15.12 soir : « pas de curseur +/− qui fait tâtonner ») : les boutons − / + de la
       vitesse et de la durée sont remplacés par un geste qui EST la notion : on glisse le point d'arrivée sur le graphe
       distance-temps (la vitesse = la pente du trajet), la route suit en haut ; puis une question « à toi » tapée. Lecture
       d'un point (défi 1), d'une droite de vitesse (défi 2), d = v · t avec des minutes (défi 3). Pas de vitesse moyenne sur
       deux trajets dans les défis (exclue en 10e). */
    vitesse: {
      predict: { q: "Une voiture fait l'aller à 60 km/h et le retour à 40 km/h (même route). Sa vitesse moyenne est…", choices: ["50 km/h", "moins de 50 km/h", "plus de 50 km/h"], good: 1,
        why: "Elle roule plus longtemps à 40 km/h qu'à 60 km/h : la moyenne penche vers 40. Avec 120 km : 2 h + 3 h, donc 240 km en 5 h = 48 km/h." },
      defis: ["Un scooter parcourt 150 km en 2 h 30 min. Place son point d'arrivée sur le graphe.", "Une voiture roule à 80 km/h (droite pointillée). Glisse le point sur sa droite jusqu'à 100 km.", "Un train roule à 120 km/h pendant 45 min. Place son point d'arrivée."],
      play: (() => {
        const X = (t) => 44 + t * 88, Y = (d) => 232 - d * 0.8, Ro = (d) => 26 + d * 1.4;
        const tx = (x, y, s, a, c) => `<text x="${x}" y="${y}" class="f-txt" text-anchor="${a || "middle"}" font-size="11"${c ? ` style="fill:${c}"` : ""}>${s}</text>`;
        const L = (x1, y1, x2, y2, c, w, da) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${da ? ` stroke-dasharray="${da}"` : ""}/>`;
        const hm = (t) => Math.floor(t) + " h " + two(Math.round((t % 1) * 60)) + " min";
        const dr = (v, c, lab) => { const t = Math.min(3, 200 / v); return L(X(0), Y(0), X(t), Y(v * t), c, 2, "6 4") + tx(X(t) - 4, Y(v * t) - 6, lab, "end", c); };
        const G = [[2.5, 150], [1.25, 100], [0.75, 90]];
        /* manipLesson (src/manip.js) appelée au premier affichage : une page sans manip.js charge quand même ce fichier */
        const o = { W: 320, H: 252, aria: "graphe distance-temps : point d'arrivée à glisser",
          note: "Glisse le point d'arrivée (ou flèches du clavier : 15 min, 10 km). La route, en haut, suit.",
          init: () => ({ t: 1, d: 30 }),
          handles: (st) => [{ x: X(st.t), y: Y(st.d), label: "arrivée : " + hm(st.t) + ", " + st.d + " km", role: "slider", color: "var(--margin)" }],
          move: (st, k, p) => { st.t = MANIP.snap((p.x - 44) / 88, 0.25, 0, 3); st.d = MANIP.snap((232 - p.y) / 0.8, 10, 0, 200); },
          nudge: (st, k, dx, dy) => { st.t = MANIP.clamp(st.t + dx / 4, 0, 3); st.d = MANIP.clamp(st.d + 10 * dy, 0, 200); },
          draw: (st, s) => {
            let g = "";
            for (let t = 0; t <= 3; t += 0.25) g += L(X(t), Y(0), X(t), Y(200), "var(--line)", t % 1 ? 0.5 : 1) + (t % 1 ? "" : tx(X(t), 246, t + " h"));
            for (let d = 20; d <= 200; d += 20) g += L(X(0), Y(d), X(3), Y(d), "var(--line)", d % 40 ? 0.5 : 1) + (d % 40 ? "" : tx(X(0) - 5, Y(d) + 4, d, "end"));
            g += L(X(0), Y(0), X(3), Y(0), "var(--ink)", 1.3) + L(X(0), Y(0), X(0), Y(204), "var(--ink)", 1.3) + tx(X(0) + 5, Y(200) - 4, "km", "start");
            if (s === 0) g += dr(40, "var(--warn)", "bus : 40 km/h");
            if (s === 1) g += dr(80, "var(--blue)", "80 km/h");
            g += L(X(st.t), Y(0), X(st.t), Y(st.d), "var(--margin)", 1, "3 3") + L(X(0), Y(st.d), X(st.t), Y(st.d), "var(--margin)", 1, "3 3") + L(X(0), Y(0), X(st.t), Y(st.d), "var(--margin)", 3);
            return g + L(Ro(0), 18, Ro(200), 18, "var(--ink-soft)", 6) + tx(Ro(0), 38, "0") + tx(Ro(200), 38, "200 km", "end") + `<rect x="${Ro(st.d) - 10}" y="5" width="20" height="11" rx="3" fill="var(--margin)"/>`; },
          out: (st) => `Arrivée : <b>${hm(st.t)}</b> = ${dec(st.t)} h · distance <b>${st.d} km</b>`,
          hint: (st, s) => { const [t, d] = G[s];
            if (s === 1) return st.d === 80 * st.t ? "Tu es sur la droite des 80 km/h : continue jusqu'à 100 km." : "Reste sur la droite pointillée : à 80 km/h, 80 km en 1 h, 160 km en 2 h.";
            return st.t === t ? (s ? "45 min = 0,75 h, c'est juste. En 1 h, 120 km : et en 0,75 h ?" : "La durée est juste : monte jusqu'à 150 km.")
              : st.d === d ? (s ? "90 km, oui ; mais en 45 min, soit 0,75 h (trois quarts d'heure)." : "150 km, oui. 2 h 30 min = 2,5 h : au milieu, entre 2 h et 3 h.")
              : s ? "45 min = 0,75 h ; la distance : d = v · t." : "La durée en abscisse (2 h 30 min), la distance en ordonnée (150 km)."; },
          goal: [
            (st) => (st.t === 2.5 && st.d === 150 ? "Sa droite est plus raide que celle du bus : il va plus vite. Sur un graphe distance-temps, la vitesse est la pente." : ""),
            (st) => (st.t === 1.25 && st.d === 100 ? "t = d ÷ v = 100 ÷ 80 = 1,25 h = 1 h 15 min : la durée se lit sous le point." : ""),
            (st) => (st.t === 0.75 && st.d === 90 ? "d = v · t = 120 · 0,75 = 90 km. La droite du train est la plus raide : c'est le plus rapide." : "")],
          ask: [{ q: "Quelle est la vitesse du scooter, en km/h ?", ans: 60, ok: "v = d ÷ t = 150 ÷ 2,5 = 60 km/h : en 1 h, sa droite monte de 60 km.", no: "Divise la distance par la durée en heures : 2 h 30 min = 2,5 h." },
            { q: "À 80 km/h, combien de minutes faut-il pour 140 km ?", ans: 105, ok: "t = 140 ÷ 80 = 1,75 h = 1 h 45 min = 105 min.", no: "t = d ÷ v donne des heures ; puis 0,75 h = 45 min." },
            { q: "À 120 km/h, combien de km en 1 h 15 min ?", ans: 150, ok: "1 h 15 min = 1,25 h ; d = 120 · 1,25 = 150 km.", no: "Écris d'abord la durée en heures (15 min = 0,25 h), puis d = v · t." }] };
        let f; return (box, onWin) => (f = f || manipLesson(o))(box, onWin);
      })(),
    },

    // ---- Masse volumique : fabrique un bloc ----
    gquot: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "Masse volumique : \\(\\rho = \\frac{m}{V}\\), donc \\(m = \\rho \\cdot V\\) et \\(V = \\frac{m}{\\rho}\\). Débit = volume ÷ durée ; si l'eau entre et sort en même temps, débit net = entrée − sortie. Avant de calculer, on met les unités d'accord (g et cm³, L et min).", exemple: ["Or : \\(19{,}3\\ \\text{g/cm}^3\\). 6 cm³ pèsent \\(19{,}3 \\cdot 6 = 115{,}8\\ \\text{g}\\).", "Glace : \\(0{,}92\\ \\text{g/cm}^3\\). Un glaçon de 46 g : \\(V = 46 : 0{,}92 = 50\\ \\text{cm}^3\\)."] },
      predict: { q: "Qu'est-ce qui est le plus lourd : 100 cm³ de bois (0,6 g/cm³) ou 10 cm³ de fer (7,9 g/cm³) ?", choices: ["Le bois", "Le fer", "C'est pareil"], good: 1,
        why: "Masse = masse volumique · volume : le bois pèse 0,6 · 100 = 60 g, le fer 7,9 · 10 = 79 g. Le fer gagne, avec dix fois moins de volume." },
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
            <div class="small muted">1 cm³ ${/^[aeiou]/.test(nom) ? "d'" : "de "}${nom} pèse ${dec(rho)} g · chaque carré = 1 cm³</div>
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
  /* 16.12 (/contenu curseurs) : figure à curseur du rappel « vitesse » (DYN.vitesse, 13.11) retirée : le rappel d'une question
     ne garde que la théorie (règle du 15.12) ; le geste est dans la leçon (point d'arrivée sur le graphe distance-temps). */
})();
