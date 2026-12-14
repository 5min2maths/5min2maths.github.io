/* Sonde de ROBUSTESSE par tirages (14.12, /entretien ; outil de MESURE lu par tools/robustesse.py, jamais une page de la suite).
   Page générée par tools/robustesse.py : tests/_robustesse.html = tous les fichiers de build.py (JS) + ce fichier.
   Paramètres d'adresse : #classes=CH11,CH10 &n=20 (tirages par notion et niveau).
   Pour chaque classe (profil réel, notions de l'année : Engine.catalog(prof).current) × notion × niveau 1–3 × n graines,
   Engine.make(…) comme pour un élève, puis contrôles qui NE DOUBLENT PAS le robot (textes cassés, valeur triviale, figures :
   c'est tests/bot.html) :
     réponse fausse  : réponse attendue non finie (NaN, ∞) ;
     blocage         : exception ou tirage vide ; pas à pas dont la dernière étape « Résultat » attend une autre valeur que la question ;
     aide inutile    : piège sans message, piège en double, piège égal à la bonne réponse, piège non fini ; indice qui contient
                       la réponse (nombre de valeur absolue ≥ 2, absent de l'énoncé).
   Règles de niveau (2e indicateur, séparé) :
     formes          : formes (ctx) observées par notion et niveau : ≥ 3 au N1, ≥ 4 aux N2–N3 ;
     N1 automatisme  : mêmes critères que tests/difficulte.html (pas à pas ≥ 3 étapes, énoncé > 160 car., parties, « puis »,
                       « erreur », calculatrice, arrondi), comptés par forme de N1 ;
     oui / non au N1 : part des tirages N1 à réponse oui / non (ou vrai / faux) par notion, ≤ 1/3 ;
     niveau servi    : q.d = niveau demandé.
   Sortie : JSON dans <pre id="out">. */
(function () {
  const H = location.hash, out = document.getElementById("out");
  const CLS = decodeURIComponent((/classes=([^&]+)/.exec(H) || [])[1] || "CH9,CH10,CH11,CH12,CH13,FR9,FR10,FR11,FR12").split(",");
  const NS = +((/[#&]n=(\d+)/.exec(H) || [])[1] || 20);
  const strip = (h) => String(h || "").replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const prose = (t) => t.split(/ 1\) | \(1\) /)[0].replace(/\\\([\s\S]*?\\\)/g, "§");
  const MK = [["puis", /\bpuis\b/], ["erreur", /erreur/], ["calculatrice", /(?<![Ss]ans )calculatrice/], ["arrondi", /arrondi|au dixième|au centième|au millième/]];
  const why = (q) => { const r = [], g = (q.guide || []).length, p = prose(strip(q.q));
    if (g >= 3) r.push("étapes"); if (p.length > 160) r.push("long"); if ((q.parts || []).length >= 2) r.push("parties");
    for (const [n, re] of MK) if (re.test(p)) r.push(n); return r; };
  // nombres d'un texte (TeX compris) : 75\text{'}000 → 75000, 30{,}6 → 30.6
  const nums = (t) => { const s = String(t || "").replace(/\\text\{'\}|\\,|\\ |'|’| | /g, "").replace(/\{,\}/g, ",").replace(/−/g, "-");
    return (s.match(/-?\d+(?:,\d+)?/g) || []).map((x) => +x.replace(",", ".")); };
  const eq = (a, b) => a === b || Math.abs(a - b) <= 1e-9 * Math.max(Math.abs(a), Math.abs(b));
  const ouiNon = (q) => /oui-non|vrai-faux/.test(q.ctx || "") || (q.choix && /\boui\b/i.test(strip(q.q)) && /\bnon\b/i.test(strip(q.q))) || (q.choix && /\bvrai\b/i.test(strip(q.q)) && /\bfaux\b/i.test(strip(q.q)));
  const R = {};
  for (const cl of CLS) {
    const sys = cl.slice(0, 2), g = +cl.slice(2), prof = { system: sys, grade: g, track: sys === "FR" ? (g >= 10 ? "lycee" : "college") : "college" };
    const C = R[cl] = { tirages: 0, defauts: {}, exemples: {}, formes_ok: 0, formes_tot: 0, n1_formes: 0, n1_non_auto: 0, ouinon_ok: 0, ouinon_tot: 0, servi_faux: 0, servi_tot: 0, notions: 0, secondes: 0 };
    const t0 = Date.now();
    const vu = new Set();  // une question compte au plus une fois par catégorie
    const def = (cat, code, quoi) => { if (vu.has(cat + "|" + code)) return; vu.add(cat + "|" + code); C.defauts[cat] = (C.defauts[cat] || 0) + 1; const e = C.exemples[cat] = C.exemples[cat] || []; if (e.length < 8) e.push(code + " : " + quoi); };
    let st, cat;
    try { st = Engine.newState(Object.assign({ minutes: 5 }, prof)); Engine.autoInit(st); cat = Engine.catalog(prof).filter((c) => c.current && GEN[c.id]); }
    catch (e) { C.erreur = String(e.message); continue; }
    C.notions = cat.length;
    for (const c of cat) for (const d of [1, 2, 3]) {
      const formes = new Set(), n1 = {}; let on = 0, nq = 0;
      for (let s = 1; s <= NS; s++) {
        let q = null;
        try { q = Engine.make(st, c.id, d, s); } catch (e) { C.tirages++; def("blocage", c.id + "-" + d + "-" + s, "exception " + String(e.message).slice(0, 80)); continue; }
        C.tirages++;
        if (!q) { def("blocage", c.id + "-" + d + "-" + s, "tirage vide"); continue; }
        nq++; formes.add(q.ctx || "?"); C.servi_tot++; if (q.d !== d) C.servi_faux++;
        const sp = q.spec || {}, code = q.code || c.id + "-" + d + "-" + s;
        if (sp.kind === "value" && !isFinite(sp.value)) def("réponse fausse", code, "réponse attendue non finie (" + sp.value + ")");
        if ((sp.kind === "pair" || sp.kind === "set") && (sp.values || []).some((v) => !isFinite(v))) def("réponse fausse", code, "valeur attendue non finie");
        const G = q.guide || [], last = G[G.length - 1];
        if (sp.kind === "value" && isFinite(sp.value) && !q.parts && last && last.spec && last.spec.kind === "value" && /r[ée]sultat/i.test(strip(last.ask)) && !eq(last.spec.value, sp.value))
          def("blocage", code, "pas à pas : « Résultat » attend " + last.spec.value + ", la question " + sp.value);
        const seenT = [];
        for (const t of q.traps || []) {
          if (!String(t.m || "").replace(/<[^>]+>/g, "").trim()) def("aide inutile", code, "piège sans message (" + t.v + ")");
          if (typeof t.v === "number") {
            if (!isFinite(t.v)) def("aide inutile", code, "piège non fini");
            else if (sp.kind === "value" && isFinite(sp.value) && eq(t.v, sp.value) && !q.choix) def("aide inutile", code, "piège égal à la bonne réponse (" + t.v + ")");
            if (seenT.some((v) => eq(v, t.v))) def("aide inutile", code, "piège en double (" + t.v + ")");
            seenT.push(t.v);
          }
        }
        /* indice qui donne la réponse : seulement un indice construit sur le tirage (il reprend au moins un nombre de l'énoncé ≥ 2,
           sinon c'est un indice générique « de 5 à 9 ») ; réponse ≥ 10 en valeur absolue, pas une puissance de 10, absente de l'énoncé */
        if (sp.kind === "value" && isFinite(sp.value) && Math.abs(sp.value) >= 10 && !Number.isInteger(Math.log10(Math.abs(sp.value))) && !q.choix && q.hint) {
          const nq = nums(strip(q.q)), nh = nums(q.hint);
          const inQ = nq.some((v) => eq(v, sp.value)), inH = nh.some((v) => eq(v, sp.value)), lie = nh.some((v) => Math.abs(v) >= 2 && nq.some((w) => eq(v, w)));
          if (inH && !inQ && lie) def("aide inutile", code, "l'indice contient la réponse " + sp.value + " : « " + strip(q.hint).slice(0, 90) + " »");
        }
        if (d === 1) { const w = why(q); n1[q.ctx || "?"] = n1[q.ctx || "?"] || w.length > 0; if (ouiNon(q)) on++; }
      }
      C.formes_tot++; if (formes.size >= (d === 1 ? 3 : 4)) C.formes_ok++;
      if (d === 1) { C.n1_formes += Object.keys(n1).length; C.n1_non_auto += Object.values(n1).filter(Boolean).length;
        if (nq) { C.ouinon_tot++; if (on / nq <= 1 / 3) C.ouinon_ok++; } }
    }
    C.secondes = Math.round((Date.now() - t0) / 1000);
  }
  out.textContent = JSON.stringify({ date: new Date().toISOString(), n: NS, classes: R });
})();
