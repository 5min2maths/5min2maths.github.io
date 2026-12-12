#!/usr/bin/env python3
"""28.11 (/app mine) : captures de « La mine » et de « Creuser encore » (tests/_probe_mine.html), 360×640 et 1440×900,
clair et sombre, dans tests/_shots/app/mine/, plus voir_mine.html qui les montre toutes.
Usage : ~/.venvs/cfpt/bin/python tests/_shots_mine.py [scénario…] ; un Chromium sans interface à la fois (nice)."""
import os, subprocess, sys
R = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(R, "_shots/app/mine"); os.makedirs(OUT, exist_ok=True)
SC = [("avant", "Mine avant le problème de la semaine"), ("apres", "Mine après : problème trouvé, « Creuser encore »"),
      ("liste", "Liste « Creuser encore » dépliée"), ("creuse", "Problème creusé, élève faible (plan + coup de pouce ouvert)"),
      ("bilan", "Bilan d'un problème creusé"), ("plafond", "Bilan, plafond du jour atteint"),
      ("semaine", "Bilan du problème de la semaine : bouton « Creuser encore »"), ("france", "Profil France (3e) : mine après")]
SIZES = [(360, 640), (1440, 900)]
def shot(a, dark, w, hgt):
    p = os.path.join(OUT, f"{a}_{w}{'_sombre' if dark else ''}.png")
    url = f"file://{R}/_probe_mine.html#a={a}&dark={dark}"
    subprocess.run(["nice", "timeout", "90", "chromium", "--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
                    f"--window-size={w},{hgt}", "--virtual-time-budget=6000", f"--screenshot={p}", url],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return os.path.basename(p)
todo = [s for s in SC if not sys.argv[1:] or s[0] in sys.argv[1:]]
for a, _ in todo:
    for dark in (0, 1):
        for w, hgt in SIZES: print(shot(a, dark, w, hgt))
rows = "".join(f"<h2>{lab}</h2><div class=r>" + "".join(f'<figure><img src="{a}_{w}{s}.png" style="width:{min(w, 360) if w == 360 else 720}px"><figcaption>{w}×{hgt}{" sombre" if s else " clair"}</figcaption></figure>' for s in ("", "_sombre") for w, hgt in SIZES) + "</div>" for a, lab in SC)
open(os.path.join(OUT, "voir_mine.html"), "w", encoding="utf-8").write(f"""<!doctype html><meta charset="utf-8"><title>La mine · Creuser encore (28.11)</title>
<style>body{{font-family:system-ui,sans-serif;margin:16px;background:#f3f4f7;color:#1d2b4f}}h1{{font-size:1.3rem}}h2{{font-size:1.05rem;margin:28px 0 8px}}.r{{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start}}figure{{margin:0}}img{{border:1px solid #ccd;border-radius:6px;display:block;height:auto}}figcaption{{font-size:.8rem;color:#556;margin-top:4px}}</style>
<h1>⛏️ La mine et « Creuser encore » : captures du 28.11 (branche agent/app3)</h1>
<p>Profil 11e (romand), sauf la dernière ligne (France, 3e). Régénérer : <code>~/.venvs/cfpt/bin/python tests/_shots_mine.py</code>.</p>{rows}""")
print("voir_mine.html")
