#!/usr/bin/env python3
"""Référence de la non-régression suisse (07.12 nuit, /entretien ; page tests/suisse.html, dans la suite).

Usage : python3 tools/suisse_ref.py          → régénère tests/suisse_ref.js (S = 6, celui de la suite) et affiche les notions changées
        python3 tools/suisse_ref.py --voir   → affiche seulement les différences avec la référence actuelle (rien n'est écrit)
        python3 tools/suisse_ref.py --gel-ok "raison" → après le 11.01.2027 (codes figés, MUST 20), seul moyen de régénérer

À lancer SEULEMENT pour un changement suisse voulu (agent /contenu sur une classe suisse), dans le même commit que ce changement.
Un agent qui travaille sur la France ne régénère jamais la référence : tests/suisse.html doit rester vert tel quel.
"""
import json, re, subprocess, sys, tempfile, html, os, fcntl
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "tests" / "suisse_ref.js"
LOCK = "/tmp/5m2m_tests_v2.lock"


def mesure():
    with open(LOCK, "w") as lk:
        if not os.environ.get("M2M_VERROU_TENU"):
            fcntl.flock(lk, fcntl.LOCK_EX)
        r = subprocess.run(["timeout", "-k", "5", "400", "nice", "chromium", "--headless", "--disable-gpu", "--no-sandbox",
                            "--virtual-time-budget=120000", "--dump-dom", "file://%s/tests/suisse.html#maj" % ROOT], capture_output=True, text=True)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    t = html.unescape(m.group(1)) if m else ""
    try:
        return json.loads(t)
    except Exception:
        sys.exit("ÉCHEC mesure : " + (t[:300] or "page sans résultat"))


def main():
    o = mesure()
    old = None
    if REF.exists():
        # 08.12 (/entretien) : la référence est un objet JS à clés non citées (s, n, tot, per) : json.loads échouait toujours et
        # « --voir » n'affichait rien. On relit les lignes « "profil|notion": empreinte » du bloc per.
        per = dict((k, int(v)) for k, v in re.findall(r'^\s*("[^"\n]+"):\s*(-?\d+),?\s*$', REF.read_text(), re.M))
        old = {"per": {json.loads(k): v for k, v in per.items()}} if per else None
        if old is None:
            print("référence illisible : %s" % REF.relative_to(ROOT))
    if old:
        ks = sorted(set(old["per"]) | set(o["per"]))
        d = [k for k in ks if old["per"].get(k) != o["per"].get(k)]
        print("%d notions-profils changées sur %d%s" % (len(d), len(ks), (" : " + ", ".join(d[:60])) if d else ""))
    if "--voir" in sys.argv:
        return
    # MUST 20 (enseignant, 11.12) : codes de question FIGÉS dès l'ouverture du 11.01.2027. Un code « notion-niveau-graine » est
    # gardé dans le carnet « À polir » et les liens #q- ; changer le tirage d'un code (forme déplacée de niveau, énoncé réécrit)
    # change la question que l'élève retrouve. Après le 11.01 : régénération refusée sans --gel-ok "raison" (journal tools/codes_gel.log),
    # à réserver aux corrections (corrigé faux, énoncé absurde) ; un enrichissement ajoute des formes sans déplacer les anciennes.
    import datetime
    if old and d and datetime.date.today() >= datetime.date(2027, 1, 11):
        if "--gel-ok" not in sys.argv or sys.argv.index("--gel-ok") + 1 >= len(sys.argv):
            raise SystemExit("CODES FIGÉS depuis le 11.01.2027 : %d notions-profils changeraient de tirage. Correction voulue ? "
                             "python3 tools/suisse_ref.py --gel-ok \"raison\"" % len(d))
        with open(ROOT / "tools" / "codes_gel.log", "a", encoding="utf-8") as f:
            f.write("%s | %s | %s\n" % (datetime.date.today(), sys.argv[sys.argv.index("--gel-ok") + 1], ", ".join(d)))
    lignes = ",\n".join("  %s: %d" % (json.dumps(k), v) for k, v in sorted(o["per"].items()))
    REF.write_text("/* Référence de tests/suisse.html (non-régression suisse ; régénérée par python3 tools/suisse_ref.py, changement suisse VOULU\n"
                   "   seulement). Une ligne par profil et notion : empreinte des tirages (énoncé, corrigé, contexte, parties, réponse, pièges,\n"
                   "   indices), niveaux 1–4, graines 1..s. */\nwindow.SUISSE_REF = { s: %d, n: %d, tot: %s, per: {\n%s\n} };\n"
                   % (o["s"], o["n"], json.dumps(o["tot"]), lignes))
    print("écrit %s (%d tirages)" % (REF.relative_to(ROOT), o["n"]))


if __name__ == "__main__":
    main()
