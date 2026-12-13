/* Référentiel du Collège dans « Mes compétences » (25.11, tools/ref_matu.py, src/referentiel.js).
   Nombre de compétences par année et niveau (= CSV de l'enseignant), MA2 retiré en MA1, maîtrise calculée depuis des
   réponses simulées, anciennes données conservées, rien ne dépasse à 360 px, profils CO / MP / France inchangés. */
(function () {
  const out = [], bad = [];
  const ok = (c, m) => { if (!c) bad.push(m); };
  /* 11.12 (enseignant, tools/grille_difficulte.md, décision structurelle 1) : LA GRILLE DE DIFFICULTÉ PASSE AVANT LA RÈGLE
     DES TECHNIQUES. On garde ≥ 4 formes par niveau (≥ 3 au N1 = automatisme, décision de l'enseignant du 13.12 soir), mais « ≥ 3 techniques » se contrôle sur la NOTION ENTIÈRE (niveaux 1–3
     réunis), plus sur chaque niveau : un N1 « mâché » peut n'avoir qu'une ou deux techniques s'il n'en existe pas de version
     mâchée (passage « N1 mâché »). techLvl(clé, hit) cumule les techniques d'un niveau ; le contrôle est fait en fin de page. */
  const TECHN = {}, techLvl = (key, hit) => { const S = TECHN[key] || (TECHN[key] = new Set()); hit.forEach((k) => { if (k >= 0) S.add(k); }); };
  /* Comptes du CSV (referentiel_matu.csv, 25.11) : 1re 98 ; 2e 78 ; 3e 56 communes + 11 MA2 ; 4e 50 communes (4.GV.04a–d « sujets à choix » MA1 ouverts aux deux niveaux, décision du 25.11) + 31 MA2. */
  const EXP = [["1re", 12, null, 98], ["2e", 13, null, 78], ["3e MA1", 14, "N", 56], ["3e MA2", 14, "R", 67], ["4e MA1", 15, "N", 50], ["4e MA2", 15, "R", 81]];
  const P = (grade, niv, extra) => Object.assign({ system: "CH", grade, track: "college", minutes: 5 }, niv ? { niv } : {}, extra || {});
  const overflow = () => {
    const R = app.getBoundingClientRect().right + 0.5, xs = [];
    app.querySelectorAll("*").forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && r.right > R) xs.push((e.className || e.tagName) + " " + (e.textContent || "").slice(0, 40)); });
    return xs;
  };
  try {
    ok(REF_MATU.c.length === 324, "324 compétences dans REF_MATU (" + REF_MATU.c.length + ")");
    for (const [lab, g, niv, n] of EXP) {
      const p = P(g, niv), L = Referentiel.list(p);
      ok(Referentiel.of(p) === "MATU", lab + " : référentiel MATU");
      ok(L.length === n, lab + " : " + L.length + " compétences au lieu de " + n);
      ok(L.every((r) => r.year === g - 11), lab + " : années mélangées");
      if (niv === "N") ok(!L.some((r) => r.niv === 1), lab + " : compétence MA2 affichée en MA1");
      if (niv === "R") ok(!L.some((r) => r.niv === 2), lab + " : compétence MA1 seule affichée en MA2");
      out.push(lab + " " + L.length + " (" + L.filter(Referentiel.hasQuestions).length + " avec questions)");
    }
    /* Maîtrise : anciennes données (format state.comps inchangé) + réponses simulées. */
    state = Engine.newState(P(12)); Engine.autoInit(state); state.placed = true;
    state.comps = { "factor:0": { r: [1, 1, 1, 1], n: 4, last: "2026-11-20" }, "f2:0": { r: [1, 0], n: 2, last: "2026-11-21" }, "eq2:0": { r: [1, 1, 0, 1], n: 4, last: "2026-11-22" }, "pyth:0": { r: [0, 0, 1], n: 3, last: "2026-11-01" } };
    const before = JSON.stringify(state.comps);
    const f = (c) => Referentiel.find(state.profile, c);
    /* 26.11 (revue p5, n° 3) : 4 réponses de niveau 1 seulement : note plafonnée à 5 (6 = une réponse de niveau ≥ 2 ou 5 réponses) */
    ok(Referentiel.note(state, f("1.AL.03a")) === 5, "1.AL.03a (factor niv. 1, 4/4) : note " + Referentiel.note(state, f("1.AL.03a")));
    ok(Referentiel.note(state, f("1.FO.07a")) === null, "1.FO.07a : 2 réponses seulement, pas de note");
    ok(Referentiel.note(state, f("1.GE.02a")) === null && !Referentiel.hasQuestions(f("1.GE.02a")), "1.GE.02a (énoncer) : sans question");
    /* 07.12 nuit (/contenu, décision n° 7) : liens de 1re PAR FORMES (avant : factor@1 pour 1.AL.03a, factor@23 pour 1.AL.03b, et 3 erreurs
       au niveau 2 donnaient 1 à 1.AL.03b) : les erreurs portent sur « maximal », forme de 1.AL.03b absente de 1.AL.03a. */
    for (let i = 0; i < 3; i++) Engine.recordComp(state, "factor", 2, 0, formKey({ ctx: "maximal" }));
    const n3b = Referentiel.note(state, f("1.AL.03b"));
    ok(n3b !== null && n3b < 5, "1.AL.03b après 3 erreurs sur sa forme « maximal » : note " + n3b);
    ok(Referentiel.note(state, f("1.AL.03a")) === 5, "1.AL.03a inchangée par des erreurs sur une forme qui n'est pas la sienne");
    Engine.recordComp(state, "f2", 1, 1);
    ok(Referentiel.note(state, f("1.FO.07a")) !== null, "1.FO.07a notée à la 3e réponse");
    const old = JSON.parse(before);
    ok(Object.keys(old).every((k) => state.comps[k] && state.comps[k].r.join() .startsWith(old[k].r.join())), "anciennes données de state.comps conservées");
    ok(JSON.stringify(state.comps["eq2:0"]) === JSON.stringify(old["eq2:0"]) && JSON.stringify(state.comps["pyth:0"]) === JSON.stringify(old["pyth:0"]), "enregistrements non touchés intacts");
    /* Écran : compétences officielles, code, intitulé, note, « travaillée en classe », rien ne dépasse à 360 px.
       09.12 (décision de l'enseignant : « Ma progression » remplace « Mes compétences ») : au Collège, les lignes « Je sais… » sont
       celles du Jour J (techniques) ; les compétences officielles sont RANGÉES PAR CHAPITRE, repliées sous les lignes, code en petit ;
       le reste dans « Autres compétences du programme ». */
    screenComps(); app.querySelectorAll("details:not(.bdg-sec)").forEach((d) => (d.open = true));
    const t = app.innerText, yr = (e) => !e.closest(".pg-olds"), codesOf = () => new Set([...app.querySelectorAll(".rcomp > span[title], .js-code")].filter(yr).map((e) => e.getAttribute("title"))); /* 09.12 après-midi : « Je sais… » validés, code en petit (.js-code) */
    ok(Referentiel.list(state.profile).every((r) => codesOf().has(r.code)), "1re : les 98 compétences rangées dans Ma progression (" + codesOf().size + ")");
    /* 09.12 après-midi (/app, « Je sais… » validés, src/jesais.js) : le « Je sais… » porte le code ; lignes sans question en gris */
    ok(!!app.querySelector('.js-code[title="1.AL.03a"]') && /mise en évidence/.test(app.querySelector('.js-code[title="1.AL.03a"]').closest(".js-row").textContent), "« Je sais… » affiché, code en petit");
    ok([...app.querySelectorAll(".js-off-row .tag")].some((e) => e.textContent === "en classe"), "« en classe » affiché");
    ok(/\d+ \/ \d+ consolidés cette année/.test(t), "compteur « consolidés cette année »");
    ok(app.querySelectorAll(".pg-olds").length <= 1, "1re : au plus un bloc d'années précédentes (chapitres du CO, 09.12)");
    let xs = overflow(); ok(!xs.length, "1re : débordement à 360 px : " + xs.slice(0, 3).join(" | "));
    ok(Badges.list(state).length > 0 && Array.isArray(Badges.notes(state)), "badges calculés");
    const card = progCard();
    ok(/consolidés cette année/.test(card.replace(/<[^>]+>/g, "")), "progCard : « Je sais… » consolidés cette année");
    /* « Me tester » sur une compétence officielle */
    const b = app.querySelector('.js-code[title="1.AL.03a"]').closest(".js-row").querySelector(".jstest"); /* 09.12 après-midi */
    ok(!!b, "bouton Me tester sur 1.AL.03a");
    if (b) {
      b.click();
      ok(session && session.ctest && session.ctest.row && session.ctest.row.codes.includes("1.AL.03a") && session.plan.length === 3, "Me tester : 3 questions, « Je sais… » qui porte la compétence");
      /* 07.12 nuit (décision n° 7) : liens par formes : factor à tous les niveaux qui tirent une forme de 1.AL.03a (avant : niveau 1 seulement) */
      ok(session.plan.every((x) => session.ctest.row.pairs.some(([i, d]) => x === i + "|" + d)), "Me tester : questions du « Je sais… » (" + session.plan.join(", ") + ")");
      ok(ctestNote(session.ctest) === Referentiel.note(state, session.ctest.row.ref), "bilan du test : note du « Je sais… » (ses codes réunis)");
      session = null;
    }
    /* 4e MA1 / MA2 : MA2 de 4e retiré en MA1 ; rien ne dépasse, tout déplié */
    for (const niv of ["N", "R"]) {
      state = Engine.newState(P(15, niv)); Engine.autoInit(state); state.placed = true; state.comps = { "derivprodquot:0": { r: [1, 1, 0.5], n: 3, last: "2026-11-24" } };
      screenComps(); app.querySelectorAll("details:not(.bdg-sec)").forEach((d) => (d.open = true));
      const L4 = Referentiel.list(state.profile), cs = codesOf();
      ok(L4.every((r) => cs.has(r.code)), "4e " + niv + " : " + L4.filter((r) => !cs.has(r.code)).length + " compétences de 4e absentes");
      ok(niv === "R" || !Referentiel.list(state.profile).some((r) => r.niv === 1), "4e MA1 : MA2 retiré");
      xs = overflow(); ok(!xs.length, "4e " + niv + " : débordement à 360 px : " + xs.slice(0, 3).join(" | "));
    }
    /* Profils CO, MP, France : affichage par notion inchangé */
    for (const [lab, p] of [["CO 10e", { system: "CH", grade: 10, track: "college" }], ["CO 11e", { system: "CH", grade: 11, track: "college" }], ["MP 2e", { system: "CH", grade: 13, track: "mp" }], ["FR 3e", { system: "FR", grade: 9, track: "college" }], ["FR 2nde", { system: "FR", grade: 10, track: "college" }]]) {
      state = Engine.newState({ ...p, minutes: 5 }); Engine.autoInit(state); state.placed = true;
      /* 02.12 : depuis les 25–26.11, CO, MP et France ont leur propre référentiel (ref_co, ref_mp, ref_fr) ; la page chargeait une liste
         de sources du 25.11 qui ne les contenait pas. Contrôle gardé : jamais le référentiel du Collège hors du Collège. */
      ok(Referentiel.of(state.profile) !== "MATU", lab + " : pas le référentiel du Collège");
      screenComps();
      ok(!app.querySelector('.rcomp [title^="1."], .rcomp [title^="2."]'), lab + " : aucune compétence du Collège affichée");
    }
    /* 02.12 (/contenu, 1re Collège « prête pour le test », formes de 1re dans le morceau « 12o » de src/riche_1c.js) : même contrôle
       que chapPret du CO (tests/ref_co.js), pour un chapitre de 1re : (a) notions du chapitre au catalogue de 1re ; (b) compétences
       du référentiel du Collège rattachées à une notion du chapitre ; (c) chaque niveau mélange au moins 3 techniques (TECH de 1re)
       et 4 formes, toutes de 1re (q.co = [12]) pour les notions à niveaux propres (PRET12 ; implication garde ses niveaux du 24.11, déjà de 1re) ; (d) toute forme servie a sa technique, toute forme de TECH est servie ; (e) Jour J
       (le Collège n'a pas de lignes du référentiel : une ligne par technique, jjRows) : chaque technique a une question au test
       complet ; (f) la 2e Collège ne reçoit aucune forme de 1re. */
    const chapPret12 = (nom, chap, ids, codes) => {
      state = Engine.newState(P(12)); Engine.autoInit(state); state.placed = true;
      const ch = Engine.catalog(state.profile).filter((c) => c.theme === "MATU." + chap).map((c) => c.id);
      ok(ids.every((id) => ch.includes(id)), nom + " 1re : notions du chapitre (" + ch.join(" ") + ")");
      for (const code of codes || []) { const r = Referentiel.find(state.profile, code); ok(!!r && Referentiel.plan(state.profile, r).some(([id]) => ch.includes(id)), nom + " 1re : " + code + " sans notion au chapitre"); }
      const used = {}, miss = [];
      for (const id of ids) { const T = TECH[id]; used[id] = new Set(); if (!T) { ok(false, id + " : pas de TECH en 1re"); continue; }
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set(); let notco = 0;
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, id, d, s); const k = T.findIndex((x) => ctxIn(x[1], qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx); if (PRET12.includes(id) && !(qq.co && qq.co.includes(12))) notco++; }
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(!notco, id + " " + d + " : " + notco + " questions sans co [12] (forme d'une autre classe)");
          techLvl(nom + " " + id, hit);
          ok(forms.size >= (d === 1 ? 3 : 4), id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => ![...used[id]].some((u) => ctxIn([c], u))); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")");
        for (const r of jjRows(id)) { let q = null; for (let k = 0; k < 3 && !q; k++) q = jjBuild(r, [2, 3, 1]); if (!q) miss.push(r.cid); } }
      ok(!miss.length, nom + " 1re : techniques sans question au test complet : " + miss.join(", "));
      state = Engine.newState(P(13)); Engine.autoInit(state); state.placed = true;
      const leak = ids.filter((id) => [1, 2, 3].some((d) => { for (let s = 1; s <= 40; s++) { const qq = Engine.make(state, id, d, s); if (qq.co && qq.co.includes(12) && !qq.co.includes(13)) return true; } return false; }));
      ok(!leak.length, nom + " : formes de 1re servies en 2e Collège (" + leak.join(", ") + ")");
      out.push(nom + " : " + ids.map((id) => id + " " + used[id].size).join(", "));
    };
    /* 03.12 (/contenu, 2e Collège « prête pour le test », morceau « 13o » de src/riche_2c.js) : même contrôle pour la 2e (PRET13, co [13]) ;
       la 1re et la 3e Collège ne reçoivent aucune forme de 2e. */
    const chapPret13 = (nom, chap, ids, codes) => {
      state = Engine.newState(P(13)); Engine.autoInit(state); state.placed = true;
      const ch = Engine.catalog(state.profile).filter((c) => c.theme === "MATU." + chap).map((c) => c.id);
      ok(ids.every((id) => ch.includes(id)), nom + " 2e : notions du chapitre (" + ch.join(" ") + ")");
      for (const code of codes || []) { const r = Referentiel.find(state.profile, code); ok(!!r && Referentiel.plan(state.profile, r).some(([id]) => ch.includes(id)), nom + " 2e : " + code + " sans notion au chapitre"); }
      const used = {}, miss = [];
      for (const id of ids) { const T = TECH[id]; used[id] = new Set(); if (!T) { ok(false, id + " : pas de TECH en 2e"); continue; }
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set(); let notco = 0;
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, id, d, s); const k = T.findIndex((x) => ctxIn(x[1], qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx); if (PRET13.includes(id) && !(qq.co && qq.co.includes(13))) notco++; }
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(!notco, id + " " + d + " : " + notco + " questions sans co [13] (forme d'une autre classe)");
          techLvl(nom + " " + id, hit);
          ok(forms.size >= (d === 1 ? 3 : 4), id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => ![...used[id]].some((u) => ctxIn([c], u))); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")");
        for (const r of jjRows(id)) { let q = null; for (let k = 0; k < 3 && !q; k++) q = jjBuild(r, [2, 3, 1]); if (!q) miss.push(r.cid); } }
      ok(!miss.length, nom + " 2e : techniques sans question au test complet : " + miss.join(", "));
      const leak = [];
      for (const G of [12, 14]) { state = Engine.newState(P(G)); Engine.autoInit(state); state.placed = true;
        for (const id of ids) if ([1, 2, 3].some((d) => { for (let s = 1; s <= 40; s++) { const qq = Engine.make(state, id, d, s); if (qq.co && qq.co.length === 1 && qq.co[0] === 13) return true; /* formes du morceau 13o (co [13] seul) ; v27-hom3-affiches (co [13, 14, 15]) est antérieure */ } return false; })) leak.push(G + ":" + id); }
      ok(!leak.length, nom + " : formes de 2e servies en 1re ou en 3e Collège (" + leak.join(", ") + ")");
      out.push(nom + " : " + ids.map((id) => id + " " + used[id].size).join(", "));
    };
    /* 03.12 (/contenu, 3e Collège « prête pour le test », morceau « 14o » de src/riche_col34.js) : même contrôle pour la 3e (PRET14, co [14]),
       profil MA2 (toutes les notions) ; en MA1, aucune forme réservée au MA2 (HORS_MA1) ; la 2e et la 4e ne reçoivent aucune forme de 3e. */
    const chapPret14 = (nom, chap, ids, codes) => {
      state = Engine.newState(P(14, "R")); Engine.autoInit(state); state.placed = true;
      const ch = Engine.catalog(state.profile).filter((c) => c.theme === "MATU." + chap).map((c) => c.id);
      ok(ids.every((id) => ch.includes(id)), nom + " 3e : notions du chapitre (" + ch.join(" ") + ")");
      for (const code of codes || []) { const r = Referentiel.find(state.profile, code); ok(!!r && Referentiel.plan(state.profile, r).some(([id]) => ch.includes(id)), nom + " 3e : " + code + " sans notion au chapitre"); }
      const used = {}, miss = [];
      for (const id of ids) { const T = TECH[id]; used[id] = new Set(); if (!T) { ok(false, id + " : pas de TECH en 3e"); continue; }
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set(); let notco = 0;
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, id, d, s); const k = T.findIndex((x) => ctxIn(x[1], qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx); if (PRET14.includes(id) && !(qq.co && qq.co.includes(14))) notco++; }
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(!notco, id + " " + d + " : " + notco + " questions sans co [14] (forme d'une autre classe)");
          techLvl(nom + " " + id, hit);
          ok(forms.size >= (d === 1 ? 3 : 4), id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => ![...used[id]].some((u) => ctxIn([c], u))); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")");
        for (const r of jjRows(id)) { let q = null; for (let k = 0; k < 3 && !q; k++) q = jjBuild(r, [2, 3, 1]); if (!q) miss.push(r.cid); } }
      ok(!miss.length, nom + " 3e : techniques sans question au test complet : " + miss.join(", "));
      /* MA1 : jamais de forme réservée au MA2 ; au moins 3 formes par niveau */
      state = Engine.newState(P(14, "N")); Engine.autoInit(state); state.placed = true;
      const cat1 = new Set(Engine.catalog(state.profile).map((c) => c.id));
      for (const id of ids) { if (!cat1.has(id)) continue; for (const d of [1, 2, 3]) { const forms = new Set(); let hors = 0;
        for (let s = 1; s <= 120; s++) { const qq = Engine.make(state, id, d, s); forms.add(qq.ctx); if (typeof HORS_MA1 !== "undefined" && HORS_MA1[id] && HORS_MA1[id].some((r) => r.test(String(qq.ctx || "") + " " + String(qq.q || "")))) hors++; }
        ok(!hors, id + " " + d + " MA1 : " + hors + " formes réservées au MA2"); ok(forms.size >= 3, id + " " + d + " MA1 : " + forms.size + " formes seulement"); } }
      const leak = [];
      for (const G of [13, 15]) { state = Engine.newState(P(G, G === 15 ? "R" : null)); Engine.autoInit(state); state.placed = true;
        for (const id of ids) if ([1, 2, 3].some((d) => { for (let s = 1; s <= 40; s++) { const qq = Engine.make(state, id, d, s); if (qq.co && qq.co.includes(14) && !qq.co.includes(G)) return true; } return false; })) leak.push(G + ":" + id); }
      ok(!leak.length, nom + " : formes de 3e servies en 2e ou en 4e Collège (" + leak.join(", ") + ")");
      out.push(nom + " : " + ids.map((id) => id + " " + used[id].size).join(", "));
    };
    const chapPret15 = (nom, chap, ids, codes) => {
      state = Engine.newState(P(15, "R")); Engine.autoInit(state); state.placed = true;
      const ch = Engine.catalog(state.profile).filter((c) => c.theme === "MATU." + chap).map((c) => c.id);
      ok(ids.every((id) => ch.includes(id)), nom + " 4e : notions du chapitre (" + ch.join(" ") + ")");
      for (const code of codes || []) { const r = Referentiel.find(state.profile, code); ok(!!r && Referentiel.plan(state.profile, r).some(([id]) => ch.includes(id)), nom + " 4e : " + code + " sans notion au chapitre"); }
      const used = {}, miss = [];
      for (const id of ids) { const T = TECH[id]; used[id] = new Set(); if (!T) { ok(false, id + " : pas de TECH en 4e"); continue; }
        for (const d of [1, 2, 3]) { const hit = new Set(), lost = new Set(), forms = new Set(); let notco = 0;
          for (let s = 1; s <= 200; s++) { const qq = Engine.make(state, id, d, s); const k = T.findIndex((x) => ctxIn(x[1], qq.ctx)); if (k < 0) lost.add(qq.ctx); hit.add(k); forms.add(qq.ctx); used[id].add(qq.ctx); if (PRET15.includes(id) && !(qq.co && qq.co.includes(15))) notco++; }
          ok(!lost.size, id + " " + d + " : formes sans technique (" + [...lost].join(", ") + ")");
          ok(!notco, id + " " + d + " : " + notco + " questions sans co [14] (forme d'une autre classe)");
          techLvl(nom + " " + id, hit);
          ok(forms.size >= (d === 1 ? 3 : 4), id + " niveau " + d + " : " + forms.size + " formes seulement"); }
        const never = T.flatMap((x) => x[1]).filter((c) => ![...used[id]].some((u) => ctxIn([c], u))); ok(!never.length, id + " : formes de TECH jamais servies (" + never.join(", ") + ")");
        for (const r of jjRows(id)) { let q = null; for (let k = 0; k < 3 && !q; k++) q = jjBuild(r, [2, 3, 1]); if (!q) miss.push(r.cid); } }
      ok(!miss.length, nom + " 4e : techniques sans question au test complet : " + miss.join(", "));
      /* MA1 : jamais de forme réservée au MA2 ; au moins 3 formes par niveau */
      state = Engine.newState(P(15, "N")); Engine.autoInit(state); state.placed = true;
      const cat1 = new Set(Engine.catalog(state.profile).map((c) => c.id));
      for (const id of ids) { if (!cat1.has(id)) continue; for (const d of [1, 2, 3]) { const forms = new Set(); let hors = 0;
        for (let s = 1; s <= 120; s++) { const qq = Engine.make(state, id, d, s); forms.add(qq.ctx); if (typeof HORS_MA1 !== "undefined" && HORS_MA1[id] && HORS_MA1[id].some((r) => r.test(String(qq.ctx || "") + " " + String(qq.q || "")))) hors++; }
        ok(!hors, id + " " + d + " MA1 : " + hors + " formes réservées au MA2"); ok(forms.size >= 3, id + " " + d + " MA1 : " + forms.size + " formes seulement"); } }
      const leak = [];
      for (const [G, pr] of [[14, P(14, "R")], ["MP 4e", P(15, null, { track: "mp" })], ["FR Tle", { system: "FR", grade: 12, track: "college", minutes: 5 }]]) { state = Engine.newState(pr); Engine.autoInit(state); state.placed = true;
        for (const id of ids) if ([1, 2, 3].some((d) => { for (let s = 1; s <= 40; s++) { let qq; try { qq = Engine.make(state, id, d, s); } catch (e) { return false; } if (qq.co && qq.co.includes(15)) return true; } return false; })) leak.push(G + ":" + id); }
      ok(!leak.length, nom + " : formes de 4e Collège servies en 3e, en MP 4e ou en France (" + leak.join(", ") + ")");
      out.push(nom + " : " + ids.map((id) => id + " " + used[id].size).join(", "));
    };
    chapPret12("1. Nombres", "M1C01", ["rel", "arith", "fracper", "puiss", "sci", "racprop", "fracops", "ratden"]);
    chapPret12("2. Ensembles", "M1C02", ["ensembles"]);
    chapPret12("3. Argumenter", "M1C03", ["tradalg", "contrex", "demoalg", "implication"]);
    chapPret12("4. Fonctions", "M1C04", ["tabval", "domaine", "fimg", "racinv", "absval", "lectgraph", "modaff", "morceaux", "transf", "graphefct"],
      ["1.FO.01a", "1.FO.01b", "1.FO.01c", "1.FO.02b", "1.FO.02c", "1.FO.03a", "1.FO.03b", "1.FO.03c", "1.FO.04a", "1.FO.04b", "1.FO.04c", "1.FO.04d", "1.FO.10c", "1.FO.11a", "1.FO.11b", "1.FO.12a", "1.FO.12d"]);
    chapPret12("5. Degrés 0 et 1", "M1C05", ["eq1", "eqfrac", "eqspec", "formule", "probeq", "sys2", "sysgraph", "sys3", "sysprob", "affine", "affzero", "sysineq", "ineq"],
      ["1.AL.04a", "1.AL.04b", "1.AL.04c", "1.AL.04d", "1.AL.04e", "1.AL.07a", "1.AL.07b", "1.AL.07c", "1.AL.07d", "1.AL.07e", "1.FO.05a", "1.FO.05b", "1.FO.05c", "1.FO.05d", "1.FO.06a", "1.FO.06b"]);
    chapPret12("6. Calcul littéral", "M1C06", ["reduire", "monomes", "polyop", "parenth", "distrib", "idrem", "factor", "factor2"],
      ["1.AL.01a", "1.AL.01b", "1.AL.01c", "1.AL.01d", "1.AL.02a", "1.AL.02b", "1.AL.02c", "1.AL.03a", "1.AL.03b", "1.AL.03c", "1.AL.03d", "1.AL.03e"]);
    /* 02.12 (/contenu, 2e semestre) : 7. Degré 2 */
    chapPret12("7. Degré 2", "M1C07", ["eq2", "eq2disc", "eq2fact", "probeq2", "eq3", "f2", "f2expr", "inter", "ineq2", "trinfact", "optim", "bicarre", "f2formes", "f2trois", "interpar", "ineqfrac", "eqirr"],
      ["1.AL.05a", "1.AL.05b", "1.AL.05c", "1.AL.05d", "1.AL.05e", "1.AL.06a", "1.AL.06b", "1.AL.06c", "1.FO.07a", "1.FO.07b", "1.FO.07c", "1.FO.08a", "1.FO.08b", "1.FO.08c", "1.FO.09a", "1.FO.09b", "1.FO.09c", "1.FO.09d", "1.FO.12b", "1.FO.12c"]);
    chapPret12("8. De Thalès à Pythagore", "M1C08", ["pyth", "pythfig", "thales", "simil", "pythrec", "euclide", "droitesrem", "exactes", "geocomb"],
      ["1.GE.03a", "1.GE.03b", "1.GE.03c", "1.GE.03d", "1.GE.03e", "1.GE.03f", "1.GE.04b", "1.GE.04c", "1.GE.04d"]);
    chapPret12("9. Cercles", "M1C09", ["angtri", "angles", "cercthales"], ["1.GE.01a", "1.GE.01b", "1.GE.01c", "1.GE.01d"]);
    chapPret12("10. Trigonométrie", "M1C10", ["trigo", "trigexact", "trigrel"], ["1.GE.05a", "1.GE.05b", "1.GE.05c", "1.GE.05d", "1.GE.05e", "1.GE.06a", "1.GE.06b"]);
    /* 03.12 : 2e Collège, chapitre 1 */
    chapPret13("2e ch. 1 Équations cartésiennes", "M2C01", ["cart", "droites", "cercle", "droitesinter", "cercletan"],
      ["2.GE.03a", "2.GE.03b", "2.GE.03c", "2.GE.03d", "2.GE.03e", "2.GE.04a", "2.GE.04b", "2.GE.04c", "2.GE.05a", "2.GE.05b", "2.GE.05c"]);
    chapPret13("2e ch. 3 Fonctions polynomiales", "M2C03", ["polydiv", "polyfact", "polyexpr", "ineqpoly", "ineqgraph"],
      ["2.AL.01a", "2.AL.01b", "2.AL.01c", "2.AL.01d", "2.AL.01e", "2.AL.04b", "2.AL.04c", "2.AL.04e", "2.FO.04a", "2.FO.04b", "2.FO.04d", "2.FO.12c"]);
    chapPret13("2e ch. 4 Fonctions rationnelles", "M2C04", ["fracrat", "eqrat", "ineqfrac", "homog", "valint", "fracetage", "probrat", "homogrec"],
      ["2.AL.02a", "2.AL.02b", "2.AL.02c", "2.AL.02d", "2.AL.02e", "2.AL.03a", "2.AL.03b", "2.AL.03c", "2.AL.04d", "2.FO.06a", "2.FO.06b", "2.FO.06d"]);
    chapPret13("2e ch. 5 Exponentielles", "M2C05", ["expo", "modexp", "expfrac"], ["2.FO.10a", "2.FO.10b", "2.FO.11a", "2.FO.12a"]);
    chapPret13("2e ch. 6 Composition et réciproque", "M2C06", ["recip", "absval", "morceaux", "compo", "bijection", "decomp"],
      ["2.FO.01a", "2.FO.01b", "2.FO.01c", "2.FO.02a", "2.FO.02b", "2.FO.03a", "2.FO.03b", "2.FO.03c", "2.FO.05a", "2.FO.05b", "2.FO.05c"]);
    chapPret13("2e ch. 7 Logarithmes", "M2C07", ["log", "logbase"], ["2.FO.10c", "2.FO.10d", "2.FO.10e", "2.FO.11b", "2.FO.11c"]);
    chapPret13("2e ch. 8 Trigonométrie du triangle quelconque", "M2C08", ["sinlaw", "triaire"], ["2.GE.02a", "2.GE.02b", "2.GE.02c", "2.GE.02d", "2.GE.02e"]);
    chapPret13("2e ch. 9 Fonctions trigonométriques", "M2C09", ["trigfn", "trigcercle", "trigeq", "trigassoc", "trigeq2"],
      ["2.FO.07a", "2.FO.07b", "2.FO.07c", "2.FO.07d", "2.FO.07e", "2.FO.08a", "2.FO.08b", "2.FO.08c", "2.FO.09b", "2.FO.09c", "2.FO.12b"]);
    chapPret13("2e ch. 10 Géométrie vectorielle", "M2C10", ["vecteurs"]);
    /* 03.12 : 3e Collège */
    chapPret14("3e ch. 2 Limites et continuité", "M3C02", ["limites", "limitinf", "asymptotes", "continuite"], ["3.AN.01a", "3.AN.01b", "3.AN.01c", "3.AN.01d", "3.AN.01e", "3.AN.02a", "3.AN.02b"]);
    chapPret14("3e ch. 3 Dérivation", "M3C03", ["tauxvar", "nbderive", "derivref", "derivregles", "derivprodquot", "derivcomp", "tangente", "variations", "optimderiv", "derivseconde", "etudefct"],
      ["3.AN.03a", "3.AN.03b", "3.AN.03c", "3.AN.03d", "3.AN.04a", "3.AN.04c", "3.AN.05a", "3.AN.05b", "3.AN.05c", "3.AN.05d", "3.AN.07a", "3.AN.07b", "3.AN.07c", "3.AN.07d", "3.AN.08a", "3.AN.08b", "3.AN.10a", "3.AN.10b", "3.AN.10c"]);
    chapPret14("3e ch. 4 Dérivation (théorie)", "M3C04", ["derivth"], ["3.AN.06a", "3.AN.06b", "3.AN.09a"]);
    chapPret14("3e ch. 5 Combinatoire et probabilités", "M3C05", ["combi", "probaxiomes", "probarbre"], ["3.PS.01a", "3.PS.01b", "3.PS.01c", "3.PS.01d", "3.PS.01e", "3.PS.02a", "3.PS.02b", "3.PS.02c", "3.PS.02d"]);
    chapPret14("3e ch. 6 Géométrie vectorielle", "M3C06", ["vect3d", "colin", "droite3d", "plans", "posrel", "pscal3d", "distances", "sphere", "pvect"],
      ["3.GV.01a", "3.GV.01b", "3.GV.01c", "3.GV.01d", "3.GV.02a", "3.GV.02b", "3.GV.03a", "3.GV.03c", "3.GV.03d", "3.GV.03e", "3.GV.04a", "3.GV.04b", "3.GV.04c", "3.GV.04d", "3.GV.04e", "3.GV.05a", "3.GV.05b", "3.GV.05c", "3.GV.05d", "3.GV.06a", "3.GV.06b", "3.GV.06c", "3.GV.06d"]);
    /* 03.12 : 4e Collège (MA2 pour les notions renforcées ; contrôle MA1 dans chapPret15) */
    chapPret15("4e ch. 1 Intégration", "M4C01", ["primitives", "integrale", "aireint", "volrev", "intparties", "intsubst"],
      ["4.AN.01a", "4.AN.01b", "4.AN.01c", "4.AN.02a", "4.AN.02b", "4.AN.02c", "4.AN.03a", "4.AN.04a", "4.AN.04b", "4.AN.05a", "4.AN.05b", "4.AN.05c"]);
    chapPret15("4e ch. 2 Logarithme et exponentielle", "M4C02", ["lnexp", "croissance", "etudelnexp", "eqdiff"],
      ["4.AN.06a", "4.AN.06b", "4.AN.06c", "4.AN.06d", "4.AN.07a", "4.AN.07b", "4.AN.07c", "4.AN.08a", "4.AN.08b", "4.AN.08c", "4.AN.09a", "4.AN.09b"]);
    chapPret15("4e ch. 3 Algèbre linéaire", "M4C03", ["matrices", "translin", "appllin", "syslin", "bases"],
      ["4.GV.01a", "4.GV.01b", "4.GV.01c", "4.GV.01d", "4.GV.02a", "4.GV.02b", "4.GV.02c", "4.GV.02d", "4.GV.02e", "4.GV.03a", "4.GV.03b", "4.GV.03c", "4.GV.03d"]);
    chapPret15("4e ch. 4 Probabilités et statistique", "M4C04", ["condbayes", "varalea", "binomiale", "normale", "statdesc", "bayes", "densite", "approxnorm"],
      ["4.PS.01a", "4.PS.01b", "4.PS.01c", "4.PS.01d", "4.PS.02a", "4.PS.02b", "4.PS.02c", "4.PS.02d", "4.PS.03a", "4.PS.03b", "4.PS.03c", "4.PS.03d", "4.PS.03e", "4.PS.04a", "4.PS.04b", "4.PS.04c", "4.PS.04d"]);
    chapPret15("4e ch. 5 Nombres complexes", "M4C05", ["cplxalg", "cplxtrig", "cplxeq"], ["4.NC.01a", "4.NC.01b", "4.NC.01c", "4.NC.02a", "4.NC.02b", "4.NC.02c", "4.NC.02d", "4.NC.03a", "4.NC.03b", "4.NC.03c", "4.NC.04a", "4.NC.04b"]);
    chapPret15("4e ch. 6 Suites et séries", "M4C06", ["suitegeom", "serie"], ["4.AN.10a", "4.AN.10b", "4.AN.10c", "4.AN.10d", "4.AN.11a", "4.AN.11b", "4.AN.11c"]);
    chapPret15("4e ch. 7 Géométrie dans l'espace", "M4C07", ["geoesp"], ["4.GV.04a", "4.GV.04b", "4.GV.04c", "4.GV.04d"]);
    for (const key in TECHN) ok(TECHN[key].size >= 3, key + " : " + TECHN[key].size + " techniques seulement sur la notion (niveaux 1–3 réunis ; règle du 11.12 : grille avant techniques)");
  } catch (e) { bad.push("EXC " + e.message + " " + (e.stack || "").split("\n")[1]); }
  document.getElementById("out").textContent = (bad.length ? "ÉCHEC " + bad.join(" ; ") : "ok référentiel Collège : " + out.join(" · "));
})();
