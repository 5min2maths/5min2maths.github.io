#!/usr/bin/env python3
"""Sonde de difficulté de nuit (12.12.2026, enseignant : « faire tourner des contrôles de toute sorte » ; ligne dans le
résumé du matin, à côté du robot). Lance tools/difficulte.py pour les classes cibles, puis écrit
suivi/difficulte/resume.txt : notions conformes à la grille N1–N3 par classe, et l'écart avec la nuit précédente.
Heuristique : un « à revoir » se confirme en lisant les exemples (le juge reste l'enseignant).
Usage : python3 tools/difficulte_nuit.py [CH11 CH12 …]   (défaut : 11e, 1re et 2e Collège, 10e, 9e ; 2e Collège ajoutée le 12.12)"""
import datetime, json, re, subprocess, sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent
D = R / "suivi" / "difficulte"
NOMS = {"CH9": "9e", "CH10": "10e", "CH11": "11e", "CH12": "1re C", "CH13": "2e C"}


def main():
    classes = sys.argv[1:] or ["CH11", "CH12", "CH13", "CH10", "CH9"]
    prev = json.loads((D / "resume.json").read_text()) if (D / "resume.json").exists() else {}
    res, parts = {}, []
    for cl in classes:
        try:
            subprocess.run([sys.executable, str(R / "tools" / "difficulte.py"), cl], cwd=R, timeout=1800, capture_output=True)
            m = re.search(r"\*\*(\d+) notions conformes sur (\d+)\*\*", (D / f"{cl}.md").read_text())
        except Exception:
            m = None
        if not m:
            parts.append(f"{NOMS.get(cl, cl)} ?")
            continue
        ok, tot = int(m[1]), int(m[2])
        res[cl] = [ok, tot]
        d = ok - prev[cl][0] if cl in prev else 0
        parts.append(f"{NOMS.get(cl, cl)} {ok}/{tot}" + (f" ({d:+d})" if d else ""))
    D.mkdir(parents=True, exist_ok=True)
    (D / "resume.json").write_text(json.dumps(res))
    j = datetime.date.today()
    txt = f"Difficulté {j:%d.%m} : notions conformes à la grille N1–N3 — " + ", ".join(parts) + " (suivi/difficulte/)"
    (D / "resume.txt").write_text(txt + "\n")
    print(txt)


if __name__ == "__main__":
    main()
