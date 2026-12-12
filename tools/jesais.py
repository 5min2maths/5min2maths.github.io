#!/usr/bin/env python3
"""« Je sais… » des 16 classes (09.12, agent /app) : génère src/jesais.js depuis les maquettes validées par l'enseignant.

Source (hors dépôt, relue à chaque lancement : les maquettes s'affinent) :
  ~/Projets/5min2maths-presentation/controle/je_sais_09-12/_outils/spec_*.py
  format : C = [(chapitre, [(texte, "codes", ['classe']), …], [extra]), …] ; codes = codes officiels du référentiel de la
  classe, « @notion » = notion de l'app (au-delà du programme), « @? » = rien dans l'app (« bientôt »), 'classe' = « en classe ».
  Un chapitre dont le titre commence par « Révision » = lignes des années précédentes (section à part, hors décompte).
État de chaque ligne (même règle que je_sais_gen.py) : formes = somme des formes des codes (suivi/volumes.json) et des
notions @ (notion_formes.json, toutes classes : une notion d'une autre classe est rattachée à sa classe d'origine) ;
0 forme → « c » (en classe) si la ligne est marquée 'classe', sinon « b » (bientôt) ; sinon « » (questions).
Sortie : src/jesais.js, un morceau « // @paquet » par classe (CLASSES ci-dessous).
Usage : python3 tools/jesais.py [--verif]   (--verif : n'écrit rien, dit si src/jesais.js est à jour)
"""
import hashlib, json, os, re, runpy, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPECS = Path(os.environ.get("JESAIS_SPECS", Path.home() / "Projets/5min2maths-presentation/controle/je_sais_09-12/_outils"))
VOL = Path(os.environ.get("JESAIS_VOL", Path.home() / "Projets/5min2maths/suivi/volumes.json"))  # 09.12 : JESAIS_VOL = mesure d'un worktree (tools/volumes.py)
REFS = "".join((ROOT / "src" / f).read_text() for f in ("ref_co.js", "ref_matu.js", "ref_mp.js", "ref_fr.js"))
# clé de l'app (jsKey, src/app.js) ← fichier de maquette ; paquet de publication
CLASSES = [("9", "spec_9.py", "9s"), ("10", "spec_10.py", "10s"), ("11", "spec_11.py", "11o"),
           ("1C", "spec_1c.py", "12o"), ("2C", "spec_2c.py", "13o"), ("3C1", "spec_3c_ma1.py", "14o"), ("3C2", "spec_3c_ma2.py", "14o"),
           ("4C1", "spec_4c_ma1.py", "15o"), ("4C2", "spec_4c_ma2.py", "15o"), ("MP1", "spec_mp1.py", "mp"),
           ("FR6", "spec_fr6.py", "fr6"), ("FR7", "spec_fr5.py", "fr5"), ("FR8", "spec_fr4.py", "fr4"), ("FR9", "spec_fr3.py", "fr3"),
           ("FR10", "spec_fr2nde.py", "fr10"), ("FR11", "spec_fr1.py", "fr11"), ("FR12", "spec_frtle.py", "fr12")]
# paquets (build.py) : un par classe quand il existe (9s = 9e seule, 11o = 11e seule, 12o…15o = 1re…4e Collège seulement, fr6…fr12 =
# la classe française, fr5 aussi chargé en 4e–3e…) : le poids « tous chapitres vus » de chaque classe ne prend que SA maquette
# (09.12 : en un seul paquet par système, +9 Ko gzip en 1re–4e Collège et MP, au-delà des plafonds de tests/poids.html).


def build():
    sys.path.insert(0, str(SPECS))
    vol = json.load(open(VOL))[-1]
    NFall = json.load(open(SPECS / "notion_formes.json"))
    out, stats, neufs = {}, [], []
    for key, fn, pk in CLASSES:
        S = runpy.run_path(str(SPECS / fn))
        cl = S.get("VOL", S["CLASSE"])
        K = {k["code"]: k["formes"] for k in [c for c in vol["classes"] if c["classe"] == cl][0]["comps"]}
        NF = {}
        for k in [cl] + [k for k in NFall if k != cl]:  # notion d'une autre classe : rattachée à sa classe d'origine
            for i, l, f in NFall[k]:
                NF.setdefault(i, f)
        chs, ids, n = [], set(), dict(q=0, b=0, c=0, rev=0)
        for ch, lines, *extra in S["C"]:
            rev = 1 if ch.startswith("Révision") else 0
            L = []
            for t in lines:
                txt, raw = t[0], t[1].split()
                # « CODE* » (09.12) : partie d'une compétence officielle déjà citée ailleurs (même code sur plusieurs lignes) ;
                # « @notion* » : au programme officiel mais absent du référentiel extrait. Étoile retirée ; jamais « au-delà ».
                cs = [c.rstrip("*") for c in raw]
                plus = all(c[0] == "@" and not c.endswith("*") for c in raw) and any(c not in ("@?", "@?*") for c in raw)
                f = 0
                for c in cs:
                    if c == "@?": continue
                    if c[0] == "@":
                        assert c[1:] in NF, (fn, ch, txt, c)
                        f += NF[c[1:]]
                    elif c in K:
                        f += K[c]
                    else:  # code officiel plus récent que la mesure du suivi (ex. 13 items France du 09.12) : il doit être dans
                        # le référentiel de l'app ; formes inconnues → « questions », l'app le passe en « bientôt » s'il n'en a pas
                        assert re.search(r'\["' + re.escape(c) + '"', REFS), (fn, ch, txt, c)
                        f += 1; neufs.append(c)
                st = ("c" if len(t) > 2 else "b") if f == 0 else ""
                h = hashlib.sha1((key + "|" + txt).encode()).hexdigest()[:5]
                while h in ids: h = hashlib.sha1(h.encode()).hexdigest()[:5]
                ids.add(h)
                L.append([h, txt, " ".join(cs), st] + ([1] if plus else []))
                FORMES.setdefault(key, []).append([ch, txt, f, st, rev, 1 if plus else 0])  # 10.12 : tableau de bord du must (tools/must.py)
                if rev: n["rev"] += 1
                else: n[st or "q"] += 1
            chs.append([ch, L, rev] if rev else [ch, L])
        out[key] = (pk, chs)
        stats.append(f"{key:5} {S['CLASSE']:28} questions {n['q']:3}  bientôt {n['b']:2}  en classe {n['c']:2}  révision {n['rev']:2}")
    if neufs: stats.append("codes absents du suivi (formes non mesurées) : " + " ".join(neufs))
    return out, stats


def render(out):
    head = ("/* « Je sais… » des classes (09.12, décision de l'enseignant : chapitres → « Je sais… » → questions).\n"
            "   FICHIER GÉNÉRÉ par tools/jesais.py depuis les maquettes validées (hors dépôt) : ne pas modifier à la main.\n"
            "   JESAIS[clé] = [[chapitre, [[id, texte (après « Je sais »), codes, état], …], 1 si révision], …] ;\n"
            "   codes : officiels du référentiel de la classe, « @notion » = notion de l'app, « @? » = rien dans l'app ;\n"
            "   état : « » questions, « b » bientôt (aucune question), « c » en classe ; 5e champ 1 = au-delà du programme (seulement des « @notion »). Lu par jsKey / jsSpec (src/app.js). */\n"
            "globalThis.JESAIS = globalThis.JESAIS || {};\n")
    parts, cur = [head], ""
    for key, (pk, chs) in out.items():
        if pk != cur:
            parts.append(f"// @paquet {pk} (« Je sais… », tools/jesais.py)\n"); cur = pk
        parts.append(f"JESAIS[{json.dumps(key)}] = " + json.dumps(chs, ensure_ascii=False, separators=(",", ":")) + ";\n")
    parts.append("// @paquet -\n")
    return "".join(parts)


FORMES = {}


if __name__ == "__main__":
    out, stats = build()
    (ROOT / "suivi").mkdir(exist_ok=True); (ROOT / "suivi" / "jesais_formes.json").write_text(json.dumps(FORMES, ensure_ascii=False), encoding="utf-8")
    txt = render(out)
    dst = ROOT / "src" / "jesais.js"
    if "--verif" in sys.argv:
        ok = dst.exists() and dst.read_text() == txt
        print("src/jesais.js à jour" if ok else "src/jesais.js PÉRIMÉ : relancer tools/jesais.py"); sys.exit(0 if ok else 1)
    dst.write_text(txt)
    print("\n".join(stats)); print(f"src/jesais.js : {len(txt.encode()) // 1024} Ko")
