#!/usr/bin/env python3
"""Minification simple et sûre du JavaScript publié (27.11, agent poids ; tools/poids.md).

Retire les commentaires (// et /* */) et l'indentation / les espaces de fin de ligne, SANS toucher aux chaînes, aux
gabarits `…${…}…` ni aux expressions régulières littérales. Les sauts de ligne sont TOUS gardés (une ligne vide reste
une ligne vide) : les numéros de ligne des erreurs JavaScript (« app.js:1234 », tools/erreurs.py) restent ceux de la
version non minifiée, et l'insertion automatique des points-virgules ne change pas. Rien n'est renommé.
10.12 (/entretien, allègement ; tools/poids.md) : espaces SERRÉS (serre=True) : entre deux éléments, l'espace n'est gardé que
si les coller changerait le code (_colle : deux mots, + +, - -, / / …) ; ailleurs (autour de = , ; : ( ) { } ? + …) il est
retiré. Environ −12 % brut et −3,5 % gzip (−25 à −67 Ko gzip par classe). serre=False : ancienne règle (chargeur de
index.html, lu par des expressions régulières de tools/poids.py et des tests).
Usage : python3 tools/minijs.py fichier.js  → écrit la version minifiée sur la sortie standard.
"""
import sys

# Après ces mots, un « / » commence une expression régulière (et non une division).
_KW_RE = {"return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "instanceof", "yield", "await"}
_ID = set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_$")


def _mot(c):
    return c in _ID or c == "\\" or ord(c) > 127


def _colle(a, b):
    """10.12 (/entretien, allègement) : faut-il garder l'espace entre le caractère a (fin de l'élément précédent) et b
    (début du suivant) ? Oui entre deux mots (identifiants, nombres, mots-clés, drapeaux d'une expression régulière) et
    dans les cas où les coller changerait les éléments : + +, - -, / / ou / * (commentaire), / suivi d'un mot (drapeaux
    d'une expression régulière), <! (commentaire HTML <!--), -> (-->), </ (</script dans index.html), chiffre puis point
    (1 .toFixed), ?. (chaînage optionnel). Partout ailleurs (autour de = , ; ( ) { } : ? + …) l'espace est inutile."""
    if _mot(a) and _mot(b):
        return True
    if a in "+-" and b == a:
        return True
    if a == "/" and (b in "/*" or _mot(b)):
        return True
    return (a + b) in ("<!", "->", "</", "?.") or (a in "0123456789" and b == ".")


def minify(s: str, serre: bool = True) -> str:
    out = []          # morceaux de sortie
    n = len(s)
    i = 0
    last = ""         # dernier élément significatif : "id" (identifiant / nombre / mot), ")" "]" "}" ou autre ponctuation
    last_word = ""
    stack = []        # pile des gabarits : profondeur d'accolades dans chaque ${ … }
    line_start = True  # en début de ligne (pour retirer l'indentation)
    pending = False   # 10.12 : espace (ou commentaire) entre deux éléments, écrit seulement si _colle() l'exige

    def emit(t):
        nonlocal line_start, pending
        if pending and out and (not serre or _colle(out[-1][-1], t[0])):
            out.append(" ")
        pending = False
        out.append(t)
        line_start = False

    while i < n:
        c = s[i]
        # fin de ligne : on retire les espaces de fin, on garde le saut de ligne
        if c == "\n":
            while out and out[-1] in (" ", "\t"):
                out.pop()
            out.append("\n"); line_start = True; pending = False; i += 1
            continue
        if c in " \t\r":
            j = i
            while j < n and s[j] in " \t\r":
                j += 1
            if not line_start and j < n and s[j] != "\n":
                pending = True
            i = j
            continue
        # commentaires
        if c == "/" and i + 1 < n and s[i + 1] == "/":
            j = s.find("\n", i)
            i = n if j < 0 else j
            continue
        if c == "/" and i + 1 < n and s[i + 1] == "*":
            j = s.find("*/", i + 2)
            if j < 0:
                raise ValueError("commentaire /* non fermé")
            body = s[i:j + 2]
            k = body.count("\n")
            if k:
                while out and out[-1] in (" ", "\t"):
                    out.pop()
                out.append("\n" * k); line_start = True; pending = False
            elif not line_start:
                pending = True
            i = j + 2
            continue
        # chaînes
        if c in "'\"":
            j = i + 1
            while j < n and s[j] != c:
                if s[j] == "\\":
                    j += 1
                elif s[j] == "\n":
                    raise ValueError("chaîne non fermée ligne %d" % (s.count("\n", 0, i) + 1))
                j += 1
            emit(s[i:j + 1]); i = j + 1; last = "id"; last_word = ""
            continue
        # gabarit : lire jusqu'au ` ou au ${
        if c == "`" or (c == "}" and stack and stack[-1] == 0):
            if c == "}":
                stack.pop()
            j = i + 1
            while j < n:
                if s[j] == "\\":
                    j += 2; continue
                if s[j] == "`":
                    break
                if s[j] == "$" and j + 1 < n and s[j + 1] == "{":
                    break
                j += 1
            if j >= n:
                raise ValueError("gabarit non fermé")
            if s[j] == "`":
                emit(s[i:j + 1]); i = j + 1; last = "id"; last_word = ""
            else:
                emit(s[i:j + 2]); i = j + 2; stack.append(0); last = "("; last_word = ""
            continue
        # expression régulière littérale
        if c == "/" and (last not in ("id", ")", "]", "}") or last_word in _KW_RE):
            j = i + 1; cls = False
            while j < n:
                d = s[j]
                if d == "\\":
                    j += 2; continue
                if d == "\n":
                    raise ValueError("expression régulière non fermée ligne %d" % (s.count("\n", 0, i) + 1))
                if cls:
                    if d == "]":
                        cls = False
                elif d == "[":
                    cls = True
                elif d == "/":
                    break
                j += 1
            j += 1
            while j < n and s[j] in _ID:
                j += 1
            emit(s[i:j]); i = j; last = "id"; last_word = ""
            continue
        if c in _ID or ord(c) > 127:
            j = i
            while j < n and (s[j] in _ID or ord(s[j]) > 127):
                j += 1
            # nombres du type 1.5e-3 : le point et l'exposant
            w = s[i:j]
            emit(w); i = j; last = "id"; last_word = w
            continue
        if c == "{" and stack:
            stack[-1] += 1
        elif c == "}" and stack:
            stack[-1] -= 1
        emit(c); i += 1
        last = c if c in ")]}" else c
        last_word = ""
    if stack:
        raise ValueError("gabarit ${ non fermé")
    return "".join(out)


def minicss(s: str) -> str:
    """11.12 (/entretien, poids ; tools/poids.md) : CSS publié (bloc <style> de docs/index.html) : commentaires retirés,
    blancs ramenés à une espace, aucune espace autour de { } ; — HORS des chaînes ("…", '…'), jamais à l'intérieur.
    Rien d'autre (ni « : », ni « , », ni les combinateurs). Équivalence contrôlée par Chromium (cssText identique, tests/poids.html)."""
    out, i, n, q = [], 0, len(s), None
    while i < n:
        c = s[i]
        if q:
            out.append(c)
            if c == "\\" and i + 1 < n:
                out.append(s[i + 1]); i += 2; continue
            if c == q: q = None
            i += 1; continue
        if c in "\"'":
            q = c; out.append(c); i += 1; continue
        if s.startswith("/*", i):
            j = s.find("*/", i + 2); i = n if j < 0 else j + 2
            if out and out[-1] not in " {};": out.append(" ")
            continue
        if c.isspace():
            if out and out[-1] not in " {};": out.append(" ")
            i += 1; continue
        if c in "{};":
            while out and out[-1] == " ": out.pop()
            out.append(c); i += 1
            while i < n and s[i].isspace(): i += 1
            continue
        out.append(c); i += 1
    return "".join(out).strip()


if __name__ == "__main__":
    sys.stdout.write(minify(open(sys.argv[1]).read()))
