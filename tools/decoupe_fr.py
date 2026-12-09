#!/usr/bin/env python3
"""Découpe une IIFE de classe FRANÇAISE de src/fr_act.js (morceaux « fr3 », « fr10 », « fr11 », « fr12 ») en chapitres chargés à
la demande (09.12, /entretien ; même principe que tools/decoupe_chap.py, tools/poids.md § « Chapitres à la demande France »).

L'IIFE
    (function () {
      <garde, outils communs, L, T, C de la classe>          ← tête (DEBUT+1 .. 1re coupe − 1)
      <chapitre 1> … <chapitre k>                             ← coupes données en lignes
      <liens compétence → formes (REF_FR)>                    ← QUEUE .. ligne « registres » − 1
      <registres : FR_HIDE…, NOFR, PRETFR, UPFR, VARX, TECH/COMPS> ← jusqu'à « })(); »
    })();
devient :
  1. la tête (au socle), qui exporte ses noms dans un objet global (accesseurs pour les « let », que la tête modifie) et une
     fonction __reg(ks, ts) = les lignes des registres qui portent sur des notions (Object.keys(L…) / Object.keys(T…), getter) ;
  2. un chapitre par IIFE, marque « // @chapitre ids » (ids relevés dans les appels add / own / plus… de premier niveau), registres
     posés à la fin du chapitre pour SES notions (nouvelles clés de L et de T) ;
  3. « // @chapitre - » puis la queue (au socle) : liens REF_FR et registres globaux (FR_HIDE, FR_SHOW, NOFR…, TECH…), dans
     l'ordre d'origine.
Contrôle : tools/poids.py ordre (empreinte des sources et de la version publiée, chapitres chargés un à un).

Usage : python3 tools/decoupe_fr.py FICHIER DEBUT FIN NOM_GLOBAL XX QUEUE COUPE1 [COUPE2 …]
  XX : suffixe de L/T/C (3, 10, 11, 12) ; QUEUE : 1re ligne des liens (fin du dernier chapitre) ; COUPEi : 1re ligne du chapitre i.
"""
import re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from decoupe_chap import noms_premier_niveau

REG_IDS = re.compile(r'(?<![\w$.])(?:add|own|plus\d*|reprise|PX)\("([a-z0-9_]+)"')
BOUCLE = re.compile(r'for \(const \w+ of \[([^\]]*)\]\)([^\n]*)')  # for (const id of ["a", "b"]) reprise(id…) / add(id…)


def ids_de(txt):
    ids = REG_IDS.findall(txt)
    for liste, suite in BOUCLE.findall(txt):
        if re.search(r"(?<![\w$.])(?:add|own|plus\d*|reprise|PX)\(", suite): ids += re.findall(r'"([a-z0-9_]+)"', liste)
    return list(dict.fromkeys(ids))


def main():
    f, a, b, G, XX, q = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5], int(sys.argv[6])
    socle = {int(x[1:]) for x in sys.argv[7:] if x.startswith("s")}  # « s<ligne> » : morceau d'outils au socle (définitions seules)
    coupes = [int(x.lstrip("s")) for x in sys.argv[7:]]
    L = open(f).read().split("\n")
    assert L[a - 1].startswith("(function () {") and L[b - 1].startswith("})();"), (L[a - 1], L[b - 1])
    assert a < coupes[0] and all(x < y for x, y in zip(coupes, coupes[1:])) and coupes[-1] < q < b
    reg = next(i for i in range(q, b) if "---------- registres" in L[i - 1])
    tete = L[a:coupes[0] - 1]
    parts = [L[c - 1:(coupes[j + 1] if j + 1 < len(coupes) else q) - 1] for j, c in enumerate(coupes)]
    queue = L[q - 1:reg - 1]
    regs = L[reg - 1:b - 1]
    LL, TT = "L" + XX, "T" + XX
    # registres : lignes par notion → __reg ; le reste (commentaires, globaux) → queue
    par_notion, globaux, k = [], [], 0
    while k < len(regs):
        l = regs[k]
        if "Object.keys(%s)" % LL in l or "Object.keys(%s)" % TT in l:
            par_notion.append(l)
        elif l.startswith("  const getter = "):
            par_notion.append(l); k += 1
            assert regs[k].startswith("    Object.defineProperty("), regs[k]
            par_notion.append(regs[k])
        else:
            globaux.append(l)
        k += 1
    R = "\n".join(par_notion)
    R2 = R.replace("Object.keys(%s)" % LL, "__ks").replace("Object.keys(%s)" % TT, "__ts")
    assert R2.count("__ts") == 1 and R2.count("__ks") >= 2 and "Object.keys(" not in R2.replace("Object.keys(%s)" % LL, ""), R2
    garde = [l for l in tete if re.match(r"^  if \(typeof .*\) return;\s*$", l)]
    assert garde, "garde de la tête introuvable"
    nt = noms_premier_niveau("\n".join(tete))
    lets = re.findall(r"^  let (\w+)", "\n".join(tete), re.M)
    assert LL in nt and TT in nt
    cst = [x for x in nt if x not in lets]
    expo = ", ".join(cst + ["get %s() { return %s; }, set %s(v) { %s = v; }" % (x, x, x, x) for x in lets])
    out = L[:a - 1] + ["(function () {"] + tete + [
        "  /* 09.12 (/entretien, chapitres à la demande France ; tools/decoupe_fr.py, tools/poids.md) : outils communs aux chapitres",
        "     ci-dessous, chacun dans sa propre IIFE (marque « // @chapitre », build.py : chargé à la demande) ; registres des notions posés",
        "     à la fin de chaque chapitre (même texte qu'avant, sur la liste des notions du chapitre) ; liens et registres globaux après. */",
        "  const __reg = (__ks, __ts) => {"] + ["  " + l for l in R2.split("\n")] + ["  };",
        "  globalThis.%s = { %s, __reg };" % (G, expo), "})();"]
    connus = list(cst)

    def corps(txt):  # « let » de la tête : lus et écrits par l'objet global (même variable)
        for x in lets:
            txt = re.sub(r"(?<![\w$.])%s(?![\w$])" % x, "%s.%s" % (G, x), txt)
        return txt
    DEPS = []
    de_chap = {}  # nom défini dans un chapitre → coupe
    for j, part in enumerate(parts):
        txt = "\n".join(part)
        nn = [x for x in noms_premier_niveau(txt) if x not in connus]
        # un chapitre ne doit utiliser aucun nom défini dans un AUTRE chapitre (il peut être chargé sans lui)
        if coupes[j] not in socle:
            for x, c in de_chap.items():
                if re.search(r"(?<![\w$.])%s(?![\w$])" % re.escape(x), re.sub(r'"(?:[^"\\\n]|\\.)*"', '""', txt)): print("DEP", "chapitre %d utilise %s (chapitre %d) : morceau d'outils au socle" % (coupes[j], x, c), file=sys.stderr); DEPS.append(x)
            for x in nn: de_chap[x] = coupes[j]
        if coupes[j] in socle:
            out += ["// @chapitre - — outils des chapitres suivants (et notions du catalogue enregistrées ici), au premier chargement", "(function () {", "  if (typeof %s === \"undefined\") return;" % G,
                    "  const { %s, __reg } = %s;" % (", ".join(connus), G), "  const __L0 = new Set(Object.keys(%s)), __T0 = new Set(Object.keys(%s));" % (LL, TT)] + corps(txt).split("\n") + (
                    ["  Object.assign(%s, { %s });" % (G, ", ".join(nn))] if nn else []) + [
                    "  __reg(Object.keys(%s).filter((k) => !__L0.has(k)), Object.keys(%s).filter((k) => !__T0.has(k)));" % (LL, TT), "})();"]
            connus += nn
            continue
        assert not re.search(r"^  let ", txt, re.M), "let de premier niveau dans un chapitre"
        ids = ids_de(txt)
        titre = re.sub(r"^\s*/\* [=-]+ | [=-]+ \*/\s*$", "", part[0]).strip() if part[0].strip().startswith("/*") else "chapitre %d" % (j + 1)
        out += ["// @chapitre %s — %s" % (" ".join(ids), titre[:70].replace("—", "-")), "(function () {", "  if (typeof %s === \"undefined\") return;" % G,
                "  const { %s, __reg } = %s;" % (", ".join(connus), G),
                "  const __L0 = new Set(Object.keys(%s)), __T0 = new Set(Object.keys(%s));" % (LL, TT)] + corps(txt).split("\n") + (
                ["  Object.assign(%s, { %s });" % (G, ", ".join(nn))] if nn else []) + [
                "  __reg(Object.keys(%s).filter((k) => !__L0.has(k)), Object.keys(%s).filter((k) => !__T0.has(k)));" % (LL, TT), "})();"]
        connus += nn
        print(coupes[j], ids, file=sys.stderr)
    out += ["// @chapitre - — liens compétence → formes et registres globaux de la classe (au premier chargement)", "(function () {",
            "  if (typeof %s === \"undefined\") return;" % G, "  const { %s } = %s;" % (", ".join(connus), G)] + corps("\n".join(queue + globaux)).split("\n") + ["})();"]
    out += L[b:]
    if DEPS: sys.exit("dépendances entre chapitres : rien d'écrit")
    open(f, "w").write("\n".join(out))


if __name__ == "__main__":
    main()
