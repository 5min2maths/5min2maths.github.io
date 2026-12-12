#!/usr/bin/env python3
"""Audit « aucun contenu recopié » (MUST 23, enseignant 11.12) : repère les textes de l'app repris mot pour mot d'une source.

Les questions ont été modelées sur des sources (EVACOM, MER, évaluations de collègues, Maurizio, sites français) : on cherche
les REPRISES TEXTUELLES, pas l'inspiration. Méthode : empreintes de 8 mots consécutifs (minuscules, ponctuation retirée,
chiffres remplacés par « # » : une phrase recopiée avec d'autres nombres compte aussi).
  - Sources : ~/DATA/Enseignement/Sources (Officiel, Collegues, Libres, Web) + les dossiers de collègues listés, un par ligne,
    dans ~/.config/pepite/audit_sources.txt (fichier LOCAL : dépôt public, aucun nom d'établissement ni de classe ici).
    PDF (pdftotext), .typ, .tex, .txt, .html, .md.
    JAMAIS de données d'élèves : chemins contenant notes, copie(s), eleve(s), admin, fichier_notes exclus ; aucun tableur lu.
  - App : textes entre guillemets de src/*.js (sauf ref_*.js, referentiel.js, competences.js : textes officiels cités) (littéraux d'au moins 30 caractères, ceux d'une même ligne réunis).
  - Les empreintes présentes dans beaucoup de documents (≥ 15) sont des formules banales (« quelle est la valeur de… ») : ignorées.
Sortie : suivi/audit_copie.md — chaque ligne de l'app qui partage au moins 3 empreintes avec une même source, avec le passage.
Cache des textes extraits : ~/.cache/pepite_audit/ (hors Dropbox). Long la 1re fois (milliers de PDF) : lancer avec nice.

Usage : nice python3 tools/audit_copie.py [--max N]  (N = nombre max. de documents, pour un essai)
"""
import hashlib, json, os, re, subprocess, sys, unicodedata
from collections import defaultdict
from pathlib import Path

R = Path(__file__).resolve().parent.parent
H = Path.home()
ROOTS = [H / "DATA/Enseignement/Sources/Officiel", H / "DATA/Enseignement/Sources/Collegues", H / "DATA/Enseignement/Sources/Libres",
         H / "DATA/Enseignement/Sources/Web"]
# Dossiers de collègues hors de DATA (documents de COLLÈGUES et officiels seulement ; les documents de l'enseignant lui-même,
# écrits avec Claude en même temps que l'app, ne sont pas des sources à protéger) : fichier local, jamais dans le dépôt.
_LOC = H / ".config" / "pepite" / "audit_sources.txt"
if _LOC.exists():
    ROOTS += [Path(l.strip()).expanduser() for l in _LOC.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
EXT = {".pdf", ".typ", ".tex", ".txt", ".html", ".htm", ".md"}
EXCLU = re.compile(r"notes|copie|eleve|élève|admin|fichier_notes|correction_eleves|/inbox/|/\.|node_modules|__pycache__", re.I)
CACHE = H / ".cache" / "pepite_audit"
K, BANAL = 8, 15


def norm(t):
    t = unicodedata.normalize("NFKC", t).lower().replace("’", "'")
    t = re.sub(r"\\[a-z]+", " ", t)  # commandes LaTeX
    t = re.sub(r"\d+([.,]\d+)?", "#", t)
    t = re.sub(r"[^a-zàâäçéèêëîïôöùûüÿœ#']+", " ", t)
    return t.split()


def shingles(words):
    """Empreintes de K mots contenant au moins 6 vrais mots (≥ 3 lettres) : pas de suites de notations (« # # x # »)."""
    out = set()
    for i in range(len(words) - K + 1):
        w = words[i:i + K]
        if sum(1 for x in w if len(x) >= 3 and x != "#") >= 6:
            out.add(" ".join(w))
    return out


def texte(p):
    st = p.stat()
    key = hashlib.sha1(f"{p}|{st.st_mtime}|{st.st_size}".encode()).hexdigest()
    c = CACHE / (key + ".txt")
    if c.exists():
        return c.read_text(encoding="utf-8", errors="ignore")
    t = ""
    try:
        if p.suffix.lower() == ".pdf":
            r = subprocess.run(["timeout", "30", "pdftotext", "-q", "-l", "60", str(p), "-"], capture_output=True, text=True, errors="ignore")
            t = r.stdout
        elif st.st_size < 3_000_000:
            t = p.read_text(encoding="utf-8", errors="ignore")
            if p.suffix.lower() in (".html", ".htm"):
                t = re.sub(r"<script.*?</script>|<style.*?</style>|<[^>]+>", " ", t, flags=re.S)
    except Exception:
        t = ""
    c.write_text(t, encoding="utf-8")
    return t


def app_lignes():
    out = []
    lit = re.compile(r'"((?:[^"\\\n]|\\.){30,})"')
    for f in sorted((R / "src").glob("*.js")):
        if re.match(r"ref_|referentiel|competences", f.name):  # référentiels : textes officiels cités (données, pas des énoncés)
            continue
        for i, l in enumerate(f.read_text(encoding="utf-8").split("\n"), 1):
            parts = lit.findall(l)
            if parts:
                txt = " ".join(parts)
                if len(norm(txt)) >= K:
                    out.append((f"{f.name}:{i}", txt))
    return out


def main():
    mx = int(sys.argv[sys.argv.index("--max") + 1]) if "--max" in sys.argv else None
    CACHE.mkdir(parents=True, exist_ok=True)
    docs = []
    for root in ROOTS:
        for dp, dn, fn in os.walk(root):
            if EXCLU.search(dp + "/"):
                dn[:] = []
                continue
            for n in fn:
                p = Path(dp) / n
                if p.suffix.lower() in EXT and not EXCLU.search(n):
                    docs.append(p)
    docs = docs[:mx] if mx else docs
    print(f"{len(docs)} documents sources", flush=True)
    A = app_lignes()
    appsh = defaultdict(set)  # empreinte de l'app → lignes (index inversé côté app : mémoire bornée même avec 20 000 documents)
    for i, (ref, txt) in enumerate(A):
        for s in shingles(norm(txt)):
            appsh[s].add(i)
    vus = defaultdict(set)  # empreinte de l'app → documents qui la contiennent
    for j, p in enumerate(docs):
        for s in shingles(norm(texte(p))):
            if s in appsh:
                vus[s].add(j)
        if j % 1000 == 999:
            print(f"  {j + 1} documents lus", flush=True)
    res = []
    for i, (ref, txt) in enumerate(A):
        par = defaultdict(list)
        for s in shingles(norm(txt)):
            d = vus.get(s)
            if d and len(d) < BANAL:
                for j in d:
                    par[j].append(s)
        best = max(par.items(), key=lambda kv: len(kv[1]), default=None)
        if best and len(best[1]) >= 3:
            res.append((len(best[1]), ref, txt, docs[best[0]], best[1]))
    res.sort(key=lambda x: -x[0])
    md = ["# Audit « aucun contenu recopié » (MUST 23) — tools/audit_copie.py", "",
          f"{len(docs)} documents sources, {len(A)} lignes de l'app ; empreintes de {K} mots (chiffres = #), banales (≥ {BANAL} documents) ignorées.",
          f"**{len(res)} lignes de l'app partagent au moins 3 empreintes avec une même source** (à relire : reprise textuelle ou formule courante ?).", ""]
    for n, ref, txt, doc, sh in res:
        md += [f"## {ref} — {n} empreintes communes", f"- source : `{str(doc).replace(str(H), '~')}`", f"- app : {txt[:400]}",
               f"- passage commun : « {sorted(sh)[0]} … »", ""]
    (R / "suivi" / "audit_copie.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    print(f"{len(res)} lignes suspectes → suivi/audit_copie.md")


if __name__ == "__main__":
    main()
