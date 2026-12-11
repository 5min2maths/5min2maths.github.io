/* /contenu faibles (08.12, hors suite, non commité) : copie étendue de simulateClass (tests/_simulation_testeur.js).
   Même modèle d'élève, mêmes graines, même ordre des tirages rnd() ; en plus :
   - opts.seedMath : Math.random du moteur graîné (comparaisons avant / après reproductibles) ;
   - opts.fidele : déroulé de l'app (positionnement, « Je ne sais pas » à 40 % au Mathélo, rejouer / remédiation / allègement) ;
   - mesures : Mathélo par semaine, écart question − niveau réel, réussite prévue, niveau 1, années antérieures, notions maîtrisées. */
async function simulateClass2(opts = {}) {
  const SEEDS = opts.seeds || [1, 7, 13, 29, 101];
  const DAYS = opts.days || 28;
  const START = '2026-12-07T12:00:00Z';
  const PROFILE = opts.profile || { system: 'CH', grade: 11, track: 'college', minutes: 5 };
  const MIN_PER_ITEM = 0.6, MIN_PER_LESSON = 1.5, MIN_PER_ERROR = 0.8;
  const LEARN_OK = 6, LEARN_HELPED = 8, LEARN_FAIL = 10, LEARN_CAP = 120;
  const F = !!opts.fidele, DKW = opts.dkw !== undefined ? opts.dkw : (F ? 0.4 : 1);
  const wk = (i) => i % 7;
  const STUDENTS = opts.students || [
    { n: 'Léa',   off: +250, days: () => 1,                          pDK: .02, pEasy: .10, quit: null },
    { n: 'Noah',  off: +200, days: (i) => (wk(i) < 5 ? 1 : 0),       pDK: .02, pEasy: .25, quit: null },
    { n: 'Emma',  off: 0,    days: (i, r) => (r() < .85 ? 1 : 0),    pDK: .05, pEasy: .05, quit: null },
    { n: 'Hugo',  off: -30,  days: (i, r) => (r() < .5 ? 1 : 0),     pDK: .08, pEasy: .03, quit: 3 },
    { n: 'Inès',  off: +20,  days: (i) => (i < 6 ? 1 : 0),           pDK: .05, pEasy: .05, quit: null },
    { n: 'Lucas', off: -250, days: (i, r) => (r() < .9 ? 1 : 0),     pDK: .10, pEasy: 0,   quit: null },
    { n: 'Chloé', off: -200, days: (i) => ([1, 4, 8, 11].includes(i) ? 1 : 0), pDK: .15, pEasy: 0, quit: 2 },
    { n: 'Tom',   off: +120, days: (i) => (i < 3 ? 3 : 0),           pDK: .03, pEasy: .10, quit: null },
    { n: 'Sarah', off: -150, days: (i, r) => (r() < .75 ? 1 : 0),    pDK: .30, pEasy: 0,   quit: null },
    { n: 'Yanis', off: -50,  days: (i) => ([0, 2, 3].includes(i) ? 1 : 0), pDK: .40, pEasy: .30, quit: null },
  ];
  const RealDate = window.__RD || Date; window.__RD = RealDate;
  let offset = 0;
  class FakeDate extends RealDate {
    constructor(...a) { if (a.length === 0) super(RealDate.now() + offset); else super(...a); }
    static now() { return RealDate.now() + offset; }
  }
  const t0 = new RealDate(START).getTime();
  const setDay = (i) => { offset = t0 + i * 864e5 - RealDate.now(); };
  const makeRnd = (seed) => { let s = seed | 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const errors = {}, logErr = (k, e) => { const m = k + ': ' + ((e && e.message) || e); errors[m] = (errors[m] || 0) + 1; };
  const runs = [], MR = Math.random;
  window.Date = FakeDate;
  try {
    for (const seed of SEEDS) {
      const rnd0 = makeRnd(seed), rows = [];
      for (const [si, P] of STUDENTS.entries()) {
        const rnd = opts.ownRnd ? makeRnd(seed * 1009 + si * 7 + 1) : rnd0;
        if (opts.seedMath) Math.random = makeRnd(seed * 7919 + si * 104729 + 13);
        setDay(0);
        const st = Engine.newState(PROFILE);
        Engine.autoInit(st);
        const elo0 = st.elo.r, theta0 = elo0 + P.off, learn = {};
        const M = { sessions: 0, items: 0, ok1: 0, ok2: 0, fail: 0, dk: 0, easy: 0, lessons: 0, abandons: 0, activeDays: 0, minutes: [], gap: 0, pp: 0, nq: 0, l1: 0, old: 0, wk: [], placeD: 0, zero: 0, endFail: 0, sessAns: 0, gItems: 0, gOk: 0, gSess: 0, lastAct: -1 };
        const th = (id) => theta0 + (learn[id] || 0);
        /* une réponse simulée : renvoie 'dk' | 'easy' | 1 | 2 | 3 (essais) ; le moteur est mis à jour par l'appelant */
        const answer = (id, d) => {
          const r = rnd();
          if (r < P.pDK) return 'dk';
          if (r < P.pDK + P.pEasy) return 'easy';
          const p = 1 / (1 + Math.pow(10, (itemRating(st.profile, id, d) - th(id)) / 400));
          if (rnd() < p) return 1; if (rnd() < .3 + .3 * p) return 2; return 3;
        };
        if (F) { /* positionnement (startPlacement, src/app.js) */
          const e0 = st.elo.r, plan = Engine.placementPlan(st); let miss = 0;
          for (let i = 0; i < plan.length && miss < 3; i++) {
            const id = plan[i], d = Engine.placementLevel(st, i); let a = answer(id, d); if (a === 'easy') a = 1;
            Engine.placementResult(st, id, a === 1 ? true : a === 'dk' ? null : false, d);
            if (a !== 1) miss++;
          }
          st.placeMiss = miss; st.placed = true; st.placedOn = '2026-12-07'; if (window.F08_afterPlace) window.F08_afterPlace(st, miss, plan.length); M.placeD = st.elo.r - e0;
        }
        const eloP = st.elo.r; let wkStart = st.elo.r;
        for (let day = 0; day < DAYS; day++) {
          setDay(day);
          if (day && day % 7 === 0) { M.wk.push(st.elo.r - wkStart); wkStart = st.elo.r; }
          const n = P.days(day, rnd); let active = false;
          for (let k = 0; k < n; k++) {
            let plan, fmt;
            try { fmt = Engine.todayFormat(st); plan = Engine.planSession(st, fmt); Engine.logFormat(st, fmt); }
            catch (e) { logErr('plan', e); continue; }
            plan = Array.isArray(plan) ? plan.slice() : plan;
            const gapS = k === 0 && M.lastAct >= 0 && day - M.lastAct >= 3; let answered = 0, score = 0, items = 0, lessons = 0, wrong = 0, errsRow = 0, lessonShown = false, aborted = false, last = null;
            let okS = 0; const S = { replayUsed: false, easeUsed: false, remed: new Set(), failRun: 0 };
            for (let i = 0; i < plan.length; i++) {
              const slot = plan[i], parts = String(slot).split('|'), id = parts[0], level = parts[1] ? +parts[1] : undefined, kind = parts[2], ns = st.notions[id];
              if (!lessonShown && ns && Engine.lessonDue(st, id)) { ns.lessonSeen = true; lessonShown = true; lessons++; }
              let q;
              try { q = Engine.make(st, id, level, undefined, true); } catch (e) { logErr('make:' + id, e); continue; }
              if (!q) { logErr('make-null:' + id, 'null'); continue; }
              const d = q.d || level || 1;
              let sc = 0, w = 1; const a = answer(id, d); if (a === 1) okS++;
              if (a === 'easy') { M.easy++; continue; }
              items++;
              const ir = itemRating(st.profile, id, d), pr = 1 / (1 + Math.pow(10, (ir - th(id)) / 400));
              M.gap += ir - th(id); M.pp += pr; M.nq++; if (d === 1) M.l1++; if (!Engine.isRecent(st, id)) M.old++;
              try {
                if (a === 'dk') { sc = Engine.record(st, id, d, 1, false); M.dk++; w = DKW; }
                else if (a === 1) { sc = Engine.record(st, id, d, 1, true); M.ok1++; learn[id] = Math.min(LEARN_CAP, (learn[id] || 0) + LEARN_OK); }
                else if (a === 2) { sc = Engine.record(st, id, d, 2, true); M.ok2++; learn[id] = Math.min(LEARN_CAP, (learn[id] || 0) + LEARN_HELPED); }
                else { sc = Engine.record(st, id, d, 3, false); M.fail++; learn[id] = Math.min(LEARN_CAP, (learn[id] || 0) + LEARN_FAIL); }
                if (opts.hookAfter) opts.hookAfter(st, id, d, a, sc);
                Engine.updateElo(st, id, d, sc, w);
              } catch (e) { logErr('record', e); }
              if (F) { /* onDone (src/app.js) : rejouer, remédiation, allègement */
                const ok1 = a === 1; let replay = null;
                if (!S.replayUsed && fmt !== 'auto' && !q.parts && !ok1) { try { replay = Engine.replayNext(st, plan, i, id, d, kind, { fmt }); } catch (e) { logErr('replay', e); } }
                if (replay) { plan[i + 1] = replay; S.replayUsed = true; }
                if (!replay && sc < 0.5 && !S.remed.has(id) && i + 1 < plan.length) { let p = null; try { p = Engine.remediation(st, id); } catch (e) {} if (p) { S.remed.add(id); plan[i + 1] = p + '|1|rem'; } }
                S.failRun = ok1 ? 0 : S.failRun + 1;
                if (!replay && !S.easeUsed && S.failRun >= 2 && i + 1 < plan.length) { let e2 = null; try { e2 = Engine.easeNext(st, plan, i, id, d); } catch (e) {} if (e2) { plan[i + 1] = e2; S.easeUsed = true; } }
              }
              answered++; score += sc >= 1 ? 1 : 0; last = sc;
              if (sc < 1) { wrong++; errsRow++; } else errsRow = 0;
              if (P.quit && errsRow >= P.quit) { aborted = true; break; }
            }
            if (gapS && answered > 0) { M.gSess++; M.gItems += items; M.gOk += okS; }
            if (answered > 0) { try { Engine.finishDay(st, answered, score); } catch (e) { logErr('finishDay', e); } active = true; if (!score) M.zero++; if (last !== null && last < 1) M.endFail++; M.sessAns++; }
            M.sessions++; M.items += items; M.lessons += lessons; if (aborted) M.abandons++;
            M.minutes.push(items * MIN_PER_ITEM + lessons * MIN_PER_LESSON + wrong * MIN_PER_ERROR);
          }
          if (active) { M.activeDays++; M.lastAct = day; }
        }
        M.wk.push(st.elo.r - wkStart);
        const ns = Object.values(st.notions);
        rows.push({ n: P.n, dElo: st.elo.r - elo0, dEloP: st.elo.r - eloP, placeD: M.placeD, eloVsTheta: st.elo.r - theta0, wk: M.wk,
          activeDays: M.activeDays, sessions: M.sessions, items: M.items, ok1: M.ok1, ok2: M.ok2, fail: M.fail, dk: M.dk, lessons: M.lessons, abandons: M.abandons,
          minAvg: M.minutes.length ? M.minutes.reduce((a, b) => a + b, 0) / M.minutes.length : 0,
          seen: ns.filter((x) => x.seen > 0).length, box3: ns.filter((x) => x.box >= 3).length, mast: ns.filter((x) => Engine.mastered(x)).length, mast1: ns.filter((x) => { const A = (x.att || []).filter(Array.isArray), ok = A.filter((y) => y[2] === 1); return x.seen > 0 && x.m >= 0.7 && ok.length >= 3 && new Set(ok.map((y) => y[0])).size >= 2 && !A.slice(-3).some((y) => y[2] === 0); }).length,
          gS: M.gSess, gI: M.gItems, gO: M.gOk,
          gap: M.nq ? M.gap / M.nq : 0, pp: M.nq ? M.pp / M.nq : 0, l1: M.nq ? M.l1 / M.nq : 0, old: M.nq ? M.old / M.nq : 0,
          zero: M.sessAns ? M.zero / M.sessAns : 0, endFail: M.sessAns ? M.endFail / M.sessAns : 0 });
      }
      runs.push(rows);
    }
  } finally { window.Date = RealDate; Math.random = MR; }
  const avg = (f, name) => runs.reduce((s, r) => s + r.find((x) => x.n === name)[f], 0) / runs.length;
  const table = STUDENTS.map((P) => {
    const a = (f) => avg(f, P.n), tot = a('ok1') + a('ok2') + a('fail') + a('dk');
    const wkA = [0, 1, 2, 3].map((j) => Math.round(runs.reduce((s, r) => s + (r.find((x) => x.n === P.n).wk[j] || 0), 0) / runs.length));
    return { n: P.n, j: +a('activeDays').toFixed(1), ok1: Math.round(100 * a('ok1') / Math.max(1, tot)), echec: Math.round(100 * (a('fail') + a('dk')) / Math.max(1, tot)),
      dElo: Math.round(a('dElo')), place: Math.round(a('placeD')), apres: Math.round(a('dEloP')), ecart: Math.round(a('eloVsTheta')), sem: wkA.join('/'),
      min: +a('minAvg').toFixed(1), vues: Math.round(a('seen')), box3: +a('box3').toFixed(1), maitr: +a('mast').toFixed(1), auto1: +a('mast1').toFixed(1),
      gap: Math.round(a('gap')), pp: Math.round(100 * a('pp')), l1: Math.round(100 * a('l1')), anc: Math.round(100 * a('old')), zero: Math.round(100 * a('zero')), finKO: Math.round(100 * a('endFail')), retour: a('gS') ? Math.round(100 * a('gO') / Math.max(1, a('gI'))) + '% (' + a('gS').toFixed(1) + ')' : '-' };
  });
  return { table, errors };
}
