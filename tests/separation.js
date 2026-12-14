/* Séparation complète France / romand (25.11 soir, règle de l'auteur : « profil France voit des choses françaises
   uniquement, profil romand des choses romandes uniquement »). On ouvre chaque écran sous plusieurs profils et on
   cherche les marqueurs de l'autre système dans le texte affiché. #detail : liste complète. */
(function () {
  const DETAIL = /detail/.test(location.hash), SANSPZ = /sanspz/.test(location.hash), SANSQ = /sansq/.test(location.hash), ONLYPZ = /onlypz/.test(location.hash);
  const CH_MARK = [[/Genève|genevois/i, "Genève"], [/romand/i, "romand"], [/\bPER\b/, "PER"], [/\bCO\b|Cycle d'orientation|du Cycle\b/, "CO"], [/maturité|\bMP\b|\bmatu\b/i, "maturité/MP"],
    [/\bCHF\b|\bfrancs?\b/, "CHF"], [/(?<![\d^{])\b(9|10|11)e\b(?![\^{]| valeur)/, "9e–11e"] /* 26.11 : « 9e valeur » (rang dans une série, quartiles) n est pas une classe */, [/évaluation bilan|EVACOM|épreuves? communes?/i, "épreuve romande"], [/Collège de Genève|\bau Collège\b|du Collège\b/, "Collège GE"],
    [/\bPGDC|\bPPMC|cathète/, "vocabulaire suisse"], [/notes? de 1 à 6|note \(1 à 6\)|notes? sur 6|échelle de 1 à 6|notes suisses/, "notes 1–6"] /* 25.11 : « dé numéroté de 1 à 6 » n'est pas une note suisse */, [/Sésamath|HarmoS|plan d'études/i, "référentiel suisse"], [/Nombres et opérations|Fonctions et algèbre/, "domaine du PER"] /* 03.12 (enseignant : « Nombres et opérations, etc. est romand ») */];
  const FR_MARK = [[/€/, "€"], [/brevet|\bDNB\b/i, "brevet"], [/lycée|\b2nde\b|\bTle\b|terminale/i, "lycée"], [/Éducation nationale|académie|Bulletin officiel/i, "institution FR"], [/\bBO\b/, "institution FR"],
    [/\bPGCD\b|\bPPCM\b/, "vocabulaire FR"], [/maîtrise (insuffisante|fragile|satisfaisante)|\bLSU\b/i, "LSU"], [/collégien/i, "collégien"], [/épreuve anticipée/i, "épreuve anticipée"]];
  const PROFILES = [["FR 6e", { system: "FR", grade: 6, track: "college" }], ["FR 3e", { system: "FR", grade: 9, track: "college" }], ["FR 2nde", { system: "FR", grade: 10, track: "college" }], ["FR 1re", { system: "FR", grade: 11, track: "college" }], ["FR Tle", { system: "FR", grade: 12, track: "college" }],
    ["CH 9e", { system: "CH", grade: 9, track: "college" }], ["CH 11e", { system: "CH", grade: 11, track: "college" }], ["CH Col 1re", { system: "CH", grade: 12, track: "college" }], ["CH Col 2e", { system: "CH", grade: 13, track: "college" }], ["CH Col 3e", { system: "CH", grade: 14, track: "college" }], ["CH Col 4e", { system: "CH", grade: 15, track: "college" }], /* 03.12 */ ["CH MP 2e", { system: "CH", grade: 13, track: "mp" }]];
  const found = {}, add = (prof, scr, lab, ctx) => { const k = prof + " | " + scr + " | " + lab; if (!found[k]) found[k] = ctx; };
  const scan = (prof, scr, fr) => {
    const t = app.innerText || app.textContent;
    for (const [re, lab] of fr ? CH_MARK : FR_MARK) { const m = re.exec(t); if (m) add(prof, scr, lab, Array.from(t.slice(Math.max(0, m.index - 50), m.index + 50)).filter((c) => !/^[\ud800-\udfff]$/.test(c)).join("").replace(/\s+/g, " ")); }
    /* 03.12 (enseignant : « pour le Collège suisse, on utilise Nombres et opérations… : cohérent ? ») : les domaines du PER sont ceux
       du CO seulement ; au Collège et en MP, jamais « Nombres et opérations » ni « Fonctions et algèbre » (thèmes du référentiel du Collège) */
    if (/^CH (Col|MP)/.test(prof)) { const m = /Nombres et opérations|Fonctions et algèbre/.exec(t); if (m) add(prof, scr, "domaine du PER hors du CO", t.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, " ")); }
  };
  const SCREENS = [
    ["accueil", () => { homeTab = "today"; screenHome(); }], ["problème", () => { homeTab = "prob"; screenHome(); }], ["évaluation", () => { homeTab = "test"; screenHome(); }],
    ["carnet", () => { homeTab = "carnet"; screenHome(); }], ["progrès", () => { homeTab = "prog"; screenHome(); }], ["compétences", () => screenComps()], ["en classe", () => screenNow()],
    ["en classe (liste)", () => screenNowList()], ["réglages", () => screenSettings()], ["confidentialité", () => screenPrivacy()], ["mentions", () => screenLegal()],
    ["grades", () => screenGrades()], ["préparer", () => screenPrep()], ["changer de classe", () => { draft = { ...state.profile, keepSys: true }; screenLevel(); }],
    ["leçon", () => { const id = Engine.catalog(state.profile).filter((c) => c.current && LESSONS[c.id])[0]; if (id) screenLesson(id.id, () => {}); }],
    ["présentation élèves", () => { history.replaceState(null, "", "#decouvrir"); presentRoute(); }], ["présentation parents", () => { history.replaceState(null, "", "#parents"); presentRoute(); }],
    ["présentation enseignants", () => { history.replaceState(null, "", "#enseignants"); presentRoute(); }],
  ];
  const errs = [];
  for (const [pl, p] of PROFILES) {
    state = Engine.newState({ ...p, minutes: 5 }); Engine.autoInit(state); state.placed = true; homeTab = "today";
    const fr = p.system === "FR";
    for (const [sn, f] of SCREENS) {
      if (ONLYPZ && !/présentation/.test(sn)) continue;
      if (/présentation/.test(sn) && SANSPZ) continue;
      try { f(); if (typeof frDom === "function") frDom(app); scan(pl, sn, fr); } catch (e) { errs.push(pl + " " + sn + " : " + e.message); }
      history.replaceState(null, "", location.pathname); if (typeof pzStop === "function") pzStop();
    }
    /* questions de l'année : énoncés et corrections */
    const cur = SANSQ ? [] : Engine.catalog(p).filter((c) => c.current && GEN[c.id]);
    for (const c of cur) for (const d of [1, 2, 3]) {
      let q; try { q = Engine.make(state, c.id, d, 11 + d); } catch (e) { continue; }
      if (!q) continue;
      app.innerHTML = `<div>${q.q || ""}</div><div>${q.sol || ""}</div>`;
      scan(pl, "question " + c.id + "|" + d, fr);
    }
  }
  /* 25.11 (phase France des référentiels) : « Mes compétences » tout déplié, profils France (collège et lycée) et Collège
     de Genève : aucun code ni intitulé du référentiel de l'autre système. */
  const MATU_CODE = /\b[1-4]\.[A-Z]{2}\.\d{2}[a-z]\b/, FR_CODE = /\b(?:6e|5e|4e|3e|2nde|1re|Tle)\.[A-Z]{2}\.\d{2}\b/;
  const nsp = (x) => String(x).replace(/\s*([«»])\s*/g, "$1").replace(/\s+/g, " ").trim() /* 29.11 : guillemets collés par espace fine (2f714c6) */, labs = (D) => new Set(D ? D.c.map((c) => nsp(c[4])) : []), MATU_L = labs(typeof REF_MATU !== "undefined" && REF_MATU), FR_L = labs(typeof REF_FR !== "undefined" && REF_FR);
  /* 25.11 (phase CO) : profils CO (9e, 11e) = référentiel du PER (REF_CO) : ni code ni intitulé France ou Collège. */
  const CO_L = labs(typeof REF_CO !== "undefined" && REF_CO), OWN = { FR: FR_L, MATU: MATU_L, CO: CO_L };
  for (const [pl, p] of [["FR 3e", { system: "FR", grade: 9 }], ["FR Tle", { system: "FR", grade: 12 }], ["CH Col 1re", { system: "CH", grade: 12 }], ["CH Col 4e MA2", { system: "CH", grade: 15, niv: "R" }], ["CH CO 9e", { system: "CH", grade: 9 }], ["CH CO 11e", { system: "CH", grade: 11 }]]) {
    try {
      state = Engine.newState({ ...p, track: "college", minutes: 5 }); Engine.autoInit(state); state.placed = true;
      screenComps(); app.querySelectorAll("details").forEach((d) => (d.open = true));
      const fr = p.system === "FR", t = app.innerText, rows = [...app.querySelectorAll(".rcomp")];
      /* 09.12 (Ma progression) : au CO et en France, le référentiel est dans les lignes « Je sais… » (code en petit, .js-code) */
      if (!rows.length && !app.querySelector(".js-code")) errs.push(pl + " compétences : aucun item du référentiel officiel");
      for (const c of app.querySelectorAll(".js-code")) if (!Referentiel.find(state.profile, c.getAttribute("title") || c.textContent.trim())) add(pl, "compétences (déplié)", "code hors de son référentiel", c.textContent);
      const m = (fr ? MATU_CODE : FR_CODE).exec(t);
      if (m) add(pl, "compétences (déplié)", "code de l'autre référentiel", t.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, " "));
      const own = OWN[Referentiel.of(state.profile)] || new Set(), other = fr ? new Set([...MATU_L, ...CO_L]) : FR_L;
      if (p.system === "CH" && p.grade <= 11 && Referentiel.of(state.profile) !== "CO") errs.push(pl + " compétences : pas le référentiel du PER");
      for (const e of rows) {
        const rl = e.querySelector(".rl"), lab = nsp(rl ? rl.textContent : [...e.firstElementChild.childNodes].filter((n) => !(n.classList && n.classList.contains("rper"))).map((n) => n.textContent).join("")); /* 30.11 : sans le champ du PER (CO) ; 09.12 : Ma progression, intitulé seul (.rl, sans le code en petit) */
        if (other.has(lab) && !own.has(lab)) add(pl, "compétences (déplié)", "intitulé de l'autre référentiel", lab);
        if (!own.has(lab)) add(pl, "compétences (déplié)", "intitulé hors de son référentiel", lab);
      }
      scan(pl, "compétences (déplié)", fr);
    } catch (e) { errs.push(pl + " compétences (déplié) : " + e.message); }
  }
  const keys = Object.keys(found), byScr = {};
  for (const k of keys) { const [pr, sc, lab] = k.split(" | "); const s = sc.startsWith("question") ? "questions" : sc; (byScr[pr + " · " + s] = byScr[pr + " · " + s] || new Set()).add(lab); }
  const detail = DETAIL;
  /* 13.12 soir (enseignant) : N1 = automatisme, ≥ 3 formes suffisent au N1 (techniques contrôlées aux N2–N3 seulement).
  03.12 soir (/contenu, 6e française « prête pour le test », morceau fr6 de src/fr_act.js) : formes de 6e (q.fr = [6]) jamais
     servies hors de la 6e française ; en 6e, chaque notion prête : ≥ 3 techniques (TECH de 6e) et ≥ 4 formes par niveau, aucun
     résultat négatif, ni « irréductible » ; Jour J : chaque attendu de 6e rattaché (REF_FR) a sa ligne et une question. */
  const f6 = [];
  try {
    if (typeof PRETFR6 === "undefined" || PRETFR6.length < 20) f6.push("PRETFR6 absent ou incomplet");
    else {
      const st6 = Engine.newState({ system: "FR", grade: 6, track: "college", minutes: 5 }); Engine.autoInit(st6); const sv = state; state = st6;
      const hitT = (T, c) => T.findIndex((x) => x[1].some((k) => (k.endsWith("*") ? String(c || "").startsWith(k.slice(0, -1)) : k === c)));
      for (const id of PRETFR6) { const T = TECH[id]; if (!T || T.length < 3) { f6.push(id + " : TECH de 6e absent"); continue; }
        for (const d of [1, 2, 3]) { const fm = new Set(), tk = new Set();
          for (let sd = 1; sd <= 40; sd++) { const q = Engine.make(st6, id, d, sd); fm.add(q.ctx); const k = hitT(T, q.ctx); if (k < 0) f6.push(id + "@" + d + " forme sans technique " + q.ctx); else tk.add(k);
            if (!(q.fr && q.fr.includes(6))) f6.push(id + "@" + d + " forme hors du morceau fr6 " + q.ctx); if (q.spec && q.spec.kind === "value" && q.spec.value < 0) f6.push(id + "@" + d + " résultat négatif");
            if (/irréductible/.test(q.q)) f6.push(id + "@" + d + " « irréductible » en 6e"); }
          if (d === 1 ? fm.size < 3 : (fm.size < 4 || tk.size < 3)) f6.push(id + "@" + d + " : " + fm.size + " formes, " + tk.size + " techniques"); } }
      const ids = Engine.catalog(st6.profile).filter((c) => c.current).map((c) => c.id), rows = jjRefRows(ids) || [];
      for (const r of Referentiel.list(st6.profile, 6)) { if (!Referentiel.plan(st6.profile, r).some(([i]) => ids.includes(i))) continue; const row = rows.find((x) => x.cid === "ref:" + r.code); if (!row) f6.push("Jour J : pas de ligne " + r.code); else if (!jjBuild(row, [2, 3, 1])) f6.push("Jour J : pas de question " + r.code); }
      state = sv;
      for (const P of [{ system: "CH", grade: 9, track: "college" }, { system: "CH", grade: 11, track: "college" }, { system: "CH", grade: 12, track: "college" }, { system: "CH", grade: 12, track: "mp" }, { system: "FR", grade: 7, track: "college" }, { system: "FR", grade: 10, track: "college" }]) {
        const so = Engine.newState(Object.assign({ minutes: 5 }, P)); Engine.autoInit(so);
        for (const id of PRETFR6) for (const d of [1, 2, 3]) for (let sd = 1; sd <= 6; sd++) { let q; try { q = Engine.make(so, id, d, sd); } catch (e) { continue; } if (q && q.fr && q.fr.includes(6)) f6.push("forme de 6e servie en " + JSON.stringify(P) + " : " + id + "@" + d); } }
    }
  } catch (e) { f6.push("EXC " + e.message); }
  if (f6.length) errs.push("ÉCHEC 6e française : " + [...new Set(f6)].slice(0, 12).join(" ; "));
  /* 03.12 soir (/contenu, 5e française « prête pour le test », morceau fr5 de src/fr_act.js) : même contrôle en 5e (q.fr = [7]) ;
     en 5e, aucun produit, quotient ou carré d'un nombre négatif (4e) dans l'énoncé ou le corrigé, sauf repérage et sommes. */
  const f5 = [];
  try {
    if (typeof PRETFR5 === "undefined" || PRETFR5.length < 50) f5.push("PRETFR5 absent ou incomplet");
    else {
      const st5 = Engine.newState({ system: "FR", grade: 7, track: "college", minutes: 5 }); Engine.autoInit(st5); const sv = state; state = st5;
      const hitT = (T, c) => T.findIndex((x) => x[1].some((k) => (k.endsWith("*") ? String(c || "").startsWith(k.slice(0, -1)) : k === c)));
      const NEGX = /\(-\d[\d{},]*\)\s*(?:\\times|\\cdot|\\div|\^)|(?:\\times|\\cdot|\\div)\s*\(?-\s?\d|-\d+\^|\\frac\{-|-\\frac/, LOOSE = ["repere", "relrep", "reladd", "symetries"];
      for (const id of PRETFR5) { const T = TECH[id]; if (!T || T.length < 3) { f5.push(id + " : TECH de 5e absent"); continue; }
        for (const d of [1, 2, 3]) { const fm = new Set(), tk = new Set();
          for (let sd = 1; sd <= 40; sd++) { const q = Engine.make(st5, id, d, sd); fm.add(q.ctx); const k = hitT(T, q.ctx); if (k < 0) f5.push(id + "@" + d + " forme sans technique " + q.ctx); else tk.add(k);
            if (!(q.fr && q.fr.includes(7))) f5.push(id + "@" + d + " forme hors du morceau fr5 " + q.ctx);
            if (!LOOSE.includes(id) && NEGX.test(String(q.q) + " " + String(q.sol || ""))) f5.push(id + "@" + d + " calcul de 4e avec un négatif " + q.ctx);
            if (/irréductible/.test(q.q)) f5.push(id + "@" + d + " « irréductible » en 5e"); }
          if (d === 1 ? fm.size < 3 : (fm.size < 4 || tk.size < 3)) f5.push(id + "@" + d + " : " + fm.size + " formes, " + tk.size + " techniques"); } }
      const ids = Engine.catalog(st5.profile).filter((c) => c.current).map((c) => c.id), rows = jjRefRows(ids) || [];
      for (const id of ids) if (!PRETFR5.includes(id)) f5.push(id + " : notion de 5e hors du morceau fr5");
      for (const r of Referentiel.list(st5.profile, 7)) { if (!Referentiel.plan(st5.profile, r).some(([i]) => ids.includes(i))) continue; const row = rows.find((x) => x.cid === "ref:" + r.code); if (!row) f5.push("Jour J : pas de ligne " + r.code); else if (!jjBuild(row, [2, 3, 1])) f5.push("Jour J : pas de question " + r.code); }
      state = sv;
      for (const P of [{ system: "CH", grade: 9, track: "college" }, { system: "CH", grade: 11, track: "college" }, { system: "CH", grade: 12, track: "college" }, { system: "CH", grade: 12, track: "mp" }, { system: "FR", grade: 6, track: "college" }, { system: "FR", grade: 8, track: "college" }, { system: "FR", grade: 10, track: "college" }]) {
        const so = Engine.newState(Object.assign({ minutes: 5 }, P)); Engine.autoInit(so);
        for (const id of PRETFR5) for (const d of [1, 2, 3]) for (let sd = 1; sd <= 4; sd++) { let q; try { q = Engine.make(so, id, d, sd); } catch (e) { continue; } if (q && q.fr && q.fr.includes(7)) f5.push("forme de 5e servie en " + JSON.stringify(P) + " : " + id + "@" + d); } }
    }
  } catch (e) { f5.push("EXC " + e.message); }
  if (f5.length) errs.push("ÉCHEC 5e française : " + [...new Set(f5)].slice(0, 12).join(" ; "));
  /* 04.12 (/contenu, 4e française « prête pour le test », morceau fr4 de src/fr_act.js ; référentiel : attendus 2019) : même
     contrôle en 4e (q.fr = [8]) ; en 4e, ni double distributivité, ni identité remarquable, ni racine simplifiée (3√5), ni racine
     cubique, ni puissance d'exposant négatif d'une base autre que 10, ni boule, ni étendue ; notions retirées (FR_HIDE) absentes. */
  const f4 = [];
  try {
    if (typeof PRETFR4 === "undefined" || PRETFR4.length < 50) f4.push("PRETFR4 absent ou incomplet");
    else {
      const st4 = Engine.newState({ system: "FR", grade: 8, track: "college", minutes: 5 }); Engine.autoInit(st4); const sv = state; state = st4;
      const hitT = (T, c) => T.findIndex((x) => x[1].some((k) => (k.endsWith("*") ? String(c || "").startsWith(k.slice(0, -1)) : k === c)));
      const H4 = /\)\s*\(\s*[0-9a-z]+\s*[+-]|\)\^\{?2\}?\s*-\s*\(|\d\s*\\sqrt|\\sqrt\[3\]|(?:^|[^0-9])(?:[2-9]|1[1-9])\^\{?-\d|\\right\)\^\{?-|volume d'une (?:demi-)?boule|d'une sphère|une boule de rayon/; /* « une boule » comme proposition fausse (solide de révolution) : permis */
      for (const id of PRETFR4) { const T = TECH[id]; if (!T || T.length < 3) { f4.push(id + " : TECH de 4e absent"); continue; }
        for (const d of [1, 2, 3]) { const fm = new Set(), tk = new Set();
          for (let sd = 1; sd <= 40; sd++) { const q = Engine.make(st4, id, d, sd); fm.add(q.ctx); const k = hitT(T, q.ctx); if (k < 0) f4.push(id + "@" + d + " forme sans technique " + q.ctx); else tk.add(k);
            if (!(q.fr && q.fr.includes(8))) f4.push(id + "@" + d + " forme hors du morceau fr4 " + q.ctx);
            if (H4.test(String(q.q) + " " + String(q.sol || ""))) f4.push(id + "@" + d + " hors programme de 4e " + q.ctx);
            if (id !== "quartiles" && /[ée]tendue/.test(String(q.q))) f4.push(id + "@" + d + " étendue (3e) " + q.ctx);
            if (/irréductible/.test(q.q)) f4.push(id + "@" + d + " « irréductible » en 4e"); }
          if (d === 1 ? fm.size < 3 : (fm.size < 4 || tk.size < 3)) f4.push(id + "@" + d + " : " + fm.size + " formes, " + tk.size + " techniques"); } }
      const ids = Engine.catalog(st4.profile).filter((c) => c.current).map((c) => c.id), rows = jjRefRows(ids) || [];
      for (const id of ids) if (!PRETFR4.includes(id)) f4.push(id + " : notion de 4e hors du morceau fr4");
      for (const id of ["cercthales", "milieux"]) if (ids.includes(id)) f4.push(id + " : notion retirée de la 4e (FR_HIDE) encore au catalogue");
      if (!ids.includes("ratio")) f4.push("ratio absent de la 4e (programme 2020, remis le 04.12)");
      for (const r of Referentiel.list(st4.profile, 8)) { if (!Referentiel.plan(st4.profile, r).some(([i]) => ids.includes(i))) continue; const row = rows.find((x) => x.cid === "ref:" + r.code); if (!row) f4.push("Jour J : pas de ligne " + r.code); else if (!jjBuild(row, [2, 3, 1])) f4.push("Jour J : pas de question " + r.code); }
      state = sv;
      for (const P of [{ system: "CH", grade: 9, track: "college" }, { system: "CH", grade: 11, track: "college" }, { system: "CH", grade: 12, track: "college" }, { system: "CH", grade: 12, track: "mp" }, { system: "FR", grade: 6, track: "college" }, { system: "FR", grade: 7, track: "college" }, { system: "FR", grade: 9, track: "college" }, { system: "FR", grade: 10, track: "college" }]) {
        const so = Engine.newState(Object.assign({ minutes: 5 }, P)); Engine.autoInit(so);
        for (const id of PRETFR4) for (const d of [1, 2, 3]) for (let sd = 1; sd <= 3; sd++) { let q; try { q = Engine.make(so, id, d, sd); } catch (e) { continue; } if (q && q.fr && q.fr.includes(8) && !q.fr.includes(P.grade)) f4.push("forme de 4e servie en " + JSON.stringify(P) + " : " + id + "@" + d); } }
      if (!Engine.catalog({ system: "FR", grade: 9, track: "college" }).some((c) => c.id === "ratio")) f4.push("ratio retiré aussi de la 3e");
    }
  } catch (e) { f4.push("EXC " + e.message); }
  if (f4.length) errs.push("ÉCHEC 4e française : " + [...new Set(f4)].slice(0, 12).join(" ; "));
  /* 04.12 (/contenu, 3e française « prête pour le test », morceau fr3 de src/fr_act.js ; référentiel : attendus 2019) : même
     contrôle en 3e (q.fr = [9]) ; en 3e, ni quartiles, ni inéquations, ni vecteurs, ni réunion / intersection d'événements, ni
     racine cubique ou simplifiée (3√5), ni tableau de variations, ni composée, ni tangente à un cercle ; « irréductible » (pas
     « simplifiée au maximum ») ; notions retirées (FR_HIDE[9]) absentes ; défis de fimg et lectgraph hors programme non servis
     en 3e ; défis de volcone sans boule en 4e. */
  const f3 = [];
  try {
    if (typeof PRETFR3 === "undefined" || PRETFR3.length < 50) f3.push("PRETFR3 absent ou incomplet");
    else {
      const st3 = Engine.newState({ system: "FR", grade: 9, track: "college", minutes: 5 }); Engine.autoInit(st3); const sv = state; state = st3;
      const hitT = (T, c) => T.findIndex((x) => x[1].some((k) => (k.endsWith("*") ? String(c || "").startsWith(k.slice(0, -1)) : k === c)));
      const H3 = /[Qq]uartile|\\cap\b|\\cup\b|arbre (?:de probabilit|pondéré)|vecteur|\\vec\b|\\overrightarrow|\\sqrt\[3\]|racine cubique|\d\s*\\sqrt|tableau de variations|in[ée]quation|discriminant|forme canonique|f\(f\(|\\circ\b|tangente (?:en|à|au)\b|tangentes\b|syst[èe]me d'équations|aire d'une sphère/;
      for (const id of PRETFR3) { const T = TECH[id]; if (!T || T.length < 3) { f3.push(id + " : TECH de 3e absent"); continue; }
        for (const d of [1, 2, 3]) { const fm = new Set(), tk = new Set();
          for (let sd = 1; sd <= 40; sd++) { const q = Engine.make(st3, id, d, sd); fm.add(q.ctx); const k = hitT(T, q.ctx); if (k < 0) f3.push(id + "@" + d + " forme sans technique " + q.ctx); else tk.add(k);
            if (!(q.fr && q.fr.includes(9))) f3.push(id + "@" + d + " forme hors du morceau fr3 " + q.ctx);
            if (H3.test(String(q.q) + " " + String(q.sol || ""))) f3.push(id + "@" + d + " hors programme de 3e " + q.ctx);
            if (/simplifiée au maximum/.test(q.q)) f3.push(id + "@" + d + " « simplifiée au maximum » en 3e (irréductible)"); }
          if (d === 1 ? fm.size < 3 : (fm.size < 4 || tk.size < 3)) f3.push(id + "@" + d + " : " + fm.size + " formes, " + tk.size + " techniques"); } }
      const ids = Engine.catalog(st3.profile).filter((c) => c.current).map((c) => c.id), rows = jjRefRows(ids) || [];
      for (const id of ids) if (!PRETFR3.includes(id)) f3.push(id + " : notion de 3e hors du morceau fr3");
      for (const id of ["cercthales", "milieux", "ineq1", "vecgeo"]) if (ids.includes(id)) f3.push(id + " : notion retirée de la 3e (FR_HIDE) encore au catalogue");
      for (const r of Referentiel.list(st3.profile, 9)) { if (!Referentiel.plan(st3.profile, r).some(([i]) => ids.includes(i))) continue; const row = rows.find((x) => x.cid === "ref:" + r.code); if (!row) f3.push("Jour J : pas de ligne " + r.code); else if (!jjBuild(row, [2, 3, 1])) f3.push("Jour J : pas de question " + r.code); }
      for (const id of ["fimg", "lectgraph"]) for (let sd = 1; sd <= 12; sd++) { const q = Engine.make(st3, id, 4, sd); const t = String(q.q) + " " + String(q.sol || "") + " " + (q.parts || []).map((x) => x.label).join(" "); if (/f\(f\(|\\cup|\\le\b|\\ge\b/.test(t)) f3.push("défi hors programme de 3e servi : " + id + " " + q.ctx); }
      state = sv;
      const st4 = Engine.newState({ system: "FR", grade: 8, track: "college", minutes: 5 }); Engine.autoInit(st4); state = st4;
      for (let sd = 1; sd <= 20; sd++) { const q = Engine.make(st4, "volcone", 4, sd); const t = String(q.q) + " " + (q.parts || []).map((x) => x.label).join(" "); if (q.d === 4 && /\bboules?\b|sphère/.test(t)) f3.push("défi de volcone avec une boule servi en 4e (" + q.ctx + ")"); }
      state = sv;
      for (const P of [{ system: "CH", grade: 9, track: "college" }, { system: "CH", grade: 11, track: "college" }, { system: "CH", grade: 12, track: "college" }, { system: "CH", grade: 12, track: "mp" }, { system: "FR", grade: 6, track: "college" }, { system: "FR", grade: 7, track: "college" }, { system: "FR", grade: 8, track: "college" }, { system: "FR", grade: 10, track: "college" }]) {
        const so = Engine.newState(Object.assign({ minutes: 5 }, P)); Engine.autoInit(so);
        for (const id of PRETFR3) for (const d of [1, 2, 3]) for (let sd = 1; sd <= 3; sd++) { let q; try { q = Engine.make(so, id, d, sd); } catch (e) { continue; } if (q && q.fr && q.fr.includes(9) && !q.fr.includes(P.grade)) f3.push("forme de 3e servie en " + JSON.stringify(P) + " : " + id + "@" + d); } }
      if (!Engine.catalog({ system: "FR", grade: 10, track: "college" }).some((c) => c.id === "ineq1")) f3.push("ineq1 retiré aussi de la 2nde");
    }
  } catch (e) { f3.push("EXC " + e.message); }
  if (f3.length) errs.push("ÉCHEC 3e française : " + [...new Set(f3)].slice(0, 12).join(" ; "));
  /* 04.12 après-midi (/contenu, 2nde française « prête pour le test », morceau fr10 de src/fr_act.js ; référentiel : programme 2026,
     capacités attendues et automatismes) : même contrôle en 2nde (q.fr = [10]) ; ni forme canonique, ni discriminant, ni trinôme, ni
     système, ni produit scalaire, ni racine cubique, ni probabilités totales ; notions retirées (FR_HIDE[10]) absentes ; Jour J
     complet ; défis de fimg et lectgraph propres à la 2nde ; formes de 2nde jamais servies ailleurs. */
  const f10 = [];
  try {
    if (typeof PRETFR10 === "undefined" || PRETFR10.length < 35) f10.push("PRETFR10 absent ou incomplet");
    else {
      const st10 = Engine.newState({ system: "FR", grade: 10, track: "college", minutes: 5 }); Engine.autoInit(st10); const sv = state; state = st10;
      const hitT = (T, c) => T.findIndex((x) => x[1].some((k) => (k.endsWith("*") ? String(c || "").startsWith(k.slice(0, -1)) : k === c)));
      const H10 = /forme canonique|discriminant|\\Delta\b|trinôme|syst[èe]me d'équations|produit scalaire|\\sqrt\[3\]|racine cubique|probabilités totales|\bJass\b/;
      for (const id of PRETFR10) { const T = TECH[id]; if (!T || T.length < 3) { f10.push(id + " : TECH de 2nde absent"); continue; }
        for (const d of [1, 2, 3]) { const fm = new Set(), tk = new Set();
          for (let sd = 1; sd <= 40; sd++) { const q = Engine.make(st10, id, d, sd); fm.add(q.ctx); const k = hitT(T, q.ctx); if (k < 0) f10.push(id + "@" + d + " forme sans technique " + q.ctx); else tk.add(k);
            if (!(q.fr && q.fr.includes(10))) f10.push(id + "@" + d + " forme hors du morceau fr10 " + q.ctx);
            if (H10.test(String(q.q) + " " + String(q.sol || ""))) f10.push(id + "@" + d + " hors programme de 2nde " + q.ctx); }
          if (d === 1 ? fm.size < 3 : (fm.size < 4 || tk.size < 3)) f10.push(id + "@" + d + " : " + fm.size + " formes, " + tk.size + " techniques"); } }
      const ids = Engine.catalog(st10.profile).filter((c) => c.current).map((c) => c.id), rows = jjRefRows(ids) || [];
      for (const id of ids) if (!PRETFR10.includes(id)) f10.push(id + " : notion de 2nde hors du morceau fr10");
      for (const id of (FR_HIDE[10] || [])) if (ids.includes(id)) f10.push(id + " : notion retirée de la 2nde (FR_HIDE) encore au catalogue");
      for (const r of Referentiel.list(st10.profile, 10)) { if (!Referentiel.plan(st10.profile, r).some(([i]) => ids.includes(i))) continue; const row = rows.find((x) => x.cid === "ref:" + r.code); if (!row) f10.push("Jour J : pas de ligne " + r.code); else if (!jjBuild(row, [2, 3, 1])) f10.push("Jour J : pas de question " + r.code); }
      if (Referentiel.list(st10.profile, 10).filter((r) => /^2nde\.AU\./.test(r.code)).length < 30) f10.push("automatismes de 2nde incomplets (AU.01–AU.30)");
      for (const id of ["fimg", "lectgraph"]) for (let sd = 1; sd <= 10; sd++) { const q = Engine.make(st10, id, 4, sd); const t = String(q.q) + " " + String(q.sol || "") + " " + (q.parts || []).map((x) => x.label).join(" "); if (q.d === 4 && !(q.fr && q.fr.includes(10))) f10.push("défi commun servi en 2nde : " + id + " " + q.ctx); if (/a\(x - h\)\^2|forme canonique|exactement un antécédent/.test(t)) f10.push("défi hors programme de 2nde : " + id + " " + q.ctx); }
      state = sv;
      for (const P of [{ system: "CH", grade: 10, track: "college" }, { system: "CH", grade: 11, track: "college" }, { system: "CH", grade: 12, track: "college" }, { system: "CH", grade: 12, track: "mp" }, { system: "FR", grade: 9, track: "college" }, { system: "FR", grade: 11, track: "college" }, { system: "FR", grade: 12, track: "college" }]) {
        const so = Engine.newState(Object.assign({ minutes: 5 }, P)); Engine.autoInit(so);
        for (const id of PRETFR10) for (const d of [1, 2, 3, 4]) for (let sd = 1; sd <= 2; sd++) { let q; try { q = Engine.make(so, id, d, sd); } catch (e) { continue; } if (q && q.fr && q.fr.includes(10) && !q.fr.includes(P.grade)) f10.push("forme de 2nde servie en " + JSON.stringify(P) + " : " + id + "@" + d); } }
    }
  } catch (e) { f10.push("EXC " + e.message); }
  if (f10.length) errs.push("ÉCHEC 2nde française : " + [...new Set(f10)].slice(0, 12).join(" ; "));
  /* 05.12 nuit (/contenu, 1re française « prête pour le test », morceau fr11 de src/fr_act.js ; référentiel : programme de spécialité 2026,
     capacités attendues et automatismes) : même contrôle en 1re (q.fr = [11]) ; ni logarithme, ni primitive ni intégrale, ni loi
     binomiale, ni racine cubique, ni exposant fractionnaire ; notions retirées (FR_HIDE[11]) absentes ; automatismes rangés en
     « Automatismes » ; Jour J complet ; formes de 1re jamais servies ailleurs. */
  const f11 = [];
  try {
    if (typeof PRETFR11 === "undefined" || PRETFR11.length < 40) f11.push("PRETFR11 absent ou incomplet");
    else {
      const st11 = Engine.newState({ system: "FR", grade: 11, track: "college", minutes: 5 }); Engine.autoInit(st11); const sv = state; state = st11;
      const hitT = (T, c) => T.findIndex((x) => x[1].some((k) => (k.endsWith("*") ? String(c || "").startsWith(k.slice(0, -1)) : k === c)));
      const H11 = /\\ln\b|logarithme|primitive|intégrale|\\int\b|\\sqrt\[3\]|racine cubique|\\binom|loi binomiale|x\^\{\d\/\d\}|perpendiculaire à \\\(y =|\bJass\b/;
      for (const id of PRETFR11) { const T = TECH[id]; if (!T || T.length < 3) { f11.push(id + " : TECH de 1re absent"); continue; }
        for (const d of [1, 2, 3]) { const fm = new Set(), tk = new Set();
          for (let sd = 1; sd <= 40; sd++) { const q = Engine.make(st11, id, d, sd); fm.add(q.ctx); const k = hitT(T, q.ctx); if (k < 0) f11.push(id + "@" + d + " forme sans technique " + q.ctx); else tk.add(k);
            if (!(q.fr && q.fr.includes(11))) f11.push(id + "@" + d + " forme hors du morceau fr11 " + q.ctx);
            if (H11.test(String(q.q) + " " + String(q.sol || ""))) f11.push(id + "@" + d + " hors programme de 1re " + q.ctx); }
          if (d === 1 ? fm.size < 3 : (fm.size < 4 || tk.size < 3)) f11.push(id + "@" + d + " : " + fm.size + " formes, " + tk.size + " techniques"); } }
      const cat = Engine.catalog(st11.profile).filter((c) => c.current), ids = cat.map((c) => c.id), rows = jjRefRows(ids) || [];
      for (const id of ids) if (!PRETFR11.includes(id)) f11.push(id + " : notion de 1re hors du morceau fr11");
      for (const id of (FR_HIDE[11] || [])) if (ids.includes(id)) f11.push(id + " : notion retirée de la 1re (FR_HIDE) encore au catalogue");
      for (const c of cat) if (/^2nde · /.test(Engine.themeLabel(c.theme, st11.profile))) f11.push(c.id + " : chapitre « " + Engine.themeLabel(c.theme, st11.profile) + " » en 1re (automatisme attendu)");
      for (const r of Referentiel.list(st11.profile, 11)) { if (!Referentiel.plan(st11.profile, r).some(([i]) => ids.includes(i))) continue; const row = rows.find((x) => x.cid === "ref:" + r.code); if (!row) f11.push("Jour J : pas de ligne " + r.code); else if (!jjBuild(row, [2, 3, 1])) f11.push("Jour J : pas de question " + r.code); }
      if (Referentiel.list(st11.profile, 11).filter((r) => Referentiel.plan(st11.profile, r).some(([i]) => ids.includes(i))).length < 55) f11.push("1re : moins de 55 capacités entraînées par le catalogue");
      state = sv;
      for (const P of [{ system: "CH", grade: 11, track: "college" }, { system: "CH", grade: 12, track: "college" }, { system: "CH", grade: 13, track: "college" }, { system: "CH", grade: 13, track: "mp" }, { system: "FR", grade: 10, track: "college" }, { system: "FR", grade: 12, track: "college" }]) {
        const so = Engine.newState(Object.assign({ minutes: 5 }, P)); Engine.autoInit(so);
        for (const id of PRETFR11) for (const d of [1, 2, 3, 4]) for (let sd = 1; sd <= 2; sd++) { let q; try { q = Engine.make(so, id, d, sd); } catch (e) { continue; } if (q && q.fr && q.fr.includes(11) && !q.fr.includes(P.grade)) f11.push("forme de 1re servie en " + JSON.stringify(P) + " : " + id + "@" + d); } }
    }
  } catch (e) { f11.push("EXC " + e.message); }
  if (f11.length) errs.push("ÉCHEC 1re française : " + [...new Set(f11)].slice(0, 12).join(" ; "));
  /* 05.12 nuit (suite, /contenu, Tle française « prête pour le test », morceau fr12 de fr_act.js, programme 2019) : chaque notion du
     catalogue de Tle a ses niveaux propres (q.fr = [12]), au moins 3 formes propres par niveau (06.12), rien des maths expertes ;
     binom retirée (FR_HIDE[12], formes reprises dans binomiale) ; limites de polynôme (ou de quotient défini) en un point fini
     jamais servies en Tle (HORS_FR à borne haute) mais toujours servies en Suisse ; Jour J complet ; formes de Tle jamais servies ailleurs. */
  const f12 = [];
  try {
    if (typeof PRETFR12 === "undefined" || PRETFR12.length < 34) f12.push("PRETFR12 absent ou incomplet");
    else {
      const st12 = Engine.newState({ system: "FR", grade: 12, track: "college", minutes: 5 }); Engine.autoInit(st12); const sv = state; state = st12;
      const hitT = (T, c) => T.findIndex((x) => x[1].some((k) => (k.endsWith("*") ? String(c || "").startsWith(k.slice(0, -1)) : k === c)));
      const H12 = /\bmatrices?\b|nombres? complexes?|\\equiv|\bcongru|\bmodulo\b/;
      for (const id of PRETFR12) { const T = TECH[id]; if (!T || T.length < 3) { f12.push(id + " : TECH de Tle absent"); continue; }
        for (const d of [1, 2, 3]) { const fm = new Set(), tk = new Set();
          for (let sd = 1; sd <= 40; sd++) { const q = Engine.make(st12, id, d, sd); fm.add(q.ctx); const k = hitT(T, q.ctx); if (k < 0) f12.push(id + "@" + d + " forme sans technique " + q.ctx); else tk.add(k);
            if (!(q.fr && q.fr.includes(12))) f12.push(id + "@" + d + " forme hors du morceau fr12 " + q.ctx);
            if (H12.test(String(q.q) + " " + String(q.sol || ""))) f12.push(id + "@" + d + " hors programme de Tle " + q.ctx);
            if (id === "limites" && (q.ctx === "polynome" || q.ctx === "rationnelle-directe")) f12.push("limite en un point fini (= la valeur) servie en Tle"); }
          if (fm.size < 3) f12.push(id + "@" + d + " : " + fm.size + " formes"); } } /* 06.12 (enseignant) : formes propres au niveau, pas d'emprunt : au moins 3 formes, chacune rattachée à une technique */
      const cat = Engine.catalog(st12.profile).filter((c) => c.current), ids = cat.map((c) => c.id), rows = jjRefRows(ids) || [];
      for (const id of ids) if (!PRETFR12.includes(id)) f12.push(id + " : notion de Tle hors du morceau fr12");
      for (const id of (FR_HIDE[12] || [])) if (ids.includes(id)) f12.push(id + " : notion retirée de la Tle (FR_HIDE) encore au catalogue");
      for (const r of Referentiel.list(st12.profile, 12)) { if (!Referentiel.plan(st12.profile, r).some(([i]) => ids.includes(i))) continue; const row = rows.find((x) => x.cid === "ref:" + r.code); if (!row) f12.push("Jour J : pas de ligne " + r.code); else if (!jjBuild(row, [2, 3, 1])) f12.push("Jour J : pas de question " + r.code); }
      if (Referentiel.list(st12.profile, 12).filter((r) => Referentiel.plan(st12.profile, r).some(([i]) => ids.includes(i))).length < 45) f12.push("Tle : moins de 45 capacités entraînées par le catalogue");
      /* mécanisme HORS_FR à borne haute : écarté en Tle française, permis en Suisse (forme de la notion partagée) */
      if (!(HORS_FR.limites || []).some(([r, g, h]) => r === "polynome" && h === 12)) f12.push("règle HORS_FR limites / polynome absente");
      if (!Engine.horsCO(st12, "limites", { ctx: "polynome", q: "" })) f12.push("HORS_FR : limite de polynôme non écartée en Tle");
      state = sv;
      for (const P of [{ system: "CH", grade: 13, track: "college" }, { system: "CH", grade: 14, track: "college" }, { system: "CH", grade: 13, track: "mp" }, { system: "FR", grade: 10, track: "college" }, { system: "FR", grade: 11, track: "college" }]) {
        const so = Engine.newState(Object.assign({ minutes: 5 }, P)); Engine.autoInit(so);
        if (P.system === "CH" && Engine.horsCO(so, "limites", { ctx: "polynome", q: "" })) f12.push("HORS_FR : limite de polynôme écartée en " + JSON.stringify(P));
        for (const id of PRETFR12) for (const d of [1, 2, 3, 4]) for (let sd = 1; sd <= 2; sd++) { let q; try { q = Engine.make(so, id, d, sd); } catch (e) { continue; } if (q && q.fr && q.fr.includes(12) && !q.fr.includes(P.grade)) f12.push("forme de Tle servie en " + JSON.stringify(P) + " : " + id + "@" + d); } }
    }
  } catch (e) { f12.push("EXC " + e.message); }
  if (f12.length) errs.push("ÉCHEC Tle française : " + [...new Set(f12)].slice(0, 12).join(" ; "));
  /* 04.12 après-midi (/contenu, restes du collège français) : défis (niveau 4) du collège revus (HORS_FR de src/fr_couv.js, défis
     propres à une classe : PROBX f.fr) : défis de 6e de decdiv, de 5e de eq1, de 4e de lectgraph et distrib, de 3e de fimg et
     lectgraph ; aucun défi hors programme servi (division par un décimal en 6e, ax + b = cx + d, opposé d'une somme, angles
     inscrits, deux épreuves en 5e, f(x), double distributivité, exposant négatif d'une base ≠ 10 en 4e, milieu par le calcul). */
  const fd = [];
  try {
    const own = { 6: ["decdiv"], 7: ["eq1"], 8: ["lectgraph", "distrib"], 9: ["fimg", "lectgraph"] };
    const HD = { 6: /\\div \d+\{,\}\d|en fonction de n|\(n - 2\)|\)\(\d+ - \d/, 7: /\\times \(-\d|\d+t = \d+ - \d+t|\d+x\s*[+-]\s*\d+ = \d+x|angle inscrit|angle au centre|sans remise|deux dés|\d+x - \(\d+x/, 8: /f\(x\)|\)\s*\(\s*x\s*[+-]|\(x \+ \d+\)\(x|(?:^|[^0-9])[2-9]\^\{-\d|sans remise|deux dés|irréductible|x_B = 2/, 9: /f\(f\(|f\(x\) \\[lg]e\b|g\(x\) \\[lg]e\b|x_B = 2|forme canonique/ };
    const sv = state;
    for (const G of [6, 7, 8, 9]) { const so = Engine.newState({ system: "FR", grade: G, track: "college", minutes: 5 }); Engine.autoInit(so); state = so;
      const ids = Engine.catalog(so.profile).filter((c) => c.current).map((c) => c.id);
      for (const id of ids) for (let sd = 1; sd <= 8; sd++) { let q; try { q = Engine.make(so, id, 4, sd); } catch (e) { fd.push("EXC défi " + G + " " + id + " " + e.message); continue; }
        if (!q || q.d !== 4) continue; const t = String(q.q) + " " + String(q.sol || "") + " " + (q.parts || []).map((x) => x.label).join(" ");
        if (HD[G].test(t)) fd.push("défi hors programme en " + G + " : " + id + " " + q.ctx + " « " + (t.match(HD[G]) || [""])[0] + " »"); }
      for (const id of own[G]) { let n = 0; for (let sd = 1; sd <= 6; sd++) { const q = Engine.make(so, id, 4, sd); if (q && q.d === 4 && q.fr && q.fr.includes(G)) n++; } if (n < 6) fd.push(id + " : défi propre à la classe " + G + " absent (" + n + "/6)"); } }
    for (const P of [{ system: "CH", grade: 10, track: "college" }, { system: "CH", grade: 12, track: "college" }, { system: "FR", grade: 10, track: "college" }]) { const so = Engine.newState(Object.assign({ minutes: 5 }, P)); Engine.autoInit(so); state = so;
      for (const id of ["decdiv", "eq1", "lectgraph", "distrib", "fimg"]) for (let sd = 1; sd <= 6; sd++) { let q; try { q = Engine.make(so, id, 4, sd); } catch (e) { continue; } if (q && q.fr && !q.fr.includes(P.grade)) fd.push("défi du collège français servi en " + JSON.stringify(P) + " : " + id); } }
    state = sv;
  } catch (e) { fd.push("EXC " + e.message); }
  if (fd.length) errs.push("ÉCHEC défis du collège français : " + [...new Set(fd)].slice(0, 12).join(" ; "));
  const out = (keys.length || errs.length ? "ÉCHEC " + keys.length + " marqueurs de l'autre système\n" : "ok séparation France / romand\n") + errs.join("\n") + "\n" +
    Object.entries(byScr).map(([k, v]) => k + " : " + [...v].join(", ")).join("\n") + (detail ? "\n\n" + keys.map((k) => k + " → « " + found[k] + " »").join("\n") : "");
  document.getElementById("out").textContent = out;
})();
