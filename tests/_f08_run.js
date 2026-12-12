/* /contenu faibles (08.12, hors suite) : #prof=FR6,CH9,CH11,FR9&fid=1&v=a,b&graines=1,7,13,29,101&jours=28&orig=1 */
const PROFS = { FR6: { system: 'FR', grade: 6, track: 'college', minutes: 5 }, CH9: { system: 'CH', grade: 9, track: 'college', minutes: 5 },
  CH11: { system: 'CH', grade: 11, track: 'college', minutes: 5 }, FR9: { system: 'FR', grade: 9, track: 'college', minutes: 5 } };
const VARIANTS = (window.F08V = window.F08V || {});
(async function () {
  const H = decodeURIComponent(location.hash), opt = (k, d) => ((new RegExp(k + "=([^&]+)").exec(H) || [])[1] || d);
  const out = [], t1 = _D.now();
  try {
    window.Date = _D;
    const seeds = opt("graines", "1,7,13,29,101").split(",").map(Number), days = +opt("jours", "28"), vs = opt("v", "").split(",").filter(Boolean);
    for (const pk of opt("prof", "FR6,CH9,CH11,FR9").split(",")) {
      const undo = vs.map((v) => (VARIANTS[v] ? VARIANTS[v]() : (out.push("variante inconnue " + v), () => {})));
      try {
        if (opt("orig", "") === "1") {
          const R = await simulateClass({ seeds, days, profile: PROFS[pk] });
          out.push("## " + pk + " (simulateClass d'origine)");
          for (const x of R.table) out.push([x['élève'], x['jours actifs'], x['réussite 1er essai %'], x['échecs+JNSP %'], x['Δ Mathélo'], x['min/séance (moy)'], x['notions vues'], x['notions boîte≥3']].join(" | "));
          if (Object.keys(R.errors).length) out.push("erreurs " + JSON.stringify(R.errors));
        } else {
          const R = await simulateClass2({ seeds, days, profile: PROFS[pk], fidele: opt("fid", "") === "1", seedMath: true, ownRnd: opt("own", "1") === "1", dkw: opt("dkw", "") ? +opt("dkw", "") : undefined });
          out.push("## " + pk + (opt("fid", "") === "1" ? " fidèle" : " testeur") + (vs.length ? " v=" + vs.join(",") : ""));
          out.push("élève | j | ok1% | échec% | ΔElo | posit. | après | Elo−vrai | sem1/2/3/4 | min | vues | box≥3 | maîtr. | acquis niv1 | q−vrai | p prévu% | niv1% | anc% | séances 0 réussite% | fin sur raté% | retour après ≥3 j : ok1 (séances)");
          for (const x of R.table) out.push(Object.values(x).join(" | "));
          if (Object.keys(R.errors).length) out.push("erreurs " + JSON.stringify(R.errors));
        }
      } finally { undo.reverse().forEach((f) => f && f()); }
    }
  } catch (e) { out.push("EXC " + e.message + " " + e.stack); }
  document.getElementById("out").textContent = out.join("\n") + "\nfin " + Math.round((_D.now() - t1) / 1000) + " s";
})();
