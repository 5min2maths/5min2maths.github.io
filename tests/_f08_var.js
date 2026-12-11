/* /contenu faibles (08.12, hors suite) : variantes essayées (monkeypatch le temps d'un profil ; chaque fonction rend son « undo »). */
window.F08V = {
  /* P1 calibrage initial : positionnement qui finit sur ≤ 1 réussite → Mathélo au plus départ − 150 (0 réussite : − 200) */
  place() { window.F08_afterPlace = (st, miss, n) => { const r0 = Engine.newState(st.profile).elo.r, ok = n - miss < 0 ? 0 : Math.min(n, 5) - miss;
      const okN = (st.notions && Object.values(st.notions).filter((s) => s.placed && s.m === 0.75).length) || 0;
      if (okN <= 1) st.elo.r = Math.min(st.elo.r, r0 - (okN === 0 ? 200 : 150)); };
    return () => { delete window.F08_afterPlace; }; },
  /* mesure : sans les automatismes de fin de primaire (CH 9e) */
  noprim() { if (typeof PRIM === "undefined") return () => {}; PRIM.off = true; return () => { PRIM.off = false; }; },
  /* P3 primaire plus tôt : seuils relevés (réussite ≤ 50 %, Mathélo ≤ départ) */
  primplus() { if (typeof PRIM === "undefined") return () => {}; const o = { RATE: PRIM.RATE, ELO: PRIM.ELO, ELO2: PRIM.ELO2 }; Object.assign(PRIM, { RATE: 0.5, ELO: 950, ELO2: 1000 }); return () => Object.assign(PRIM, o); },
  /* P4 palier : notion réussie du 1er coup au niveau 1 sur 2 jours, sans échec dans les 3 dernières → prochaine question au niveau 2 (une par séance) */
  palier() { const ps = Engine.planSession;
    Engine.planSession = function (st, f) { const p = ps.call(this, st, f); if (!Array.isArray(p) || f === "auto") return p; let used = false;
      for (let i = 0; i < p.length && !used; i++) { const e = String(p[i]).split("|"), s = st.notions[e[0]]; if (!s || e[1] !== "1" || e[2] === "drill" || e[0].startsWith("PROB:")) continue;
        const A = (s.att || []).filter(Array.isArray), ok1 = A.filter((y) => y[2] === 1 && y[1] === 1);
        if (ok1.length >= 2 && new Set(ok1.map((y) => y[0])).size >= 2 && !A.slice(-3).some((y) => y[2] === 0) && !A.some((y) => y[1] >= 2 && y[2] === 1) && 2 <= difficultyCapF(st)) { e[1] = "2"; p[i] = e.join("|"); used = true; } }
      return p; };
    return () => { Engine.planSession = ps; }; },
  /* P5 retour en douceur : première séance après ≥ 3 jours sans activité → notions déjà réussies (box ≥ 1 ou ok ≥ 1), un niveau en dessous, sans leçon, 3 questions au plus */
  retour() { const ps = Engine.planSession;
    Engine.planSession = function (st, f) { const p = ps.call(this, st, f); const H = st.history || [], last = H.length ? H[H.length - 1].date : null;
      if (!last || !Array.isArray(p) || last > addDaysF(dayF(), -3)) return p;
      const okIds = Object.entries(st.notions).filter(([id, s]) => (s.ok || 0) >= 1 && GEN[id] && ["vu", "encours"].includes(s.status)).sort((a, b) => b[1].m - a[1].m).map(([id]) => id);
      if (!okIds.length) return p;
      const out = p.slice(0, 3).map((e, i) => { const x = String(e).split("|"); if (x[0].startsWith("PROB:")) return e; const id = okIds[i % okIds.length]; return id + "|1|" + (x[2] === "defi" || x[2] === "defi4" ? "app" : x[2] || "app"); });
      out.noLesson = true; return out; };
    return () => { Engine.planSession = ps; }; },
};
const difficultyCapF = (st) => (typeof difficultyCap === "function" ? difficultyCap(st.profile) : 3);
const dayF = () => (typeof day === "function" ? day() : new Date().toISOString().slice(0, 10));
const addDaysF = (d, n) => (typeof addDays === "function" ? addDays(d, n) : d);
