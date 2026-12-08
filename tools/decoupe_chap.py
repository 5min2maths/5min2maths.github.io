#!/usr/bin/env python3
"""Découpe une IIFE « prête pour le test » en chapitres chargés à la demande (08.12, /entretien ; tools/poids.md
§ « Chapitres à la demande »).

Une IIFE de la forme
    (function () {
      <garde et outils communs>
      /* ===== Chapitre 1 … */   <code du chapitre 1>
      /* ===== Chapitre 2 … */   <code du chapitre 2>
      …
      <registres : boucle qui pose VARX / TECH / COMPS pour toutes les notions de L>
    })();
devient des IIFE successives : outils (au socle, exportés dans un objet global), un chapitre par IIFE (marque
« // @chapitre ids », outils repris par déstructuration, ses propres déclarations exportées pour les chapitres suivants,
registres posés à la fin du chapitre pour ses notions seulement), et rien après. Les noms de premier niveau sont relevés
par un petit analyseur (chaînes, gabarits, commentaires, expressions régulières, parenthèses). Contrôle : tools/poids.py
ordre (empreinte des sources et de la version publiée, chapitres chargés un à un).

Usage : python3 tools/decoupe_chap.py FICHIER DEBUT FIN REGISTRES NOM_GLOBAL XX
  DEBUT / FIN : lignes de « (function () { » et « })(); » ; REGISTRES : 1re ligne du bloc des registres (fin des chapitres) ;
  XX : numéro des registres (L13, T13, C13L…) ; chapitres = lignes « /* ===… Chapitre » entre DEBUT et REGISTRES, ids relevés
  dans les add("…"). Utilisé le 08.12 pour riche_2c.js (13), riche_col34.js (14, 15) ; riche_1c.js et riche_11c.js à la main
  (marques seules). Retoucher ensuite les marques (chapitres fusionnés, MA2) à la main.
"""
import re, sys
from pathlib import Path

KW_REGEX_AVANT = set("( , = : [ ! & | ? { } ; + - * % < > ~ ^".split()) | {"return", "typeof", "case", "do", "else", "in", "of", "new", "void", "delete", "throw", ""}


def tokens(s):
    """(type, texte, profondeur au début) ; types : id, punct, str, com, re, ws."""
    i, n, out, depth, last = 0, len(s), [], 0, ""
    tpl = []  # pile des profondeurs où une substitution ${ de gabarit a été ouverte
    while i < n:
        c = s[i]
        if c in " \t\r\n":
            j = i
            while j < n and s[j] in " \t\r\n": j += 1
            out.append(("ws", s[i:j], depth)); i = j; continue
        if s.startswith("//", i):
            j = s.find("\n", i); j = n if j < 0 else j
            out.append(("com", s[i:j], depth)); i = j; continue
        if s.startswith("/*", i):
            j = s.find("*/", i + 2) + 2
            out.append(("com", s[i:j], depth)); i = j; continue
        if c in "'\"":
            j = i + 1
            while s[j] != c:
                j += 2 if s[j] == "\\" else 1
            out.append(("str", s[i:j + 1], depth)); last = "str"; i = j + 1; continue
        if c == "`" or (c == "}" and tpl and tpl[-1] == depth - 1):
            if c == "}": tpl.pop(); depth -= 1
            j = i + 1
            while True:
                if s[j] == "\\": j += 2; continue
                if s[j] == "`": j += 1; break
                if s.startswith("${", j): tpl.append(depth); depth += 1; j += 2; break
                j += 1
            out.append(("str", s[i:j], depth)); last = "str"; i = j; continue
        if c == "/" and (last in KW_REGEX_AVANT):
            j, cl = i + 1, False
            while True:
                if s[j] == "\\": j += 2; continue
                if s[j] == "[": cl = True
                elif s[j] == "]": cl = False
                elif s[j] == "/" and not cl: break
                j += 1
            j += 1
            while j < n and s[j].isalpha(): j += 1
            out.append(("re", s[i:j], depth)); last = "re"; i = j; continue
        m = re.match(r"[A-Za-z_$][\w$]*", s[i:])
        if m:
            w = m.group(0); out.append(("id", w, depth)); last = w if w in KW_REGEX_AVANT else "id"; i += len(w); continue
        m = re.match(r"\d[\w.]*", s[i:])
        if m:
            out.append(("num", m.group(0), depth)); last = "num"; i += len(m.group(0)); continue
        if c in "([{": out.append(("punct", c, depth)); depth += 1; last = c; i += 1; continue
        if c in ")]}": depth -= 1; out.append(("punct", c, depth)); last = ")" if c != "}" else "}"; i += 1; continue
        m = re.match(r"=>|===|!==|==|!=|<=|>=|&&|\|\||\?\?|\.\.\.|[-+*%<>=!&|^~?:;,.]", s[i:])
        w = m.group(0) if m else c
        out.append(("punct", w, depth)); last = w if w != "." else "."; i += len(w)
    assert depth == 0, "profondeur finale %d" % depth
    return out


def noms_premier_niveau(s):
    """Noms déclarés au niveau 0 du texte s (corps d'IIFE sans accolades) : const/let/var (déclarateurs, motifs { } et [ ]),
    function."""
    T = [t for t in tokens(s) if t[0] not in ("ws", "com")]
    noms, k = [], 0
    while k < len(T):
        ty, w, d = T[k]
        if d == 0 and ty == "id" and w == "function" and k + 1 < len(T) and T[k + 1][0] == "id" and (k == 0 or T[k - 1][1] in (";", "}", ")")):
            noms.append(T[k + 1][1]); k += 2; continue
        if d == 0 and ty == "id" and w in ("const", "let", "var"):
            k += 1
            while True:  # déclarateurs
                if T[k][1] in ("{", "["):  # motif
                    d0 = T[k][2]; k += 1
                    while not (T[k][2] == d0 and T[k][1] in ("}", "]")):
                        if T[k][0] == "id" and T[k][2] == d0 + 1 and T[k + 1][1] in (",", "}", "]", "=") and T[k - 1][1] != ":": noms.append(T[k][1])
                        if T[k][0] == "id" and T[k][2] == d0 + 1 and T[k - 1][1] == ":" : noms.append(T[k][1])
                        k += 1
                    k += 1
                else:
                    noms.append(T[k][1]); k += 1
                # jusqu'à « , » ou fin de déclaration au niveau 0
                while k < len(T) and not (T[k][2] == 0 and T[k][1] in (",", ";")):
                    # fin d'instruction sans « ; » : nouvelle ligne suivie d'un mot-clé de déclaration (ASI) — non géré : on exige « ; »
                    k += 1
                if k >= len(T) or T[k][1] == ";": break
                k += 1
            continue
        k += 1
    return list(dict.fromkeys(noms))


def main():
    f, a, b, reg, G, XX = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5], sys.argv[6]
    L = open(f).read().split("\n")
    assert L[a - 1].startswith("(function () {") and L[b - 1].startswith("})();")
    chap = [i for i in range(a, reg) if re.match(r"^  /\* =+ Chapitre", L[i - 1])]
    tete = L[a:chap[0] - 1]; regs = L[reg - 1:b - 1]
    parts = [L[c - 1:(chap[j + 1] if j + 1 < len(chap) else reg) - 1] for j, c in enumerate(chap)]
    garde = [l for l in tete if re.match(r"^  if \(typeof .*\) return;\s*$", l)]
    nt = noms_premier_niveau("\n".join(tete))
    LL, TT, CL = "L" + XX, "T" + XX, "C" + XX + "L"
    assert LL in nt and TT in nt and CL in nt
    R = "\n".join(regs)
    # registre : on garde le texte d'origine, mais pour une liste de notions (ks : nouvelles notions de L, ts : de T)
    R2 = R.replace("Object.keys(%s)" % LL, "__ks").replace("Object.keys(%s)" % TT, "__ts")
    assert R2.count("__ks") >= 2 and R2.count("__ts") == 1, R2
    out = L[:a - 1] + ["(function () {"] + tete + [
        "  /* 08.12 (/entretien, chapitres à la demande ; tools/decoupe_chap.py, tools/poids.md) : outils communs aux chapitres ci-dessous,",
        "     chacun dans sa propre IIFE (marque « // @chapitre », build.py : chargé à la demande) ; registres posés à la fin de",
        "     chaque chapitre, pour ses notions (même texte qu'avant, sur la liste des notions du chapitre). */",
        "  const __reg = (__ks, __ts) => {"] + ["  " + l for l in R2.split("\n")] + ["  };",
        "  globalThis.%s = { %s, __reg };" % (G, ", ".join(nt)), "})();"]
    connus = list(nt)
    for j, c in enumerate(chap):
        txt = "\n".join(parts[j]); nn = [x for x in noms_premier_niveau(txt) if x not in connus]
        ids = sorted(set(re.findall(r'\badd\("([a-z0-9_]+)"', txt)))
        titre = re.sub(r"^\s*/\* =+ | =+ \*/\s*$", "", L[c - 1]).strip()
        out += ["// @chapitre %s — %s" % (" ".join(ids), titre[:60]), "(function () {", "  if (typeof %s === \"undefined\") return;" % G,
                "  const { %s, __reg } = %s;" % (", ".join(connus), G),
                "  const __L0 = new Set(Object.keys(%s)), __T0 = new Set(Object.keys(%s));" % (LL, TT)] + parts[j] + (
                ["  Object.assign(%s, { %s });" % (G, ", ".join(nn))] if nn else []) + [
                "  __reg(Object.keys(%s).filter((k) => !__L0.has(k)), Object.keys(%s).filter((k) => !__T0.has(k)));" % (LL, TT), "})();"]
        connus += nn
        print(c, ids, file=sys.stderr)
    out += L[b:]
    open(f, "w").write("\n".join(out))


if __name__ == "__main__":
    main()
