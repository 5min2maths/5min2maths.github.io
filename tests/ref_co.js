/* Référentiel du CO dans « Mes compétences » (25.11, phase CO ; 30.11 : référentiel cycle, tools/ref_co.py, src/ref_co.js).
   Compétences par année (= fichier généré) ; 09.12 : rangées par chapitre dans « Ma progression » (code officiel en petit), note 1–6,
   « Me tester », « travaillée en classe », années précédentes du cycle repliées, leçons accessibles, compteurs de la
   carte, state.comps intact, rien ne dépasse à 360 px ; profils Collège, MP et France inchangés. */
(function () {
  const out = [], bad = [];
  const ok = (c, m) => { if (!c) bad.push(m); };
  /* Comptes de tools/ref_co.py (30.11, référentiel cycle) : 245 compétences ; 9e 75, 10e 84, 11e 86 (une année chacune). */
  const EXP = [[9, 75], [10, 84], [11, 86]];
  const THEMES = ["Nombres et opérations", "Grandeurs et mesures", "Fonctions et algèbre", "Espace"]; /* 30.11 : grands thèmes, pas les chapitres du plan de cheminement */
  const P = (grade) => ({ system: "CH", grade, track: "college", minutes: 5 });
  const overflow = () => {
    const R = app.getBoundingClientRect().right + 0.5, xs = [];
    app.querySelectorAll("*").forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && r.right > R) xs.push((e.className || e.tagName) + " " + (e.textContent || "").slice(0, 40)); });
    return xs;
  };
  const fresh = (p) => { state = Engine.newState(p); Engine.autoInit(state); state.placed = true; };
  try {
    ok(REF_CO.c.length === 245, "245 compétences dans REF_CO (" + REF_CO.c.length + ")");
    ok(REF_CO.c.every((c) => c[5] >= 9 && c[5] === c[6] && c[6] <= 11), "une seule année par compétence, dans 9e–11e");
    ok(JSON.stringify(REF_CO.th) === JSON.stringify(THEMES), "groupes = grands thèmes NO, GM, FA, ES : " + REF_CO.th.join(", "));
    ok(REF_CO.c.every((c) => /^MSN 3[1-5]$/.test(c[7])), "champ du PER sur chaque compétence");
    ok(REF_CO.c.every((c) => !/\b(CT|LC|LS)\b|si le temps|^Savoir /.test(c[4])), "intitulés sans section ni « Savoir »");
    ok(REF_CO.c.every((c) => ({ "MSN 32": 0, "MSN 34": 1, "MSN 33": 2, "MSN 31": 3 })[c[7]] === c[2]), "thème = champ du PER (DO : diagrammes MSN 33, probabilités MSN 32)");
    const ids = new Set(NOTIONS.map((n) => n.id));
    for (const [g, n] of EXP) {
      const p = P(g), L = Referentiel.list(p);
      ok(Referentiel.of(p) === "CO", g + "e : référentiel CO");
      ok(L.length === n && L.length === REF_CO.c.filter((c) => c[5] <= g && g <= c[6]).length, g + "e : " + L.length + " items au lieu de " + n);
      const linked = L.filter(Referentiel.hasQuestions);
      ok(linked.every((r) => r.links.every((s) => ids.has(s.split("@")[0]) && GEN[s.split("@")[0]])), g + "e : notion rattachée sans générateur");
      const sans = linked.filter((r) => !Referentiel.plan(p, r).length).map((r) => r.code);
      ok(!sans.length, g + "e : rattaché sans question : " + sans.join(", "));
      out.push(g + "e " + L.length + " (" + linked.length + " avec questions)");
    }
    /* Années précédentes : chaque item n'apparaît qu'une fois sur l'écran d'un élève de 11e. */
    const all11 = [11, 10, 9].flatMap((y) => Referentiel.list(P(11), y).map((r) => r.code));
    ok(all11.length === 245 && new Set(all11).size === 245, "11e : 245 compétences en tout, sans doublon (" + all11.length + ")");
    /* Écran 10e */
    fresh(P(10));
    const r1 = Referentiel.list(state.profile).find((r) => Referentiel.hasQuestions(r) && Referentiel.plan(state.profile, r).length);
    const cid = Referentiel.cids(r1)[0];
    state.comps = { [cid]: { r: [1, 1, 0, 1, 1], n: 5, last: "2026-11-24" } };
    const before = JSON.stringify(state.comps);
    ok(Referentiel.note(state, r1) !== null, "10e : note calculée depuis state.comps");
    /* 09.12 (décision de l'enseignant : « Ma progression » remplace « Mes compétences ») : le référentiel est RANGÉ PAR CHAPITRE
       (lignes « Je sais… » des chapitres de l'année, code officiel en petit) ; ce qu'aucun chapitre ne reprend est dans
       « Autres compétences du programme » (« travaillée en classe » sans question) ; plus de grands thèmes à l'écran. */
    screenComps(); app.querySelectorAll("details:not(.bdg-sec)").forEach((d) => (d.open = true)); /* 09.12 : chapitres et aide repliés */ 
    let t = app.innerText;
    const yr = (e) => !e.closest(".pg-olds"), codesY = new Set([...app.querySelectorAll(".js-code, .pg-others .rcomp > span[title]")].filter(yr).map((e) => e.getAttribute("title") || e.textContent.trim()));
    const L10 = Referentiel.list(state.profile), lost = L10.filter((r) => !codesY.has(r.code)).map((r) => r.code);
    ok(L10.length === 84 && !lost.length, "10e : les 84 compétences de l'année rangées dans Ma progression (absentes : " + lost.slice(0, 5).join(" ") + ")");
    ok(!/MSN 3\d/.test(app.textContent), "10e : aucune mention « MSN 3x » à l'écran (30.11 soir, décision de l'enseignant)");
    /* 09.12 après-midi (/app, « Je sais… » validés, src/jesais.js) : le texte affiché est celui du « Je sais… » (maquette), le code en petit */
    ok(!!app.querySelector('.js-code[title="' + r1.code + '"]') && !!app.querySelector('.js-code[title="' + r1.code + '"]').closest(".js-row").querySelector(".jl").textContent.trim(), "10e : « Je sais… » affiché, code officiel en petit (" + r1.code + ")");
    ok(/note de 1 à 6/.test(t) && !/maîtrise|positionn/.test(t), "10e : notes 1–6, pas de vocabulaire LSU");
    app.querySelectorAll("details").forEach((d) => (d.open = true));
    const notes = [...app.querySelectorAll(".js-row .note")];
    ok(notes.length && notes.some((e) => /^\d/.test(e.textContent.trim())), "10e : une note chiffrée affichée");
    /* 09.12 après-midi : plus de bloc « Autres compétences » ; une ligne sans question est grise (« bientôt » / « en classe »), sans note ni « Me tester » */
    const ns = [...app.querySelectorAll(".js-off-row")];
    ok(ns.length > 0 && ns.every((e) => !e.querySelector(".note") && !e.querySelector(".jstest") && /^(bientôt|en classe)$/.test(e.querySelector(".tag").textContent)), "10e : " + ns.length + " lignes grises, ni note ni « Me tester »");
    ok(app.querySelectorAll(".pg-olds").length === 1 && /Révision/.test(app.querySelector(".pg-olds summary").textContent), "10e : un bloc « Révision » (9e)");
    screenComps(); ok(!app.querySelector(".pg-olds").open, "10e : années précédentes repliées");
    app.querySelectorAll("details").forEach((d) => (d.open = true));
    let xs = overflow(); ok(!xs.length, "10e : débordement à 360 px : " + xs.slice(0, 3).join(" | "));
    ok(JSON.stringify(state.comps) === before, "state.comps intact à l'affichage");
    let card = progCard().replace(/<[^>]+>/g, "");
    ok(/« Je sais… » consolidés cette année/.test(card) && /Voir ma progression/.test(card), "progCard 10e : " + card.replace(/\s+/g, " ").slice(0, 160));
    /* « Me tester » : sur la ligne « Je sais… » qui porte le code (dans son chapitre) */
    const row1 = app.querySelector('.js-code[title="' + r1.code + '"]'), b = row1 && row1.closest(".js-row").querySelector(".jstest");
    ok(!!b, "bouton Me tester sur " + r1.code);
    if (b) {
      b.click();
      ok(session && session.ctest && session.ctest.row && session.ctest.row.codes.includes(r1.code) && session.plan.length === 3, "Me tester : 3 questions"); /* 09.12 après-midi : sur le « Je sais… » qui porte le code */
      const cat = new Set(Engine.catalog(P(10)).map((c) => c.id));
      ok(session.plan.every((x) => cat.has(x.split("|")[0])), "Me tester : notions du catalogue de l'élève (" + session.plan.join(", ") + ")");
      ok(ctestNote(session.ctest) === Referentiel.note(state, session.ctest.row.ref), "bilan du test : note du « Je sais… » (ses codes réunis, 09.12)");
      session = null;
    }
    /* 26.11 (décision de l'enseignant, n° 15) : plus de ligne « Leçons » dans « Mes compétences » au CO */
    screenComps();
    ok(!app.querySelector(".lopen") && !app.querySelector("details.rles"), "10e : pas de ligne « Leçons » dans Ma progression");
    /* Chaque année : chapitres d'autres années repliés à part, rien ne dépasse à 360 px (tout déplié), toutes les compétences rangées. */
    for (const [g, n] of EXP) {
      fresh(P(g)); screenComps();
      ok(app.querySelectorAll(".pg-olds").length <= 1, g + "e : un bloc replié au plus");
      app.querySelectorAll("details").forEach((e) => (e.open = true));
      xs = overflow(); ok(!xs.length, g + "e : débordement à 360 px : " + xs.slice(0, 3).join(" | "));
      const cs = new Set([...app.querySelectorAll(".js-code, .pg-others .rcomp > span[title]")].filter(yr).map((e) => e.getAttribute("title") || e.textContent.trim()));
      const Lg = Referentiel.list(state.profile); ok(Lg.length === n && Lg.every((r) => cs.has(r.code)), g + "e : " + Lg.filter((r) => !cs.has(r.code)).length + " compétences de l'année absentes de Ma progression");
    }
    /* 29.11 (règle de l'enseignant du 28.11 : le Jour J doit couvrir TOUT le plan d'études du chapitre, sinon un élève croit
       être prêt sans s'être testé sur tout ; mission « factorisation 11e et Jour J ») : 11e.
       (a) chaque item du PER de 11e rattaché à des notions en a au moins une dans un chapitre de 11e (cochable au Jour J) ;
       (b) chaque compétence (ou technique, TECH) d'une notion de chapitre de 11e donne une question de 11e au test complet ;
       (c) « 5. Calcul littéral » : items 33-LI1 à LI10 (sauf LI6, 10e) tous présents, sous-groupes CL1 / CL2 = le chapitre,
           ordre du cours, la preuve (33-LI10, demoalg) au chapitre ; (d) factor : chaque niveau mélange au moins 3 techniques. */
    {
      fresh(P(11)); const cat = Engine.catalog(state.profile).filter((c) => c.current && /^CO\.11C/.test(c.theme)), inCh = new Set(cat.map((c) => c.id));
      const items = REF_CO.c.filter((c) => c[5] <= 11 && 11 <= c[6]), q = REF_CO.q;
      /* items nouveaux en 11e : une notion dans un chapitre de 11e ; items du cycle (9e–11e, 10e–11e) : une notion de l'année
         (chapitre de 11e ou reprise d'un chapitre de 10e), sinon ils sont travaillés les années précédentes (compté, pas un échec) */
      const cur = new Set(Engine.catalog(state.profile).filter((c) => c.current).map((c) => c.id)), has = (c, S) => (q[c[0]] || []).some((s) => S.has(s.split("@")[0]));
      const lost = items.filter((c) => c[5] === 11 && (q[c[0]] || []).length && !has(c, inCh)).map((c) => c[0]);
      ok(!lost.length, "Jour J 11e : items nouveaux en 11e sans notion dans un chapitre de 11e : " + lost.join(", "));
      out.push("items du cycle hors année en 11e : " + items.filter((c) => c[5] < 11 && (q[c[0]] || []).length && !has(c, cur)).length);
      const DROP_OK = ["demoalg#3", "demoalg#4"]; // diviseur toujours présent, critères par 7 et 9, absurde : Collège
      const miss = [];
      for (const th of [...new Set(cat.map((c) => c.theme))]) {
        const ids = cat.filter((c) => c.theme === th).map((c) => c.id);
        state.prep = { ids, date: addDays(day(), 6) }; state.fullTest = null;
        const F = ftState(true), have = new Set(F.rows.map((r) => r.cid));
        /* 30.11 (intitulés du référentiel au Jour J) : chaque compétence du référentiel touchée par le chapitre a sa ligne ;
           une notion sans compétence garde ses lignes (techniques / savoir-faire). */
        const per = jjPer(ids), all = per.flat();
        /* 30.11 soir : test complet ≈ 15 min, FT_MAX (24) questions au plus ; chaque compétence du référentiel d'abord */
        ok(F.rows.length <= FT_MAX, th + " : " + F.rows.length + " questions au test complet (24 au plus)");
        const nRef = all.filter((r) => r.pairs).length; /* plus de 24 compétences (chapitre 1 : reprises de 9e–10e) : celles de 11e d'abord */
        for (const r of all) if (!have.has(r.cid) && !DROP_OK.includes(r.cid) && (r.pairs ? nRef <= FT_MAX || /^(ref:11|js:)/.test(r.cid) : all.length <= FT_MAX)) miss.push(th + " " + r.cid);
        ok(F.rows.some((r) => /^(ref|js):/.test(r.cid)), th + " : lignes du référentiel (ou « Je sais… » validés, 09.12 après-midi) au test complet");
        for (const r of F.rows) if (!jjBuild(r, [2, 3, 1])) miss.push(th + " " + r.cid + " (aucune question)");
        out.push(th.slice(3) + " " + F.rows.length);
      }
      ok(!miss.length, "Jour J 11e : compétences absentes du test complet : " + miss.slice(0, 12).join(", "));
      /* 30.11 soir : plusieurs chapitres à la fois (Calcul littéral, Équations, Angles) : 24 questions au plus, chaque compétence
         du plan d'études d'abord (si elles tiennent), puis les niveaux ; ordre du cours conservé. */
      { const ids3 = cat.filter((c) => /^CO\.11C0[567]$/.test(c.theme)).map((c) => c.id); state.prep = { ids: ids3, date: addDays(day(), 6) }; state.fullTest = null;
        const all3 = atAll(ids3), F3 = ftState(true), ref3 = all3.filter((r) => r.pairs), h3 = new Set(F3.rows.map((r) => r.cid));
        /* 09.12 après-midi (« Je sais… » validés) : 20 lignes pour ces 3 chapitres (< 24) : toutes au test complet */
        ok(F3.rows.length === FT_MAX || (all3.length <= FT_MAX && F3.rows.length >= all3.length), "test complet de 3 chapitres : " + F3.rows.length + " questions sur " + all3.length + " lignes (24 au plus)");
        /* 07.12 nuit (ftCap : chaque notion d'abord, par une ligne du référentiel) : toutes les questions sont des compétences du plan
           d'études tant qu'il en reste (aucune ligne de niveau à la place), et chaque notion du référentiel est interrogée */
        ok(ref3.length < FT_MAX || F3.rows.every((r) => r.pairs), "test complet : compétences du plan d'études d'abord");
        { const inRef = new Set(ref3.flatMap((r) => r.pairs.map(([i]) => i))), sure = new Set(F3.rows.filter((r) => r.pairs && r.pairs.every(([i]) => i === r.pairs[0][0])).map((r) => r.pairs[0][0])); /* 09.12 après-midi : notion d'une ligne « @notion » rangée sous la 1re notion du chapitre */
          ok(inRef.size > FT_MAX || [...inRef].every((i) => sure.has(i)), "test complet : notions sans question garantie " + [...inRef].filter((i) => !sure.has(i)).join(", ")); }
        /* 09.12 après-midi : ordre de la maquette « Je sais… » (= Ma progression) quand la classe en a une */
        const P3 = jjPer(ids3), ord = P3.order ? F3.rows.map((r) => P3.order.findIndex((x) => x.cid === r.cid.split("@")[0])) : F3.rows.map((r) => ids3.indexOf(r.id)); ok(ord.every((v, i) => !i || v >= ord[i - 1]), "test complet : ordre du cours conservé");
        state.prep = null; state.fullTest = null; }
      const ch5 = cat.filter((c) => c.theme === "CO.11C05").map((c) => c.id);
      /* 30.11 : compétences du chapitre « 5. Calcul littéral » de 11e (référentiel cycle) rattachées à des notions */
      for (const code of REF_CO.c.filter((c) => c[5] === 11 && /^11FA2\./.test(c[0]) && (q[c[0]] || []).length) /* chapitre 5 Calcul littéral du référentiel */.map((c) => c[0]))
        ok((q[code] || []).some((s) => ch5.includes(s.split("@")[0])), "Calcul littéral 11e : " + code + " sans notion au chapitre");
      const S = (typeof JJ_SUB !== "undefined" && JJ_SUB["CO.11C05"]) || [], sub = S.flatMap((s) => s.ids);
      ok(S.length === 2 && /1$/.test(S[0].label) && /2$/.test(S[1].label), "Calcul littéral 11e : sous-groupes CL1 et CL2");
      ok(ch5.every((id) => sub.includes(id)) && sub.every((id) => ch5.includes(id)), "Calcul littéral 11e : sous-groupes = chapitre (" + ch5.join(" ") + " / " + sub.join(" ") + ")");
      ok(sub.indexOf("distrib") < sub.indexOf("idrem") && sub.indexOf("idrem") < sub.indexOf("factor") && sub[sub.length - 1] === "demoalg" && sub[0] === "litelab", "Calcul littéral 11e : ordre du cours (" + sub.join(" ") + ")");
      for (const d of [1, 2, 3]) { const T = TECH.factor, hit = new Set();
        for (let s = 1; s <= 120; s++) { const qq = Engine.build("factor", d, s); const k = T.findIndex((x) => x[1].includes(qq.ctx)); ok(k >= 0, "factor " + d + " : forme sans technique (" + qq.ctx + ")"); hit.add(k); }
        ok(hit.size >= 3, "factor niveau " + d + " : " + hit.size + " techniques seulement (niveaux = difficulté, techniques mélangées)"); }
      /* 30.11 soir (décisions de l'enseignant) : trinôme x² + sx + p à partir du niveau 2 seulement (factor) ; « aucune / tous /
         x = 0 » à partir du niveau 2 en 11e (eq1) ; demoalg : « Prouver » en 11e, statut « vu » en 1re Collège. */
      { const at = (id, d, re) => { let n = 0; for (let s = 1; s <= 300; s++) if (re.test(Engine.build(id, d, s).ctx || "")) n++; return n; };
        ok(!at("factor", 1, /^trinome-pos$/), "factor 1 : trinôme servi au niveau 1 (" + at("factor", 1, /^trinome-pos$/) + " sur 300)");
        ok(at("factor", 2, /^trinome-pos$/) > 0, "factor 2 : trinôme à petits nombres positifs absent du niveau 2");
        ok(!at("eq1", 1, /^cas-(zero|aucune|tous)$/), "eq1 11e niveau 1 : « aucune / tous / x = 0 » servi (" + at("eq1", 1, /^cas-(zero|aucune|tous)$/) + " sur 300)");
        ok(at("eq1", 2, /^cas-(zero|aucune|tous)$/) > 0, "eq1 11e niveau 2 : « aucune / tous / x = 0 » absent");
        const c11 = Engine.catalog(state.profile).find((c) => c.id === "demoalg"); ok(c11 && c11.label === "Prouver", "demoalg 11e : libellé « Prouver » (" + (c11 && c11.label) + ")");
        const st0 = state; fresh({ system: "CH", grade: 12, track: "college", minutes: 5 }); ok(state.notions.demoalg && state.notions.demoalg.status === "vu", "demoalg 1re Collège : statut « vu » (" + (state.notions.demoalg || {}).status + ")"); state = st0; }
      /* 29.11 (mission « Équations 1 de 11e prêt pour le test ») : « 6. Équations » en sous-groupes
         Équations 1 / 2 (= le chapitre, ordre du cours) ; 33-EQ1, 33-EQ4, 33-EQ7 dans Équations 1 ; chaque niveau de eq1, eqfrac,
         formule, probeq ne tire que des formes de 11e et mélange au moins 3 techniques (TECH de 11e). */
      const ch6 = cat.filter((c) => c.theme === "CO.11C06").map((c) => c.id), S6 = (typeof JJ_SUB !== "undefined" && JJ_SUB["CO.11C06"]) || [], sub6 = S6.flatMap((s) => s.ids);
      ok(S6.length >= 1 && S6[0].label === "Équations 1", "Équations 11e : sous-groupe Équations 1 en tête");
      ok(sub6.every((id) => ch6.includes(id)) && (S6.length < 2 || ch6.every((id) => sub6.includes(id))), "Équations 11e : sous-groupes = chapitre (" + ch6.join(" ") + " / " + sub6.join(" ") + ")"); /* Équations 2 : lot B */
      ok(S6[0] && S6[0].ids.join() === "eq1,eqfrac,formule,probeq", "Équations 1 : ordre du cours (" + (S6[0] ? S6[0].ids.join(" ") : "") + ")");
      for (const code of ["11FA3.01", "11FA3.02", "11FA3.03", "11FA3.04"]) ok((q[code] || []).some((s) => S6[0] && S6[0].ids.includes(s.split("@")[0])), "Équations 1 : " + code + " sans notion au sous-groupe");
      for (const id of ["eq1", "eqfrac", "formule", "probeq"]) { const T = TECH[id];
        ok(Array.isArray(T) && T.length >= 4, id + " 11e : techniques (TECH) de 11e");
        if (T) for (const d of [1, 2, 3]) { const hit = new Set();
          for (let s = 1; s <= 150; s++) { const qq = Engine.build(id, d, s); ok((qq.co || []).includes(11), id + " " + d + " : forme hors 11e servie (" + qq.ctx + ")"); const k = T.findIndex((x) => x[1].includes(qq.ctx)); ok(k >= 0, id + " " + d + " : forme sans technique (" + qq.ctx + ")"); hit.add(k); }
          ok(hit.size >= 3, id + " niveau " + d + " : " + hit.size + " techniques seulement (niveaux = difficulté, techniques mélangées)"); } }
      { const st0 = state; fresh({ system: "CH", grade: 12, track: "college", minutes: 5 });
        /* 02.12 (/contenu, 1re Collège « prête pour le test ») : la 1re a désormais ses propres techniques d'eq1 (morceau 12o de riche_1c.js), jamais celles de la 11e */
        ok(TECH.eq1 && TECH.eq1.some((x) => /littérales/.test(x[0])) && !TECH.eq1.some((x) => x[1].includes("verif")), "Collège 1re : techniques d'eq1 de 1re (pas celles de la 11e)");
        for (let s = 1; s <= 60; s++) { const qq = Engine.build("eq1", 2, s); ok(!(qq.co || []).includes(11), "Collège 1re : forme de 11e servie (" + qq.ctx + ")"); }
        state = st0; }
      state.prep = null; state.notions.eq1.status = "encours"; screenPrep();
      { const card6 = [...app.querySelectorAll(".card")].find((c) => { const h = c.querySelector(":scope > .spread > h3"); return h && /Équations/.test(h.textContent); }), b6 = card6 ? [...card6.querySelectorAll(".all-sub")] : [];
        ok(b6.length === S6.length, "écran Jour J : Équations, " + S6.length + " boutons « Tout cocher » (" + b6.length + ")");
        if (b6[0]) { card6.querySelectorAll(".check input").forEach((x) => (x.checked = false)); b6[0].click(); const on = [...card6.querySelectorAll(".check input:checked")].map((x) => x.value); ok(on.join() === "eq1,eqfrac,formule,probeq", "Tout cocher Équations 1 : " + on.join()); } }
      /* l'écran : deux sous-groupes « Tout cocher » ; cocher CL2 coche idrem, factor, demoalg et seulement eux */
      state.prep = null; state.notions.factor.status = "encours"; screenPrep();
      const card = [...app.querySelectorAll(".card")].find((c) => { const h = c.querySelector(":scope > .spread > h3"); return h && /Calcul littéral/.test(h.textContent); }); /* 29.11 : la carte du chapitre (h3), pas le bloc replié qui contient plusieurs chapitres */
      const bs = card ? [...card.querySelectorAll(".all-sub")] : [];
      ok(bs.length === 2, "écran Jour J : 2 boutons « Tout cocher » (" + bs.length + ")");
      if (bs[1]) { bs[1].click(); const on = [...card.querySelectorAll(".check input:checked")].map((x) => x.value); ok(on.join() === "idrem,factor,demoalg", "Tout cocher CL2 : " + on.join()); }
    }
    /* 29.11 (lot B, « Équations 2 de 11e prêt pour le test ») : « 6. Équations », sous-groupe « Équations 2 » (2e degré).
       (a) 33-EQ3 et 33-EQ6 ont leurs notions au chapitre ; (b) sous-groupe « Équations 2 » = eq2, eq2fact, eq2disc, probeq2,
       dans l'ordre du cours ; (c) chaque technique (TECH) donne une question de 11e au test complet ; (d) chaque niveau de
       chaque notion mélange au moins 3 techniques (niveaux = difficulté), avec au moins 4 formes ; (e) « viete » (relations
       somme / produit, hors PER et MER 11e) jamais servie en 11e ; (f) l'écran : « Tout cocher » d'Équations 2 coche ces
       4 notions et elles seules. */
    {
      fresh(P(11)); const E2 = ["eq2", "eq2fact", "eq2disc", "probeq2"];
      const ch6 = Engine.catalog(state.profile).filter((c) => c.current && c.theme === "CO.11C06").map((c) => c.id), q = REF_CO.q;
      for (const code of ["11FA3.05", "11FA3.06", "11FA3.07", "11FA3.08"]) ok((q[code] || []).some((s) => ch6.includes(s.split("@")[0])), "Équations 11e : " + code + " sans notion au chapitre");
      const S = ((typeof JJ_SUB !== "undefined" && JJ_SUB["CO.11C06"]) || []).find((s) => s.label === "Équations 2");
      ok(S && S.ids.join() === E2.join(), "Équations 11e : sous-groupe « Équations 2 » = " + E2.join(" ") + " (" + (S ? S.ids.join(" ") : "absent") + ")");
      ok(E2.every((id) => ch6.includes(id)), "Équations 11e : notions d'Équations 2 au chapitre 6 (" + ch6.join(" ") + ")");
      const miss = [];
      for (const id of E2) for (const r of jjRows(id)) { const qq = jjBuild(r, [2, 3, 1]); if (!qq) miss.push(r.cid); else if (qq.ctx === "viete") miss.push(r.cid + " (viete en 11e)"); }
      ok(!miss.length, "Équations 2 11e : techniques sans question de 11e : " + miss.join(", "));
      for (const id of E2) { const T = TECH[id]; ok(T && T.length >= 4, id + " : techniques (TECH) manquantes");
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set();
          for (let s = 1; s <= 150; s++) { const qq = Engine.make(state, id, d, s); if (Engine.horsCO(state, id, qq)) continue; const k = T ? T.findIndex((x) => x[1].includes(qq.ctx)) : -1; if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); }
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(hit.size >= 3, id + " niveau " + d + " : " + hit.size + " techniques seulement (niveaux = difficulté, techniques mélangées)");
          ok(forms.size >= 4, id + " niveau " + d + " : " + forms.size + " formes seulement"); } }
      for (let s = 1; s <= 300; s++) { const qq = Engine.make(state, "eq2disc", 3); if (qq.ctx === "viete") { ok(false, "eq2disc 3 : forme viete servie en 11e (" + qq.code + ")"); break; } }
      out.push("Équations 2 : " + E2.map((id) => id + " " + TECH[id].length).join(", ") + " techniques");
      state.prep = null; for (const id of E2) state.notions[id].status = "encours"; screenPrep();
      const card = [...app.querySelectorAll(".card")].filter((c) => /Équations 2/.test(c.textContent) && c.querySelector(".all-sub")).pop();
      const sub = card ? [...card.querySelectorAll(".prep-sub")].find((x) => /Équations 2/.test(x.textContent)) : null, bt = sub && sub.querySelector(".all-sub");
      ok(!!bt, "écran Jour J : sous-groupe « Équations 2 » avec « Tout cocher »");
      if (bt) { card.querySelectorAll(".check input").forEach((x) => (x.checked = false)); bt.click(); const on = [...card.querySelectorAll(".check input:checked")].map((x) => x.value); ok(on.join() === E2.join(), "Tout cocher Équations 2 : " + on.join()); }
    }
    /* 30.11 (/contenu, « 7. Angles de 11e prêt pour le test ») : (a) 11ES2.01 à 11ES2.06 rattachées aux notions du chapitre 7 ;
       (b) le test complet du Jour J (lignes du référentiel) a une question de 11e pour CHAQUE compétence, de ses formes (FORMES) ;
       (c) niveaux = difficulté : chaque niveau d'angles mélange au moins 3 techniques (TECH) et 6 formes, cercthales 3 techniques ;
       (d) toute forme servie a sa technique, et toute forme de TECH est servie quelque part. */
    {
      fresh(P(11)); const q = REF_CO.q, A7 = ["11ES2.01", "11ES2.02", "11ES2.03", "11ES2.04", "11ES2.05", "11ES2.06"];
      const ch7 = Engine.catalog(state.profile).filter((c) => c.current && c.theme === "CO.11C07").map((c) => c.id);
      ok(ch7.includes("angles") && ch7.includes("cercthales"), "Angles 11e : notions du chapitre 7 (" + ch7.join(" ") + ")");
      /* 30.11 soir (décision de l'enseignant) : 11ES2.04 (tangente) reste au référentiel, sans question en 11e */
      const A7q = A7.filter((c) => c !== "11ES2.04");
      for (const code of A7q) ok((q[code] || []).some((s) => ch7.includes(s.split("@")[0])) && REF_CO.f[code], "Angles 11e : " + code + " sans notion ou sans formes");
      ok(!(q["11ES2.04"] || []).length, "Angles 11e : 11ES2.04 (tangente) encore rattachée à des questions");
      const rows = jjRefRows(ch7) || [], miss = [];
      ok(!rows.some((r) => r.cid === "ref:11ES2.04"), "Angles 11e : ligne « tangente » au Jour J");
      for (const code of A7q) { const r = rows.find((x) => x.cid === "ref:" + code); if (!r) { miss.push(code + " (ligne absente)"); continue; }
        for (let k = 0; k < 4; k++) { const qq = jjBuild(r, [2, 3, 1]); if (!qq) { miss.push(code); break; } const F = REF_CO.f[code][qq.id]; if (F && !F.includes(qq.ctx)) { miss.push(code + " (forme " + qq.ctx + ")"); break; } } }
      ok(!miss.length, "Angles 11e : compétences sans question au test complet : " + miss.join(", "));
      const used = { angles: new Set(), cercthales: new Set() };
      for (const id of ["angles", "cercthales"]) { const T = TECH[id];
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set();
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, id, d, s); const k = T.findIndex((x) => x[1].includes(qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx); }
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(hit.size >= 3, id + " niveau " + d + " : " + hit.size + " techniques seulement (niveaux = difficulté, techniques mélangées)");
          ok(forms.size >= (id === "angles" ? 6 : 3), id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        /* 30.11 soir : la technique « tangente » n'est jamais servie en 11e (gardée pour la 1re Collège, la MP et la France) */
        const TAN = id === "cercthales" ? T.filter((x) => /Tangente/.test(x[0])).flatMap((x) => x[1]) : [];
        const never = T.flatMap((x) => x[1]).filter((c) => !used[id].has(c) && !TAN.includes(c)); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")");
        ok(!TAN.some((c) => used[id].has(c)), id + " 11e : forme de tangente servie (" + TAN.filter((c) => used[id].has(c)).join(", ") + ")"); }
      { let tan = 0, par = [0, 0, 0, 0];
        for (let s = 1; s <= 150; s++) for (const d of [1, 2, 3, 4]) { const qq = Engine.make(state, "cercthales", d); if (/tangent/i.test(String(qq.q) + (qq.parts || []).map((x) => x.label).join(" "))) tan++; }
        for (let s = 1; s <= 300; s++) for (const d of [1, 2, 3]) if (Engine.build("angles", d, s).ctx === "paralleles-ou-non") par[d]++;
        ok(!tan, "cercthales 11e : " + tan + " questions ou défis de tangente");
        ok(!par[1] && !par[2] && par[3] > 0, "angles : « les droites sont-elles parallèles ? » au niveau 3 seulement (" + par.slice(1).join(" / ") + ")");
        const P11 = { system: "CH", grade: 11, track: "college" }, ak = richPlan("ang11", ["angles", "cercthales"], "standard");
        ok(!ak.some((it) => it.rich && /tangent/i.test(JSON.stringify(RICH.ang11[it.kind === "raison" ? "raison" : "ex"][it.k]()))), "sujet Angles 11e : exercice de tangente tiré");
        const st0 = state; fresh({ system: "CH", grade: 12, track: "college", minutes: 5 }); let t12 = 0; for (let s = 1; s <= 200; s++) if (/tangent/.test(Engine.build("cercthales", 2 + (s % 2), s).ctx || "")) t12++;
        ok(t12 > 0, "cercthales 1re Collège : tangentes toujours servies"); state = st0; }
      out.push("Angles : " + rows.length + " lignes du référentiel, " + ["angles", "cercthales"].map((id) => id + " " + used[id].size + " formes").join(", "));
    }
    /* 30.11 (/contenu, « 8. Thalès de 11e prêt pour le test ») : (a) 11GM3.01 à 11GM3.06 rattachées aux notions du chapitre 8,
       avec leurs formes ; (b) une question de 11e par compétence au test complet, de ses formes ; (c) chaque niveau de thales et
       thalesrec mélange au moins 3 techniques (TECH) et 4 formes ; (d) toute forme servie a sa technique, toute forme de TECH est servie. */
    {
      fresh(P(11)); const q = REF_CO.q, A8 = ["11GM3.01", "11GM3.02", "11GM3.03", "11GM3.04", "11GM3.05", "11GM3.06"];
      const ch8 = Engine.catalog(state.profile).filter((c) => c.current && c.theme === "CO.11C08").map((c) => c.id);
      ok(ch8.includes("thales") && ch8.includes("thalesrec"), "Thalès 11e : notions du chapitre 8 (" + ch8.join(" ") + ")");
      for (const code of A8) ok((q[code] || []).some((s) => ch8.includes(s.split("@")[0])) && REF_CO.f[code], "Thalès 11e : " + code + " sans notion au chapitre ou sans formes");
      const rows = jjRefRows(ch8) || [], miss = [];
      for (const code of A8) { const r = rows.find((x) => x.cid === "ref:" + code); if (!r) { miss.push(code + " (ligne absente)"); continue; }
        for (let k = 0; k < 4; k++) { const qq = jjBuild(r, [2, 3, 1]); if (!qq) { miss.push(code); break; } const F = REF_CO.f[code][qq.id]; if (F && !F.includes(qq.ctx)) { miss.push(code + " (forme " + qq.ctx + ")"); break; } } }
      ok(!miss.length, "Thalès 11e : compétences sans question au test complet : " + miss.join(", "));
      const used = { thales: new Set(), thalesrec: new Set() };
      for (const id of ["thales", "thalesrec"]) { const T = TECH[id];
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set();
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, id, d, s); const k = T.findIndex((x) => x[1].includes(qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx); }
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(hit.size >= 3, id + " niveau " + d + " : " + hit.size + " techniques seulement (niveaux = difficulté, techniques mélangées)");
          ok(forms.size >= 4, id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => !used[id].has(c)); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")"); }
      out.push("Thalès : " + rows.length + " lignes du référentiel, " + ["thales", "thalesrec"].map((id) => id + " " + used[id].size + " formes").join(", "));
    }
    /* 01.12 (/contenu, chapitres 1 à 4 de 11e « prêts pour le test ») : même contrôle que Thalès, pour un chapitre donné :
       (a) compétences rattachées à des notions du chapitre ; (b) une question de 11e par compétence au test complet, de ses
       formes ; (c) chaque niveau de chaque notion mélange au moins 3 techniques (TECH) et 4 formes ; (d) toute forme servie a
       sa technique, toute forme de TECH est servie. */
    const chapPret = (nom, theme, codes, ids, g) => { /* 01.12 b : g = classe (11 par défaut ; 10 pour la 10e) */
      fresh(P(g || 11)); const q = REF_CO.q;
      const ch = Engine.catalog(state.profile).filter((c) => c.current && c.theme === theme).map((c) => c.id);
      ok(ids.every((id) => ch.includes(id)), nom + " 11e : notions du chapitre (" + ch.join(" ") + ")");
      for (const code of codes) ok((q[code] || []).some((x) => ch.includes(x.split("@")[0])), nom + " 11e : " + code + " sans notion au chapitre");
      const rows = jjRefRows(ch) || [], miss = [];
      for (const code of codes) { const r = rows.find((x) => x.cid === "ref:" + code); if (!r) { miss.push(code + " (ligne absente)"); continue; }
        for (let k = 0; k < 4; k++) { const qq = jjBuild(r, [2, 3, 1]); if (!qq) { miss.push(code); break; } const F = REF_CO.f[code] && REF_CO.f[code][qq.id]; if (F && !F.includes(qq.ctx)) { miss.push(code + " (forme " + qq.ctx + ")"); break; } } }
      ok(!miss.length, nom + " 11e : compétences sans question au test complet : " + miss.join(", "));
      const used = {};
      for (const id of ids) { const T = TECH[id]; used[id] = new Set(); if (!T) { ok(false, id + " : pas de TECH en 11e"); continue; }
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set();
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, id, d, s); const k = T.findIndex((x) => x[1].includes(qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx); }
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(hit.size >= 3, id + " niveau " + d + " : " + hit.size + " techniques seulement (niveaux = difficulté, techniques mélangées)");
          ok(forms.size >= 4, id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => !used[id].has(c)); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")"); }
      out.push(nom + " : " + rows.length + " lignes du référentiel, " + ids.map((id) => id + " " + used[id].size + " formes").join(", "));
    };
    chapPret("Nombres et opérations", "CO.11C01", ["11NO1.01", "11NO1.02", "11NO1.03", "11NO1.04", "11NO1.05", "11NO1.06", "11NO1.07", "11NO1.08", "11NO1.09", "11NO1.10"],
      ["rel", "fracadd", "fracmul", "fracops", "fracconv", "puiss", "sci", "scicalc", "racprop"]);
    chapPret("Pythagore", "CO.11C02", ["11GM1.01", "11GM1.02", "11GM1.03", "11GM1.04"], ["pyth", "pythfig", "pythrec"]);
    /* 01.12 b (/contenu, chapitre 3 3D de 11e « prêt pour le test », D311 dans src/riche_11c.js) : 11ES1.02 (développement du
       cylindre), 11ES1.03 (perspective du cylindre) et 11ES1.04 (patron de la pyramide) rattachées. */
    /* 01.12 b (/contenu, 10e ch. 1 « Nombres relatifs et révision des décimaux » prêt pour le test, src/riche_10.js) : 10NO1.07
       (problèmes avec des relatifs) rattachée. */
    chapPret("10e Relatifs et décimaux", "CO.10C01", ["10NO1.01", "10NO1.02", "10NO1.03", "10NO1.04", "10NO1.05", "10NO1.06", "10NO1.07"],
      ["rel", "reladd", "prio", "decadd", "decmul", "decdiv", "ordgr"], 10);
    /* 01.12 c (/contenu, 10e ch. 2 à 6 « prêts pour le test », src/riche_10.js) */
    chapPret("10e Aires et périmètres", "CO.10C02", ["10GM1.01", "10GM1.02", "10GM1.03", "10GM1.04", "10GM1.05", "10GM1.06"], ["disque", "aire3", "grandmanq"], 10);
    chapPret("10e Écriture fractionnaire", "CO.10C03", ["10NO2.01", "10NO2.02", "10NO2.03", "10NO2.04", "10NO2.05", "10NO2.06", "10NO2.07", "10NO2.08", "10NO2.09", "10NO2.10", "10NO2.11", "10NO2.12"],
      ["premiers", "arith", "fracrep", "fracsimp", "fracconv", "fracper", "fractout", "pct", "fracadd", "fracmul", "fracops"], 10);
    chapPret("10e 3D", "CO.10C04", ["10ES1.01", "10GM2.01", "10GM2.02", "10GM2.03", "10GM2.04", "10GM2.05", "10GM2.06", "10GM2.07"], ["vol", "uvol", "solides", "airelat", "voldecomp"], 10);
    chapPret("10e Unités", "CO.10C05", ["10GM3.01", "10GM3.02", "10GM3.03"], ["utemps", "vitesse"], 10);
    chapPret("10e Puissances et racines", "CO.10C06", ["10NO3.01", "10NO3.02", "10NO3.03", "10NO3.04", "10NO3.05", "10NO3.06", "10NO3.07", "10NO3.08"], ["carres", "rac", "racenc", "sci", "puiss", "scicalc", "ensco"], 10);
    /* 01.12 d (/contenu, 10e ch. 7 à 9 « prêts pour le test », src/riche_10.js) : 10FA1.05 et 10GM4.01 rattachées */
    chapPret("10e Calcul littéral", "CO.10C07", ["10FA1.01", "10FA1.02", "10FA1.03", "10FA1.04", "10FA1.05", "10FA1.06", "10FA1.07", "10FA1.08", "10FA1.09"], ["valnum", "litelab", "reduire", "distrib", "monomes", "litconv"], 10);
    chapPret("10e Pythagore", "CO.10C08", ["10GM4.01", "10GM4.02", "10GM4.03", "10GM4.04", "10GM4.05"], ["pyth", "pythfig"], 10);
    chapPret("10e Équations", "CO.10C09", ["10FA2.01", "10FA2.02", "10FA2.03", "10FA2.04", "10FA2.05"], ["eq1", "eqfrac", "eqverif", "probeq"], 10);
    /* 01.12 e (/contenu, 10e ch. 10 à 14 « prêts pour le test », src/riche_10.js) : 10FA4.04, 10ES2.02, 10DO1.02 et 10DO1.04 rattachées */
    chapPret("10e Proportionnalité", "CO.10C10", ["10FA3.01", "10FA3.02", "10FA3.03", "10FA3.04", "10FA3.05"], ["prop", "echelle", "pctvar", "pente"], 10);
    chapPret("10e Fonctions", "CO.10C11", ["10FA4.01", "10FA4.02", "10FA4.03", "10FA4.04", "10FA4.05"], ["repere", "tabval", "affine", "fctlec"], 10);
    chapPret("10e Figures planes", "CO.10C12", ["10ES2.01", "10ES2.02"], ["polyreg"], 10);
    chapPret("10e Transformations", "CO.10C13", ["10ES3.01", "10ES3.02", "10ES3.03"], ["agrand", "rotation", "isom"], 10);
    chapPret("10e Diagrammes", "CO.10C14", ["10DO1.01", "10DO1.02", "10DO1.03", "10DO1.04"], ["diagr"], 10);
    /* 01.12 f (/contenu, 9e « prête pour le test », chapitres 1 à 12, src/riche_9.js paquet 9s) : 9NO1.04, 9NO2.01, 9NO2.08, 9ES1.04,
       9ES3.01 et 9FA2.01 rattachées ; constructions (9ES1.01–03, 06, 9ES2.01, 03, 9ES3.02–05, 9ES4.02–03), 9NO6.01 et 9DO1.02 : en classe. */
    chapPret("9e Décimaux", "CO.9C01", ["9NO1.01", "9NO1.02", "9NO1.03", "9NO1.04", "9NO1.05", "9NO1.06", "9NO1.07", "9NO2.01", "9NO2.02", "9NO2.03", "9NO2.04", "9NO2.05", "9NO2.06", "9NO2.07", "9NO2.08", "9NO3.01", "9NO3.02", "9NO3.03"],
      ["prio", "decread", "deccomp", "decarr", "ordgr", "decadd", "dec10", "decmul", "decdiv", "decprob", "pow9", "tradexpr"], 9);
    chapPret("9e Unités", "CO.9C02", ["9GM1.01", "9GM1.02", "9GM1.03", "9GM1.04", "9GM1.05", "9GM1.06"], ["ulong", "uaire", "uvol", "utemps"], 9);
    chapPret("9e Géométrie du plan", "CO.9C03", ["9ES1.04", "9ES1.05", "9ES2.02", "9ES3.01", "9ES3.06"], ["angtri", "angtype", "quadri"], 9);
    chapPret("9e Arithmétique", "CO.9C04", ["9NO4.01", "9NO4.02", "9NO4.03", "9NO4.04", "9NO4.05"], ["arith", "multdiv", "divcrit", "premiers"], 9);
    chapPret("9e Aires et périmètres", "CO.9C05", ["9GM2.01", "9GM2.02", "9GM2.03", "9GM2.04"], ["perim", "aire1", "aire2", "aire3"], 9);
    chapPret("9e Relatifs", "CO.9C06", ["9NO5.01", "9NO5.02", "9NO5.03", "9NO5.04"], ["relrep", "reladd"], 9);
    chapPret("9e 3D", "CO.9C07", ["9ES4.01", "9GM3.01"], ["volpave", "solides"], 9);
    chapPret("9e Fractions", "CO.9C08", ["9NO6.02", "9NO6.03", "9NO6.04", "9NO6.05", "9NO6.06", "9NO6.07", "9NO6.08", "9NO6.09"], ["fracadd", "fracrep", "fracsimp", "fracconv", "fracper", "fractout"], 9);
    chapPret("9e Proportionnalité", "CO.9C09", ["9FA1.01", "9FA1.02", "9FA1.03", "9FA1.04"], ["prop", "proptab", "change", "agrand"], 9);
    chapPret("9e Calcul littéral", "CO.9C10", ["9FA2.01", "9FA2.02", "9FA2.03"], ["valnum", "litelab"], 9);
    chapPret("9e Transformations", "CO.9C11", ["9ES5.01"], ["symetries", "isom"], 9);
    chapPret("9e Diagrammes", "CO.9C12", ["9DO1.01"], ["diagr"], 9);
    chapPret("3D", "CO.11C03", ["11GM2.01", "11GM2.02", "11GM2.03", "11GM2.04", "11GM2.05", "11GM2.06", "11GM2.07", "11ES1.01", "11ES1.02", "11ES1.03", "11ES1.04", "11ES1.05"],
      ["vol", "volcone", "airepyr", "volcomp", "volmanq", "repere3d"]);
    chapPret("Proportionnalité", "CO.11C04", ["11FA1.01", "11FA1.02", "11FA1.03", "11FA1.04", "11FA1.05"], ["vitesse", "ucomp", "gquot"]);
    /* 30.11 (/contenu, « 9. Systèmes de 11e prêt pour le test ») : (a) 11FA4.01 à 11FA4.04 rattachées aux notions du chapitre 9,
       avec leurs formes ; (b) une question de 11e par compétence au test complet, de ses formes ; (c) chaque niveau de sys2 et
       sysprob mélange au moins 3 techniques (TECH) et 4 formes ; (d) toute forme servie a sa technique, toute forme de TECH est servie. */
    {
      fresh(P(11)); const q = REF_CO.q, A9 = ["11FA4.01", "11FA4.02", "11FA4.03", "11FA4.04"];
      const ch9 = Engine.catalog(state.profile).filter((c) => c.current && c.theme === "CO.11C09").map((c) => c.id);
      ok(ch9.includes("sys2") && ch9.includes("sysprob"), "Systèmes 11e : notions du chapitre 9 (" + ch9.join(" ") + ")");
      for (const code of A9) ok((q[code] || []).some((s) => ch9.includes(s.split("@")[0])) && (code === "11FA4.04" || REF_CO.f[code]), "Systèmes 11e : " + code + " sans notion au chapitre ou sans formes");
      const rows = jjRefRows(ch9) || [], miss = [];
      for (const code of A9) { const r = rows.find((x) => x.cid === "ref:" + code); if (!r) { miss.push(code + " (ligne absente)"); continue; }
        for (let k = 0; k < 4; k++) { const qq = jjBuild(r, [2, 3, 1]); if (!qq) { miss.push(code); break; } const F = (REF_CO.f[code] || {})[qq.id]; if (F && !F.includes(qq.ctx)) { miss.push(code + " (forme " + qq.ctx + ")"); break; } } }
      ok(!miss.length, "Systèmes 11e : compétences sans question au test complet : " + miss.join(", "));
      const used = { sys2: new Set(), sysprob: new Set() };
      for (const id of ["sys2", "sysprob"]) { const T = TECH[id];
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set();
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, id, d, s); const k = T.findIndex((x) => x[1].includes(qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx); }
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(hit.size >= 3, id + " niveau " + d + " : " + hit.size + " techniques seulement (niveaux = difficulté, techniques mélangées)");
          ok(forms.size >= 4, id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => !used[id].has(c)); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")"); }
      out.push("Systèmes : " + rows.length + " lignes du référentiel, " + ["sys2", "sysprob"].map((id) => id + " " + used[id].size + " formes").join(", "));
      /* 30.11 soir (décisions de l'enseignant) : « lis la solution sur le graphique » au niveau 1 (figure construite à partir
         des équations, point d'intersection entier, jamais écrit) ; problèmes de 1re (courant, concentration, trains,
         chiffres) au niveau 3 seulement en 11e ; la 1re Collège garde son tirage. */
      { let lg = 0, badg = 0; const P1C = ["courant", "concentration", "trains", "chiffres"], low = [];
        for (let s = 1; s <= 300; s++) { const qq = Engine.make(state, "sys2", 1, s); if (qq.ctx !== "lecture-graphe") continue; lg++;
          const [x0, y0] = qq.spec.values, F = String(qq.fig || ""), T = String(qq.q);
          if (!F || !Number.isInteger(x0) || !Number.isInteger(y0) || answerShown(qq) || /<circle/.test(F) || T.includes("(" + x0 + " ; " + y0 + ")")) badg++;
          const m = /y = (-?\d*)x ([+-]) (\d+)/.exec(T.replace(/\\\(|\\\)/g, "")); if (m) { const a = m[1] === "" ? 1 : m[1] === "-" ? -1 : +m[1], b = (m[2] === "-" ? -1 : 1) * +m[3]; if (a * x0 + b !== y0) badg++; } }
        ok(lg >= 15 && !badg, "sys2 11e niveau 1 : « lis la solution sur le graphique » (" + lg + " sur 300, " + badg + " défauts)");
        for (const d of [1, 2]) for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, "sysprob", d, s); if (P1C.includes(qq.ctx)) low.push(d + ":" + qq.ctx); }
        const hi = new Set(); for (let s = 1; s <= 300; s++) hi.add(Engine.make(state, "sysprob", 3, s).ctx);
        ok(!low.length, "sysprob 11e : problèmes de 1re aux niveaux 1–2 (" + low.slice(0, 4).join(" ") + ")");
        ok(P1C.every((c) => hi.has(c)), "sysprob 11e niveau 3 : problèmes de 1re présents (" + P1C.filter((c) => !hi.has(c)).join(" ") + " absents)");
        const st0 = state; fresh({ system: "CH", grade: 12, track: "college", minutes: 5 }); const c12 = new Set(); let g12 = 0;
        /* 02.12 : niveaux de 1re (morceau 12o) : commande inversée, chiffres, courant au niveau 1 de sysprob ; jamais « lis la solution sur le graphique » (11e) */
        for (let s = 1; s <= 200; s++) { c12.add(Engine.build("sysprob", 1, s, state.profile).ctx); if (Engine.build("sys2", 1, s, state.profile).ctx === "lecture-graphe") g12++; }
        ok(c12.has("courant") && c12.has("chiffres") && !g12, "1re Collège : sysprob 1 (courant, chiffres) et sys2 1 sans lecture graphique de 11e"); state = st0; }
    }
    /* 30.11 (/contenu, « 10. Fonctions de 11e prêt pour le test ») : (a) 11FA5.01 à 11FA5.08 rattachées aux notions du chapitre 10,
       avec leurs formes ; (b) une question de 11e par compétence au test complet, de ses formes ; (c) chaque niveau de repere, tabval,
       affine et fctlec mélange au moins 3 techniques (TECH de 11e) et 3 formes, toutes propres à la 11e (q.co = [11]) ; (d) toute
       forme servie a sa technique, toute forme de TECH est servie ; (e) la 10e garde ses techniques (pas de TECH de 11e). */
    {
      fresh(P(11)); const q = REF_CO.q, A10 = ["11FA5.01", "11FA5.02", "11FA5.03", "11FA5.04", "11FA5.05", "11FA5.06", "11FA5.07", "11FA5.08"], ids = ["repere", "tabval", "affine", "fctlec"];
      const ch10 = Engine.catalog(state.profile).filter((c) => c.current && c.theme === "CO.11C10").map((c) => c.id);
      ok(ids.every((id) => ch10.includes(id)), "Fonctions 11e : notions du chapitre 10 (" + ch10.join(" ") + ")");
      for (const code of A10) ok((q[code] || []).some((s) => ch10.includes(s.split("@")[0])) && REF_CO.f[code], "Fonctions 11e : " + code + " sans notion au chapitre ou sans formes");
      const rows = jjRefRows(ch10) || [], miss = [];
      for (const code of A10) { const r = rows.find((x) => x.cid === "ref:" + code); if (!r) { miss.push(code + " (ligne absente)"); continue; }
        for (let k = 0; k < 4; k++) { const qq = jjBuild(r, [2, 3, 1]); if (!qq) { miss.push(code); break; } const F = (REF_CO.f[code] || {})[qq.id]; if (F && !F.includes(qq.ctx)) { miss.push(code + " (forme " + qq.ctx + ")"); break; } } }
      ok(!miss.length, "Fonctions 11e : compétences sans question au test complet : " + miss.join(", "));
      const used = {};
      for (const id of ids) { const T = TECH[id]; used[id] = new Set(); if (!T) { ok(false, "Fonctions 11e : " + id + " sans TECH"); continue; }
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set(); let not11 = 0;
          for (let s = 1; s <= 150; s++) { const qq = Engine.make(state, id, d, s); if (!(qq.co || []).includes(11)) not11++; const k = T.findIndex((x) => x[1].includes(qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx); }
          ok(!not11, id + " " + d + " : " + not11 + " questions hors formes de 11e");
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(hit.size >= 3, id + " niveau " + d + " : " + hit.size + " techniques seulement (niveaux = difficulté, techniques mélangées)");
          ok(forms.size >= 3, id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => !used[id].has(c)); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")"); }
      out.push("Fonctions : " + rows.length + " lignes du référentiel, " + ids.map((id) => id + " " + used[id].size + " formes").join(", "));
      /* 01.12 e (/contenu, 10e ch. 11 Fonctions « prêt pour le test ») : la 10e a désormais SES techniques (src/riche_10.js) ;
         le contrôle vérifie qu'elles ne sont pas celles de 11e (avant : aucune technique en 10e). */
      const t11 = [TECH.tabval, TECH.affine].map((T) => JSON.stringify(T)); fresh(P(10));
      ok([TECH.tabval, TECH.affine].every((T, i) => T && JSON.stringify(T) !== t11[i]) && TECH.tabval.some((x) => x[1].includes("ax2")), "Fonctions 10e : techniques de 10e, pas celles de 11e");
    }
    /* 30.11 (/contenu, « 11. Transformations de 11e prêt pour le test ») : (a) 11ES3.01 à 11ES3.04 rattachées à simil (chapitre 11),
       avec leurs formes ; (b) une question de 11e par compétence au test complet, de ses formes (11GM3.01 aussi : formes
       d'agrandissement gardées en 11e) ; (c) chaque niveau de simil mélange au moins 3 techniques et 3 formes, toutes propres à la
       11e (q.co = [11]) ; (d) toute forme servie a sa technique, toute forme de TECH est servie ; (e) la 1re Collège garde son tirage. */
    {
      fresh(P(11)); const q = REF_CO.q, A11 = ["11ES3.01", "11ES3.02", "11ES3.03", "11ES3.04"];
      const ch11 = Engine.catalog(state.profile).filter((c) => c.current && c.theme === "CO.11C11").map((c) => c.id);
      ok(ch11.includes("simil"), "Transformations 11e : simil au chapitre 11 (" + ch11.join(" ") + ")");
      for (const code of A11) ok((q[code] || []).some((s) => s.split("@")[0] === "simil") && REF_CO.f[code], "Transformations 11e : " + code + " sans notion ou sans formes");
      const rows = (jjRefRows(ch11) || []).concat(jjRefRows(["simil", "thales"]) || []), miss = [];
      for (const code of A11.concat(["11GM3.01"])) { const r = rows.find((x) => x.cid === "ref:" + code); if (!r) { miss.push(code + " (ligne absente)"); continue; }
        for (let k = 0; k < 4; k++) { const qq = jjBuild(r, [2, 3, 1]); if (!qq) { miss.push(code); break; } const F = (REF_CO.f[code] || {})[qq.id]; if (F && !F.includes(qq.ctx)) { miss.push(code + " (forme " + qq.ctx + ")"); break; } } }
      ok(!miss.length, "Transformations 11e : compétences sans question au test complet : " + miss.join(", "));
      const T = TECH.simil, used = new Set(); if (!T) ok(false, "Transformations 11e : simil sans TECH");
      else { for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set(); let not11 = 0;
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, "simil", d, s); if (!(qq.co || []).includes(11)) not11++; const k = T.findIndex((x) => x[1].includes(qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used.add(qq.ctx); }
          ok(!not11, "simil " + d + " : " + not11 + " questions hors formes de 11e");
          ok(!lost.size, "simil " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(hit.size >= 3, "simil niveau " + d + " : " + hit.size + " techniques seulement");
          ok(forms.size >= 3, "simil niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => !used.has(c)); ok(!never.length, "simil : formes de TECH jamais servies (" + never.join(", ") + ")"); }
      out.push("Transformations : " + new Set(rows.filter((r) => /11ES3|11GM3\.01/.test(r.cid)).map((r) => r.cid)).size + " lignes du référentiel, simil " + used.size + " formes");
      fresh({ system: "CH", grade: 12, track: "college", minutes: 5 }); let c11 = 0; for (let s = 1; s <= 60; s++) { const qq = Engine.make(state, "simil", 1 + (s % 3), s); if ((qq.co || []).length === 1 && qq.co[0] === 11) c11++; }
      ok(!c11, "Transformations 1re : " + c11 + " formes de 11e servies");
      /* 30.11 soir (décisions de l'enseignant) : sténopé au niveau 3 seulement ; ligne isométries (9ES5.01) retirée du Jour J de 11e */
      fresh(P(11)); { const sten = [0, 0, 0, 0, 0];
        for (let s = 1; s <= 300; s++) for (const d of [1, 2, 3, 4]) { const qq = Engine.build("simil", d, s); if (/sténopé/i.test(String(qq.q) + (qq.parts || []).map((x) => x.label).join(" "))) sten[d]++; }
        ok(!sten[1] && !sten[2] && !sten[4] && sten[3] > 0, "simil 11e : sténopé au niveau 3 seulement (" + sten.slice(1).join(" / ") + ")");
        const r11 = jjPer(ch11).flat(); ok(!r11.some((r) => r.cid === "ref:9ES5.01" || r.id === "isom"), "Jour J 11e Transformations : ligne isométries retirée (" + r11.map((r) => r.cid).join(" ") + ")");
        state.prep = { ids: ch11, date: addDays(day(), 6) }; state.fullTest = null; ok(!ftState(true).rows.some((r) => r.cid === "ref:9ES5.01"), "test complet 11e : sans 9ES5.01"); state.prep = null; }
    }
    /* 30.11 (/contenu, « 12. Probabilités de 11e prêt pour le test ») : (a) 11DO1.01 à 11DO1.04 rattachées à denombr / proba
       (chapitre 12), avec leurs formes (11DO1.02 enfin rattachée : fréquences) ; (b) une question de 11e par compétence au test
       complet, de ses formes ; (c) chaque niveau mélange au moins 3 techniques et 3 formes, toutes propres à la 11e (q.co = [11]) ;
       (d) toute forme servie a sa technique, toute forme de TECH est servie ; (e) probabilités dans ]0 ; 1[ (sauf % et choix),
       dénombrements entiers ; (f) la 1re Collège garde son tirage ; (g) sujet : RICH.prob11 en 11e, RICH.proba11 ailleurs. */
    {
      fresh(P(11)); const q = REF_CO.q, A12 = ["11DO1.01", "11DO1.02", "11DO1.03", "11DO1.04"], ids = ["denombr", "proba"];
      const ch12 = Engine.catalog(state.profile).filter((c) => c.current && c.theme === "CO.11C12").map((c) => c.id);
      ok(ids.every((id) => ch12.includes(id)), "Probabilités 11e : notions du chapitre 12 (" + ch12.join(" ") + ")");
      for (const code of A12) ok((q[code] || []).some((s) => ids.includes(s.split("@")[0])) && REF_CO.f[code], "Probabilités 11e : " + code + " sans notion ou sans formes");
      const rows = jjRefRows(ch12) || [], miss = [];
      for (const code of A12) { const r = rows.find((x) => x.cid === "ref:" + code); if (!r) { miss.push(code + " (ligne absente)"); continue; }
        for (let k = 0; k < 4; k++) { const qq = jjBuild(r, [2, 3, 1]); if (!qq) { miss.push(code); break; } const F = (REF_CO.f[code] || {})[qq.id]; if (F && !F.includes(qq.ctx)) { miss.push(code + " (forme " + qq.ctx + ")"); break; } } }
      ok(!miss.length, "Probabilités 11e : compétences sans question au test complet : " + miss.join(", "));
      const used = {};
      for (const id of ids) { const T = TECH[id]; used[id] = new Set(); if (!T) { ok(false, "Probabilités 11e : " + id + " sans TECH"); continue; }
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set(); let not11 = 0, badv = 0;
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, id, d, s); if (!(qq.co || []).includes(11)) not11++; const k = T.findIndex((x) => x[1].includes(qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx);
            const v = qq.spec && qq.spec.value; if (qq.spec && qq.spec.kind === "value" && !qq.choix && (id === "denombr" ? !Number.isInteger(v) || v < 2 : !/en %|[Cc]ombien/.test(qq.q) && !(v > 0 && v < 1))) badv++; }
          ok(!not11, id + " " + d + " : " + not11 + " questions hors formes de 11e");
          ok(!badv, id + " " + d + " : " + badv + " réponses hors domaine (probabilité dans ]0 ; 1[, dénombrement entier)");
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(hit.size >= 3, id + " niveau " + d + " : " + hit.size + " techniques seulement (niveaux = difficulté, techniques mélangées)");
          ok(forms.size >= 3, id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => !used[id].has(c)); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")"); }
      out.push("Probabilités : " + rows.length + " lignes du référentiel, " + ids.map((id) => id + " " + used[id].size + " formes").join(", "));
      ok(richChapter(ids, state.profile) === "prob11", "Probabilités 11e : sujet " + richChapter(ids, state.profile) + " au lieu de prob11");
      fresh({ system: "CH", grade: 12, track: "college", minutes: 5 }); let c11 = 0; for (let s = 1; s <= 60; s++) for (const id of ids) { const qq = Engine.make(state, id, 1 + (s % 3), s); if ((qq.co || []).length === 1 && qq.co[0] === 11) c11++; }
      ok(!c11, "Probabilités 1re : " + c11 + " formes de 11e servies");
      ok(richChapter(ids, state.profile) === "proba11", "Probabilités 1re : sujet " + richChapter(ids, state.profile) + " au lieu de proba11");
    }
    /* Profils inchangés : Collège = REF_MATU (98 en 1re), MP = compétences par notion, France = REF_FR (53 en 3e). */
    fresh({ system: "CH", grade: 12, track: "college", minutes: 5 });
    ok(Referentiel.of(state.profile) === "MATU" && Referentiel.list(state.profile).length === 98, "Collège 1re : référentiel MATU, 98 compétences");
    screenComps();
    ok(!app.querySelector(".lopen") && !!app.querySelector(".js-code") && !app.querySelector(".js-off"), "Collège 1re : « Je sais… » validés, code officiel en petit (09.12 après-midi ; avant : compétences repliées sous les chapitres)");
    fresh({ system: "CH", grade: 15, track: "college", niv: "R", minutes: 5 }); screenComps();
    ok(Referentiel.list(state.profile, 1).every((r) => r.year === 1), "Collège 4e : années précédentes inchangées");
    /* 26.11 (phase MP) : la MP a son référentiel (plan d'études MP, src/ref_mp.js ; détail : tests/ref_mp.js). */
    fresh({ system: "CH", grade: 13, track: "mp", minutes: 5 });
    ok(Referentiel.of(state.profile) === "MP", "MP 2e : référentiel MP");
    screenComps(); app.querySelectorAll("details:not(.bdg-sec)").forEach((d) => (d.open = true)); /* 09.12 : chapitres et aide repliés */ t = app.innerText;
    ok(!!app.querySelector(".js-off .rcomp") && /note de 1 à 6/.test(t) && !/maîtrise|positionn|Plan d'études romand/.test(t), "MP 2e : objectifs MP (repliés par chapitre, 09.12), notes 1–6");
    fresh({ system: "FR", grade: 9, track: "college", minutes: 5 });
    ok(Referentiel.of(state.profile) === "FR" && Referentiel.list(state.profile).length === 53, "France 3e : REF_FR, 53 items");
  } catch (e) { bad.push("EXC " + e.message + " " + (e.stack || "").split("\n")[1]); }
  document.getElementById("out").textContent = (bad.length ? "ÉCHEC " + bad.join(" ; ") : "ok référentiel CO : " + out.join(" · "));
})();
