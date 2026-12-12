#!/usr/bin/env python3
"""Volumes de questions par classe (07.12, demande de l'enseignant : « en volumes de questions on en est où, par classe aussi »).

Pour chaque classe (Suisse et France) : notions au catalogue, notions de l'année, FORMES sur les niveaux 1 à 3 des notions
de l'année (contextes distincts sur 30 tirages par niveau : borne basse) et niveaux à moins de 3 formes ; plus les totaux
(notions, maths curieuses, histoires). Historique daté dans suivi/volumes.json (une mesure par jour, la dernière remplace
celle du même jour) ; onglet « Volumes » de suivi/Suivi_5min2maths.xlsx (tools/suivi.py).
Usage : tools/volumes.py          → mesure (Chromium sans interface, quelques minutes), écrit suivi/volumes.json
        tools/volumes.py --relire → affiche la dernière mesure sans mesurer
"""
import datetime, html, json, re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "suivi" / "volumes.json"
PAGE = ROOT / "tests" / "_volumes.html"  # page générée, hors suite (préfixe _)
CLASSES = [
    ("9e", {"system": "CH", "grade": 9, "track": "CO"}), ("10e", {"system": "CH", "grade": 10, "track": "CO"}),
    ("11e", {"system": "CH", "grade": 11, "track": "CO"}), ("1re Collège", {"system": "CH", "grade": 12, "track": "college"}),
    ("2e Collège", {"system": "CH", "grade": 13, "track": "college"}), ("3e Collège MA1", {"system": "CH", "grade": 14, "track": "college"}),
    ("4e Collège MA1", {"system": "CH", "grade": 15, "track": "college"}), ("3e Collège MA2", {"system": "CH", "grade": 14, "track": "college", "niv": "R"}),
    ("4e Collège MA2", {"system": "CH", "grade": 15, "track": "college", "niv": "R"}), ("MP1", {"system": "CH", "grade": 12, "track": "mp"}),
    ("FR 6e", {"system": "FR", "grade": 6}), ("FR 5e", {"system": "FR", "grade": 7}), ("FR 4e", {"system": "FR", "grade": 8}),
    ("FR 3e", {"system": "FR", "grade": 9}), ("FR 2nde", {"system": "FR", "grade": 10}), ("FR 1re", {"system": "FR", "grade": 11}),
    ("FR Tle", {"system": "FR", "grade": 12}),
]


def page():
    b = (ROOT / "build.py").read_text()
    js = eval(re.search(r"JS = (\[.*?\])", b, re.S).group(1))
    head = ('<!doctype html><meta charset="utf-8"><main id="app" style="display:none"></main><pre id="out">en cours</pre><script>'
            'window.MathJax={typesetPromise:()=>Promise.resolve()};window.fetch=()=>Promise.resolve(new Response("{}"));'
            'window.ensurePacks=()=>Promise.resolve();</script>' + "".join('<script src="../src/%s"></script>' % f for f in js))
    probe = """<script>
(function () { const res = { classes: [] };
  try {
    res.notions = NOTIONS.length;
    res.curieux = typeof CURIEUX !== "undefined" ? CURIEUX.length : null;
    for (const [nm, p] of %s) {
      const cat = Engine.catalog(p), yr = cat.filter((n) => n.current); let f = 0, lv = 0, few = 0;
      for (const n of yr) for (let d = 1; d <= 3; d++) { const s = new Set();
        for (let i = 0; i < 30; i++) { try { const q = Engine.build(n.id, d, 500 + i * 7, p); if (q) s.add(q.ctx || "?"); } catch (e) {} }
        f += s.size; lv++; if (s.size < 3) few++; }
      /* 07.12 (enseignant : « on pourrait pas travailler par compétences ? ») : formes par compétence du référentiel de l'année
         (Referentiel.list / plan, formes filtrées par r.forms comme « Me tester ») ; lien « à préciser » quand la compétence
         partage une notion avec une autre compétence de l'année sans liste de formes (elle hérite alors de toutes ses formes). */
      const comps = [];
      if (typeof Referentiel !== "undefined" && Referentiel.of(p)) {
        const rows = Referentiel.list(p), use = {}, cache = {};
        rows.forEach((r) => new Set(r.links.map((x) => x.split("@")[0])).forEach((id) => (use[id] = (use[id] || 0) + 1)));
        const fa = (id, d) => { const k = id + "|" + d; if (!cache[k]) { const cs = new Set(); for (let sd = 1; sd <= 30; sd++) { try { const q = Engine.make({ profile: p }, id, d, sd); if (q && q.ctx) cs.add(q.ctx); } catch (e) { break; } } cache[k] = [...cs]; } return cache[k]; };
        for (const r of rows) {
          const ps = Referentiel.plan(p, r), F = new Set(), ids = new Set(ps.map(([id]) => id));
          for (const [id, d] of ps) for (const c of fa(id, d)) if (!r.forms || !r.forms[id] || r.forms[id].includes(c)) F.add(id + "|" + c);
          const flou = !r.forms && [...ids].some((id) => use[id] > 1);
          comps.push({ code: r.code, niv: r.niv || "", theme: r.theme || "", label: r.label, notions: [...ids].join(", "), formes: F.size,
            lien: !ps.length ? "sans question" : flou ? "à préciser" : "précis" });
        }
      }
      res.classes.push({ classe: nm, catalogue: cat.length, annee: yr.length, formes: f, niveaux: lv, peu: few, ids: yr.map((n) => n.id), comps });
    }
  } catch (e) { res.err = String(e && e.message); }
  document.getElementById("out").textContent = JSON.stringify(res);
})();
</script>""" % json.dumps([[n, p] for n, p in CLASSES])
    PAGE.write_text(head + probe)


def mesure():
    page()
    chrome = shutil.which("chromium") or shutil.which("chromium-browser") or shutil.which("google-chrome")
    r = subprocess.run(["nice", chrome, "--headless", "--no-sandbox", "--disable-gpu", "--allow-file-access-from-files",
                        "--virtual-time-budget=800000", "--dump-dom", PAGE.as_uri()], capture_output=True, text=True, timeout=1200)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    t = html.unescape(m.group(1)) if m else ""
    if not t.startswith("{"):
        sys.exit("Mesure impossible : " + t[:300])
    d = json.loads(t)
    if d.get("err"):
        sys.exit("Erreur dans la page : " + d["err"])
    d["histoires"] = len(re.findall(r"\btitre: ", (ROOT / "src" / "histoire.js").read_text()))  # HISTOIRE est privé au module
    d["date"] = datetime.date.today().isoformat()
    d["commit"] = subprocess.run(["git", "-C", str(ROOT), "rev-parse", "--short", "HEAD"], capture_output=True, text=True).stdout.strip()
    hist = json.loads(OUT.read_text()) if OUT.exists() else []
    hist = [h for h in hist if h.get("date") != d["date"]] + [d]
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(hist, ensure_ascii=False, indent=1))
    return hist


def affiche(hist):
    d = hist[-1]
    print("Mesure du %s (%s) : %s notions, %s maths curieuses, %s histoires" % (d["date"], d.get("commit", "?"), d["notions"], d["curieux"], d["histoires"]))
    for c in d["classes"]:
        k = c.get("comps") or []
        print("  %-15s catalogue %4d | de l'année %3d | formes %5d | niveaux < 3 formes %d/%d | compétences %d, < 3 formes %d, à préciser %d, sans question %d" % (
            c["classe"], c["catalogue"], c["annee"], c["formes"], c["peu"], c["niveaux"], len(k), sum(1 for x in k if x["lien"] != "sans question" and x["formes"] < 3),
            sum(1 for x in k if x["lien"] == "à préciser"), sum(1 for x in k if x["lien"] == "sans question")))


if __name__ == "__main__":
    if "--relire" in sys.argv:
        affiche(json.loads(OUT.read_text()))
    else:
        affiche(mesure())
