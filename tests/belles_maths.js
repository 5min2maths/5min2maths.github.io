/* « Belles maths partout » (17.12, demande de l'enseignant : « dans les leçons les maths sont parfois écrites en texte, par
   exemple 1/x écrit tel quel ; on n'arrive pas à écrire tout en belles maths partout ? »).
   Détecteur des maths écrites en texte brut HORS de \( \) dans les textes VUS par l'élève (aide de test, chargée après
   les fichiers de src/ ; section maths_texte de tests/enonces.html).
     BelleMaths.textes(P, graines)  → textes d'un profil : questions (énoncé, corrigé, indice(s), étapes du pas à pas,
                                     pièges, items a), b)…), leçons (intro, À retenir, exemples, piège), leçons actives
                                     (Devine, défis, questions ajoutées, Retiens) et rappels propres à une forme ;
     BelleMaths.defauts(texte)     → [{ type, extrait }] ;
     BelleMaths.scan(P, graines)   → { n, defauts: { clé: { n, type, champ, id, extrait, texte } } }.
   Hors contrôle (écriture simple tolérée, décision de l'enseignant du 17.12) : texte des figures SVG (étiquettes, aria-label),
   touches du clavier, unités (km/h, m/s, CHF/kg, cm², m³), dates, échelles (1 : 25'000), « ÷ » ou « : » entre nombres
   dans le texte (règle de l'app, filtre divSign), fractions de nombres seuls (2/3 : comptées à part, pas des défauts),
   messages redessinés à chaque geste d'une manipulation (fonctions miss / wins des leçons actives : hors d'atteinte). */
const BelleMaths = (() => {
  const UNIT1 = new Set(["m", "g", "s", "h", "l", "L", "t", "N", "W", "V", "A", "J", "a", "j"]);
  const UNITW = /^(?:k?m|c?m|mm|dm|dam|hm|km|ha|g|kg|mg|t|s|h|min|l|L|dl|cl|ml|mL|dL|cL|hL|CHF|EUR|€|Fr|fr|an|ans|jour|j|sem|mois|pers|élève|élèves|personne|habitant|habitants|kWh|Wh|W|kW|V|A|N|J|Pa|km²|m²|cm²|m³|cm³|dm³|°C|°|%|‰|pt|pts|point|points|unité|unités|bus|place|places|L\/100|kcal|cal|Mo|Go|ko|o|bit|px|tr|rad|Hz)$/;
  const UNIT_SUP = /^(?:m|cm|mm|dm|dam|hm|km|u|unités?|pi|ft|in)$/; /* cm², m³ : unités, pas des puissances */
  const SUP = "²³⁴⁵⁶⁷⁸⁹⁰¹ⁿ⁻";
  /* partie du texte que l'élève lit HORS formules : sans SVG, sans balises, sans \( \) ni \[ \] */
  const horsMaths = (s) => String(s == null ? "" : s)
    .replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<(script|style|pre|code)\b[\s\S]*?<\/\1>/g, " ") /* 18.12 : code Python (<pre class="py">) : du code, pas des maths */
    .replace(/\\\([\s\S]*?\\\)/g, " ⟦⟧ ").replace(/\\\[[\s\S]*?\\\]/g, " ⟦⟧ ")
    .replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    .replace(/[   ]/g, " ");
  const alpha = (t) => /^[A-Za-zÀ-ÿ]+$/.test(t);
  function defauts(s) {
    const t = horsMaths(s), H = [];
    const add = (type, m) => H.push({ type, extrait: m.trim().slice(0, 40) });
    /* 1. fraction a/b avec une lettre ou une parenthèse (1/x, (x + 1)/2, 3/(2x), u'/u) ; unités et fractions de nombres exclues */
    for (const m of t.matchAll(/([^\s«»"“”,;:!?]*)\s?\/\s?([^\s«»"“”,;:!?]*)/g)) {
      let L = m[1].replace(/^[«"(\[]+(?=.*[\w)])/, ""), R = m[2].replace(/[.)\]]+$/, (x) => (/\(/.test(m[2]) ? x : ""));
      if (/^https?:|www\./.test(m[0]) || /\/\//.test(m[0])) continue;
      const Lc = L.replace(/^[−\-]?\d+(?:[,.]\d+)?/, ""), Rc = R.replace(/[.]$/, "");
      if (!/[A-Za-zα-ω()√π]/.test(L + R)) continue;                               /* 2/3, 17/12 : nombres seuls */
      if ((alpha(Lc) || Lc === "" || UNITW.test(Lc)) && (UNITW.test(Rc) || (alpha(Rc) && Rc.length >= 2)) && !(Lc.length === 1 && !UNIT1.has(Lc)) && !(Rc.length === 1 && !UNIT1.has(Rc))) continue; /* km/h, CHF/kg, m/s, 3 €/kg, et/ou */
      if (alpha(L) && L.length >= 2 && alpha(Rc) && Rc.length >= 2) continue;     /* mots : « et/ou », « garçons/filles » */
      if (!/[\w)\]²³√π]/.test(L) || !/[\w(√π]/.test(R)) continue;               /* « tape-la avec / » : pas d'opérandes */
      if (/^\d+$/.test(L) && /^\d+$/.test(Rc)) continue;
      if (/^[A-Z]{2,}$/.test(Lc) || /^[A-Z]{2,}$/.test(Rc)) continue;             /* sigles */
      add("fraction", m[0]);
    }
    /* 2. puissance ^ (x^2, e^(2x), 10^-3) */
    for (const m of t.matchAll(/[\w)\]′'’]\s?\^\s?[\w(−\-{]+/g)) add("puissance ^", m[0]);
    /* 3. exposant Unicode collé à une lettre ou à une parenthèse (x², (x + 1)², xⁿ, x⁻¹) ; unités cm², m³ exclues */
    for (const m of t.matchAll(new RegExp("(?:^|[^A-Za-zÀ-ÿ])([A-Za-zα-ω]{1,3}|\\))([" + SUP + "]+)", "g"))) {
      if (m[1] !== ")" && UNIT_SUP.test(m[1])) continue;
      if (m[1].length > 1 && m[1] !== ")" && !/^[a-z]{1,2}$/.test(m[1])) continue;
      add("exposant ²", m[0]);
    }
    /* 4. racine √ suivie d'une expression (lettre, parenthèse) ; √50 (nombre seul) : compté à part */
    for (const m of t.matchAll(/√\s?(?:\(|[A-Za-z](?![a-zà-ÿ]))[^\s,;]*/g)) add("racine √", m[0]);
    /* 5. f(x) = …, f'(x), f(2) = … écrit en clair */
    for (const m of t.matchAll(/(?:^|[^A-Za-zÀ-ÿ])([a-zA-Z][′'’]*\(\s?[^()\s]{1,6}\s?\)\s?=)/g)) add("f(x) =", m[1]);
    for (const m of t.matchAll(/(?:^|[^A-Za-zÀ-ÿ])([a-zA-Z][′'’]+\(\s?[^()\s]{1,6}\s?\))/g)) add("f'(x)", m[1]);
    /* 6. x ↦ … */
    for (const m of t.matchAll(/[A-Za-z]\s?↦/g)) add("x ↦", m[0]);
    /* 7. · × ÷ entre lettres (3 · x, a × b, x ÷ 2) ; entre nombres : règle de l'app, pas un défaut */
    for (const m of t.matchAll(/(?:^|[^A-Za-zÀ-ÿ'’])(\(?[\d,]*[a-zA-Z][²³]?\)?\s?[·×÷]\s?[\w(]|[\w)]\s?[·×÷]\s?\(?[\d,]*[a-zA-Z](?![A-Za-zÀ-ÿ]))/g)) {
      const x = m[1]; if (/^[\d\s,·×÷()]+$/.test(x)) continue;
      const op = m.index + m[0].indexOf(x) + x.search(/[·×÷]/), avant = t.slice(Math.max(0, op - 16), op);
      if (/\d[\d,']*[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*\s?(?:km|m|cm|mm|dm|g|kg|s|h|L|min)[²³]?\s?$/.test(avant)) continue; /* 10 m × 6 m, 10³ m · 10³ m : dimensions avec unités */
      if (/[A-Za-zÀ-ÿ]{2,}/.test(x.replace(/[·×÷]/, " "))) continue;               /* « Défi 1 · Colorie », séparateurs */
      const gU = (t.slice(0, op).match(/(\S+)\s?$/) || [, ""])[1], dU = (t.slice(op + 1).match(/^\s?([^\s,;.)]+)/) || [, ""])[1];
      const gS = gU.replace(/[²³]$/, ""), dS = dU.replace(/[²³]$/, "");
      if (UNITW.test(gS) && UNITW.test(dS) && Math.max(gS.length, dS.length) >= 2) continue; /* 18.12 : produit d'unités (g × cm³, L × min², choix d'un QCM d'unités) */
      add("opération · × ÷", x);
    }
    /* 8. calcul littéral en clair : lettre seule collée à = + − < > ≤ ≥ et à un nombre ou une lettre (2x + 3 = 11, x = 4, a + b) */
    for (const m of t.matchAll(/(?:^|[\s(«])((?:[−\-]?\d+(?:,\d+)?)?[a-zA-Z][²³]?\s?(?:[=+−<>≤≥≠]|\s-\s)\s?[−\-]?\(?(?:\d|[a-zA-Z](?![A-Za-zÀ-ÿ'’])))/g)) {
      const x = m[1], lt = x.replace(/^[−\-]?\d+(?:,\d+)?/, "").match(/^[a-zA-Z][²³]?/)[0], av = t.slice(Math.max(0, m.index - 4), m.index + m[0].indexOf(x));
      if (/^[aày]\s/.test(x) && !/[=<>≤≥≠]/.test(x)) continue;                      /* « il y a », « a » verbe */
      if (/^[mghsLltajNWVAJ][²³]?$/.test(lt) && (/(?:[\d⟧]|\b[Uu]n)\s*$/.test(av) || /^\d/.test(x))) continue; /* 1 m = 100 cm, 1 h = 60 min, 1 L = 1 dm³ : unités */
      add("calcul en clair", x);
    }
    return H;
  }
  /* textes d'un profil ; [champ, id, niveau, ctx, texte] */
  function textes(P, graines, niveaux) {
    const T = [];
    state = Engine.newState({ ...P, minutes: 5 }); Engine.autoInit(state); const st = { profile: P };
    const cat = Engine.catalog(P).map((c) => c.id), ids = cat.filter((id) => GEN[id]);
    const push = (champ, id, d, ctx, x) => { if (typeof x === "string" && x.trim()) T.push([champ, id, d, ctx, x]); };
    for (const id of ids) for (const d of niveaux || [1, 2, 3, 4]) for (const s of graines) {
      let q; try { q = Engine.finalize(st, id, Engine.make(state, id, d, s)); } catch (e) { continue; }
      if (!q) continue; const c = q.ctx || "?";
      push("énoncé", id, d, c, q.q); push("corrigé", id, d, c, q.sol); push("indice", id, d, c, q.hint);
      (q.hints || []).forEach((x) => push("indice", id, d, c, x));
      (q.parts || []).forEach((p) => p && push("énoncé", id, d, c, p.label));
      (q.traps || []).forEach((x) => x && push("piège", id, d, c, x.m));
      (q.guide || []).forEach((g) => { if (!g) return; push("étape", id, d, c, g.ask); push("étape", id, d, c, g.sol); (g.traps || []).forEach((x) => x && push("piège", id, d, c, x.m)); });
    }
    for (const id of cat) {
      let L = null; try { L = lessonOf(id); } catch (e) {}
      if (L) { push("leçon", id, 0, "", L.intro); push("retiens", id, 0, "", L.regle); (L.exemple || []).forEach((x) => push("retiens", id, 0, "", x)); push("retiens", id, 0, "", L.piege); }
      let A = null; try { A = typeof actOf === "function" && typeof ACTIVE !== "undefined" && ACTIVE[id] ? actOf(id) : null; } catch (e) {}
      if (A) {
        const p = A.predict || {}; push("leçon", id, 0, "devine", p.q); (p.choices || []).forEach((x) => push("leçon", id, 0, "devine", x)); push("leçon", id, 0, "devine", p.why);
        if (p.whyNo) Object.values(p.whyNo).forEach((x) => push("leçon", id, 0, "devine", x));
        (A.defis || []).forEach((x) => push("défi de leçon", id, 0, "défi", x));
        (A.plus || []).forEach((x) => { if (!x) return; push("défi de leçon", id, 0, "plus", x.d); push("défi de leçon", id, 0, "plus", x.ok); push("défi de leçon", id, 0, "plus", x.no); });
        const o = A.play && A.play.o; if (o) { if (typeof o.miss === "string") push("défi de leçon", id, 0, "miss", o.miss); }
        let r = null; try { r = typeof A.retiens === "function" ? A.retiens(L || {}) : A.retiens; } catch (e) {}
        if (r) { push("retiens", id, 0, "act", r.regle); (r.exemple || []).forEach((x) => push("retiens", id, 0, "act", x)); push("retiens", id, 0, "act", r.piege); }
      }
      const RX = (typeof RAPPEL_CTX !== "undefined" && RAPPEL_CTX[id] || []).concat((globalThis.RAPPEL_X && globalThis.RAPPEL_X[id]) || []);
      for (const [, x, sys] of RX) if (!sys || sys === (P.system || "CH")) push("rappel", id, 0, "", x);
    }
    return T;
  }
  function scan(P, graines, niveaux) {
    const T = textes(P, graines, niveaux), D = {}; let n = 0;
    const vus = new Set();
    for (const [champ, id, d, ctx, x] of T) {
      if (vus.has(champ + "|" + x)) continue; vus.add(champ + "|" + x); n++;
      for (const h of defauts(x)) {
        const k = id + "|" + (d ? "N" + d : "") + "|" + ctx + "|" + champ + "|" + h.type;
        if (!D[k]) D[k] = { n: 0, type: h.type, champ, id, extrait: h.extrait, texte: horsMaths(x).replace(/\s+/g, " ").trim().slice(0, 200) };
        D[k].n++;
      }
    }
    return { n, defauts: D };
  }
  return { defauts, textes, scan, horsMaths };
})();
