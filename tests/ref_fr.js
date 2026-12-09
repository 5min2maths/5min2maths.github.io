/* Référentiel France dans « Mes compétences » (25.11, phase France : tools/ref_fr.py, src/ref_fr.js, src/referentiel.js).
   Nombre d'items par classe (= tools/referentiels_fr.json), pastilles LSU sans chiffre, items non saisissables
   « travaillé en classe », années précédentes repliées (lycée : 2nde et collège à part), compteurs de la carte,
   « Me tester » limité au catalogue France, rien ne dépasse à 360 px, profils suisses inchangés. */
(function () {
  const out = [], bad = [];
  const ok = (c, m) => { if (!c) bad.push(m); };
  /* Comptes du JSON (25.11) : 6e 94 (cycle 3 2025) ; 5e 151 (cycle 4 2026) ; 4e 64 et 3e 53 (attendus 2019) ;
     2nde 91, 1re 60, Tle 52 (programmes 2026 ; Tle : 2019, 05.12 nuit ; automatismes compris ; 04.12 : 2nde + 12 automatismes de géométrie, statistiques, probabilités, AU.19–AU.30). */
  const EXP = [["6e", 6, 106], ["5e", 7, 151], ["4e", 8, 64], ["3e", 9, 53], ["2nde", 10, 91], ["1re", 11, 60], ["Tle", 12, 53]] /* 05.12 nuit : Tle sur le programme 2019 (en vigueur en 2026-2027), 52 items ; 09.12 (master c16d97e, 13 items officiels ajoutés) : 6e 94 → 106, Tle 52 → 53 */;
  const OLDS = { 6: 0, 7: 1, 8: 1, 9: 1, 10: 1, 11: 2, 12: 3 };
  const P = (grade) => ({ system: "FR", grade, track: "college", minutes: 5 });
  const overflow = () => {
    const R = app.getBoundingClientRect().right + 0.5, xs = [];
    app.querySelectorAll("*").forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && r.right > R) xs.push((e.className || e.tagName) + " " + (e.textContent || "").slice(0, 40)); });
    return xs;
  };
  const fresh = (p) => { state = Engine.newState(p); Engine.autoInit(state); state.placed = true; };
  try {
    /* 07.12 nuit (testeur France « Je prépare », 4e ronde, n° 1–2, graves) : test complet, chaque notion choisie a sa ligne garantie
       (ligne propre, ou ligne du référentiel RESTREINTE à elle ; avant : « échelle » absente 5 fois sur 12, 16 questions sur 24 en proba) */
    { const keep = typeof state !== "undefined" ? state : null; let nCh = 0;
      for (const p of [{ system: "FR", grade: 8, track: "college" }, { system: "FR", grade: 9, track: "college" }, { system: "FR", grade: 10, track: "lycee" }, { system: "CH", grade: 11, track: "co" }]) {
        const prof = { ...p, minutes: 5 }, by = {}; state = { profile: prof, prep: null };
        for (const c of Engine.catalog(prof)) (by[c.theme] = by[c.theme] || []).push(c.id);
        const sets = []; for (const [th, L] of Object.entries(by)) { if (L.length < 2) continue; if (L.length <= 16) sets.push([th, L]); else for (let k = 0; k + 4 <= L.length; k += 8) sets.push([th + " [" + k + "]", L.slice(k, k + 16)]); }
        for (const [th, ids] of sets) { let all; try { all = atAll(ids); } catch (e) { ok(false, "atAll " + th + " : " + e.message); continue; }
          const can = new Set(all.flatMap((r) => (r.pairs ? r.pairs.map(([i]) => i) : [r.id]))), rows = ftCap(all), sure = new Set(rows.filter((r) => !r.pairs || r.pairs.every(([i]) => i === r.id)).map((r) => r.id));
          const miss = [...can].filter((i) => !sure.has(i)); nCh++;
          ok(rows.length <= FT_MAX && (!miss.length || can.size > FT_MAX), "test complet " + p.system + "-" + p.grade + " « " + th + " » : notions sans question garantie " + miss.join(", ") + " (" + rows.length + " lignes)"); } }
      state = keep; ok(nCh > 8, "tests complets contrôlés : " + nCh); }
    ok(REF_FR.c.length === 578, "578 items dans REF_FR (" + REF_FR.c.length + ")"); /* 09.12 : 565 + 13 (master c16d97e) */
    const ids = new Set(NOTIONS.map((n) => n.id));
    for (const [lab, g, n] of EXP) {
      const p = P(g), L = Referentiel.list(p);
      ok(Referentiel.of(p) === "FR", lab + " : référentiel FR");
      ok(L.length === n, lab + " : " + L.length + " items au lieu de " + n);
      ok(L.every((r) => r.year === g), lab + " : classes mélangées");
      const linked = L.filter(Referentiel.hasQuestions);
      ok(linked.every((r) => r.links.every((id) => ids.has(id) && GEN[id])), lab + " : notion rattachée sans générateur");
      const testable = linked.filter((r) => Referentiel.plan(p, r).length);
      const hors = linked.filter((r) => !Referentiel.plan(p, r).length).map((r) => r.code);
      ok(!hors.length, lab + " : rattaché sans question du catalogue France : " + hors.slice(0, 5).join(", "));
      const drop = L.filter((r) => (REF_FR.q[r.code] || []).length && !r.links.length).map((r) => r.code + " [" + REF_FR.q[r.code].join(",") + "]");
      out.push(lab + " " + L.length + " (" + testable.length + " avec questions" + (drop.length ? " ; notions hors catalogue France : " + drop.join(" ") : "") + ")");
    }
    /* Écran 3e : codes, intitulés, domaines, pastilles LSU sans chiffre, « travaillé en classe ». */
    fresh(P(9));
    const f = (c) => Referentiel.find(state.profile, c);
    const r1 = Referentiel.list(state.profile).find((r) => Referentiel.hasQuestions(r) && Referentiel.plan(state.profile, r).length);
    const cid = Referentiel.cids(r1)[0];
    state.comps = { [cid]: { r: [1, 0, 1, 0, 1], n: 5, last: "2026-11-24" } };
    const before = JSON.stringify(state.comps);
    ok(Referentiel.note(state, r1) !== null, "3e : note calculée depuis state.comps");
    /* 09.12 (décision de l'enseignant : « Ma progression » remplace « Mes compétences ») : attendus RANGÉS PAR CHAPITRE (lignes
       « Je sais… » des chapitres de l'année, code officiel en petit), le reste dans « Autres attendus du programme » ; pastilles
       LSU sans chiffre ; plus de domaines ni de listes des années précédentes (chapitres des années précédentes repliés). */
    screenComps(); app.querySelectorAll("details:not(.bdg-sec)").forEach((d) => (d.open = true)); /* 09.12 : texte des chapitres et de « Comment ça marche ? » repliés */
    let t = app.innerText;
    const yr = (e) => !e.closest(".pg-olds") || !!e.closest(".pg-rev") /* 09.12 après-midi : automatismes de l'année rangés en révision par la maquette (5e, 2nde) */, codesOf = () => new Set([...app.querySelectorAll(".js-code, .pg-others .rcomp > span[title]")].filter(yr).map((e) => e.getAttribute("title") || e.textContent.trim()));
    const L3 = Referentiel.list(state.profile), lost = L3.filter((r) => !codesOf().has(r.code)).map((r) => r.code);
    ok(L3.length === 53 && !lost.length, "3e : les 53 attendus de l'année rangés dans Ma progression (absents : " + lost.slice(0, 5).join(" ") + ")");
    /* 09.12 après-midi (/app, « Je sais… » validés, src/jesais.js) : texte du « Je sais… » (maquette), code en petit */
    ok(!!app.querySelector('.js-code[title="' + r1.code + '"]') && !!app.querySelector('.js-code[title="' + r1.code + '"]').closest(".js-row").querySelector(".jl").textContent.trim(), "3e : « Je sais… » affiché, code officiel en petit (" + r1.code + ")");
    app.querySelectorAll("details").forEach((d) => (d.open = true));
    const notes = [...app.querySelectorAll(".js-row .note, .rcomp .note")];
    ok(notes.length && notes.every((e) => !/\d/.test(e.textContent)), "pastilles sans chiffre");
    ok(notes.every((e) => /^(Insuffisante|Fragile|Satisfaisante|Très bonne)$/.test(e.textContent.trim())), "pastilles LSU : " + [...new Set(notes.map((e) => e.textContent.trim()))].join(", "));
    ok(notes.some((e) => e.classList.contains("frag") || e.classList.contains("ok")), "pastille de niveau affichée (3/5 = fragile ou satisfaisante)");
    /* 09.12 après-midi : plus de bloc « Autres attendus » ; ligne sans question = grise (« bientôt » / « en classe »), ni pastille ni « Me tester » */
    const ns = [...app.querySelectorAll(".js-off-row")];
    ok(ns.length > 0 && ns.every((e) => !e.querySelector(".note") && !e.querySelector(".jstest") && /^(bientôt|en classe)$/.test(e.querySelector(".tag").textContent)), "3e : " + ns.length + " lignes grises, ni pastille ni « Me tester »");
    { const tp = app.querySelector(".pg-top").innerText; /* 09.12 : en-tête et aide (les intitulés dépliés peuvent dire « moyenne ») */ ok(/maîtrise/.test(tp) && !/note de 1 à 6|moyenne/.test(tp) && !/note de 1 à 6/.test(app.innerText), "3e : vocabulaire LSU, pas de note suisse"); }
    let xs = overflow(); ok(!xs.length, "3e : débordement à 360 px : " + xs.slice(0, 3).join(" | "));
    ok(JSON.stringify(state.comps) === before, "state.comps intact à l'affichage");
    let card = progCard().replace(/<[^>]+>/g, "");
    ok(/« Je sais… » consolidés cette année/.test(card), "progCard 3e : " + card.replace(/\s+/g, " ").slice(0, 160));
    /* « Me tester » : sur la ligne « Je sais… » qui porte le code */
    const row1 = app.querySelector('.js-code[title="' + r1.code + '"]'), b = row1 && row1.closest(".js-row").querySelector(".jstest");
    ok(!!b, "bouton Me tester sur " + r1.code);
    if (b) {
      b.click();
      ok(session && session.ctest && session.ctest.row && session.ctest.row.codes.includes(r1.code) && session.plan.length === 3, "Me tester : 3 questions"); /* 09.12 après-midi */
      const cat = new Set(Engine.catalog(P(9)).map((c) => c.id));
      ok(session.plan.every((x) => cat.has(x.split("|")[0])), "Me tester : notions du catalogue France (" + session.plan.join(", ") + ")");
      ok(ctestNote(session.ctest) === Referentiel.note(state, session.ctest.row.ref), "bilan du test : niveau du « Je sais… » (ses codes réunis, 09.12)");
      session = null;
    }
    /* Chaque classe : chapitres d'autres années repliés à part, rien ne dépasse à 360 px (tout déplié), attendus de l'année rangés. */
    for (const [lab, g, n] of EXP) {
      fresh(P(g)); screenComps();
      const o = app.querySelectorAll(".pg-olds");
      ok(o.length <= 1 && [...o].every((e) => !e.open), lab + " : révision / années précédentes repliées");
      if (g === 11) ok(app.textContent.includes("Automatismes") /* 09.12 : chapitre replié */, lab + " : automatismes");
      if (g === 10) ok(/Révision/.test(app.textContent) && [...app.querySelectorAll(".pg-rev .js-code")].some((e) => /^2nde\.AU\./.test(e.title)), lab + " : automatismes (section Révision de la maquette, 09.12 après-midi)");
      app.querySelectorAll("details").forEach((e) => (e.open = true));
      xs = overflow(); ok(!xs.length, lab + " : débordement à 360 px : " + xs.slice(0, 3).join(" | "));
      const cs = codesOf(), Lg = Referentiel.list(state.profile);
      ok(Lg.length === n && Lg.every((r) => cs.has(r.code)), lab + " : " + Lg.filter((r) => !cs.has(r.code)).length + " attendus de l'année absents de Ma progression");
      card = progCard().replace(/<[^>]+>/g, "");
      ok(/consolidés cette année/.test(card) && !/note|compétence/.test(card), lab + " : carte de Mon butin");
    }
    /* 06.12 (décision de l'enseignant du 05.12) : Jour J de 6e = intitulé COURT, l'officiel au toucher (REF_FR_COURT, jjLabel) ;
       tout attendu de 6e rattaché à une notion a son intitulé court, plus court que l'officiel ; 5e inchangée. */
    fresh(P(6));
    const L6 = Referentiel.list(state.profile).filter((r) => (r.links || []).length);
    const sansCourt = L6.filter((r) => !REF_FR_COURT[r.code] && r.label.length > 48).map((r) => r.code);
    /* 09.12 après-midi : la 6e affiche ses « Je sais… » validés (src/jesais.js) ; REF_FR_COURT ne sert plus qu'aux lignes d'avant (jjRefRows) :
       les 12 items de 6e ajoutés le 09.12 (master c16d97e) n'ont pas d'intitulé court, sans effet à l'écran */
    ok(!sansCourt.length || !!jsSpec(), "6e : attendus rattachés sans intitulé court : " + sansCourt.join(", "));
    const malCourt = Object.entries(REF_FR_COURT).filter(([c, s]) => { const r = Referentiel.list(state.profile).find((x) => x.code === c); return !(r && s.length < r.label.length && s.length <= 48); }).map(([c]) => c);
    ok(!malCourt.length, "6e : intitulés courts (≤ 48 signes, plus courts que l'officiel, attendus de 6e) : " + malCourt.join(", "));
    const ids6 = [...new Set(L6.flatMap((r) => r.links))], R6 = jjRefRows(ids6);
    ok(R6 && R6.length && R6.every((r) => (REF_FR_COURT[r.cid.slice(4)] ? r.full && r.label === REF_FR_COURT[r.cid.slice(4)] : (!r.full && r.label.length <= 48) || !!jsSpec() /* 09.12 après-midi : 6e en « Je sais… » validés ; items ajoutés le 09.12 sans intitulé court */)), "6e : lignes du Jour J à intitulé court + officiel");
    app.innerHTML = '<div class="card flat at-grid">' + R6.map((r) => '<div class="at-row"><span class="at-l">' + jjLabel(r) + '</span><span class="at-c">✓</span></div>').join("") + "</div>";
    ok(app.querySelectorAll(".at-full").length === R6.filter((r) => r.full).length && [...app.querySelectorAll(".at-full")].every((d) => !d.open), "6e : officiel replié au départ");
    app.querySelectorAll(".at-full").forEach((d) => (d.open = true));
    xs = overflow(); ok(!xs.length, "6e Jour J : débordement à 360 px (officiels dépliés) : " + xs.slice(0, 3).join(" | "));
    fresh(P(7));
    const L5 = Referentiel.list(state.profile).filter((r) => (r.links || []).length), R5 = jjRefRows([...new Set(L5.flatMap((r) => r.links))]);
    /* 07.12 nuit : depuis les rondes 1–2 des testeurs France, un intitulé officiel > 100 caractères est raccourci (jjCourt) et « Il … » est mis
       à l'infinitif sous « Je sais… » (jjSais) : l'officiel reste alors au toucher (full). Sinon, intitulé officiel tel quel. */
    ok(R5 && R5.length && R5.every((r) => !r.full || (r.label !== r.full && r.label.length <= r.full.length + 20)), "5e : intitulés officiels inchangés, ou raccourcis / à l'infinitif avec l'officiel au toucher");
    /* Profils suisses inchangés : Collège = REF_MATU (98 en 1re), CO et MP = compétences par notion. */
    fresh({ system: "CH", grade: 12, track: "college", minutes: 5 });
    ok(Referentiel.of(state.profile) === "MATU" && Referentiel.list(state.profile).length === 98, "Collège 1re : référentiel MATU, 98 compétences");
    screenComps(); app.querySelectorAll("details:not(.bdg-sec)").forEach((d) => (d.open = true)); t = app.innerText;
    ok(/note de 1 à 6/.test(t) && !/maîtrise|positionn|travaillé en classe\b/.test(t), "Collège 1re : notes 1–6, vocabulaire inchangé");
    ok(app.querySelectorAll(".pg-olds").length <= 1, "Collège 1re : au plus un bloc d'années précédentes (chapitres du CO, 09.12)");
    fresh({ system: "CH", grade: 15, track: "college", niv: "R", minutes: 5 }); screenComps();
    ok(app.querySelectorAll(".pg-olds").length === 1 && /Révision/.test(app.querySelector(".pg-olds summary").textContent), "Collège 4e : un seul bloc « Révision » (09.12 après-midi)");
    /* 25.11 (phase CO) : le CO a son référentiel (PER, src/ref_co.js), sans vocabulaire LSU ; MP inchangé. */
    for (const [lab, p] of [["CO 10e", { system: "CH", grade: 10, track: "college" }], ["CO 11e", { system: "CH", grade: 11, track: "college" }]]) {
      fresh({ ...p, minutes: 5 });
      ok(Referentiel.of(state.profile) === "CO", lab + " : référentiel du PER");
      screenComps(); app.querySelectorAll("details:not(.bdg-sec)").forEach((d) => (d.open = true)); t = app.innerText;
      ok(!!app.querySelector(".js-code") && /note de 1 à 6/.test(t) && !/maîtrise|positionn/.test(t), lab + " : référentiel du PER, notes 1–6");
    }
    /* 26.11 (phase MP) : la MP a son référentiel (plan d'études MP, src/ref_mp.js ; détail : tests/ref_mp.js). */
    fresh({ system: "CH", grade: 13, track: "mp", minutes: 5 });
    ok(Referentiel.of(state.profile) === "MP", "MP 2e : référentiel MP");
    screenComps(); app.querySelectorAll("details:not(.bdg-sec)").forEach((d) => (d.open = true)); t = app.innerText;
    ok(!!app.querySelector(".js-off .rcomp") && /note de 1 à 6/.test(t) && !/maîtrise|positionn|Plan d'études romand/.test(t), "MP 2e : objectifs MP (repliés par chapitre, 09.12), notes 1–6");
  } catch (e) { bad.push("EXC " + e.message + " " + (e.stack || "").split("\n")[1]); }
  document.getElementById("out").textContent = (bad.length ? "ÉCHEC " + bad.join(" ; ") : "ok référentiel France : " + out.join(" · "));
})();
