#!/usr/bin/env python3
"""Recalcul indépendant des réponses (MUST 4), 16.12.2026.

Tire N questions par notion et par niveau 1–3 (Engine.build, graines 1..N ; page tests/_recalcul.html, non commitée,
construite avec les scripts de build.py), puis vérifie, sans passer par le moteur de l'app :
1. « Calcule … \\(expr\\) » et les étapes « \\(expr\\) = ? » des pas à pas : l'expression LaTeX est recalculée en Python
   (sympy, fractions exactes) et comparée à la réponse attendue (arrondi compris) ;
2. « Résous … \\(équation en x\\) » : chaque solution attendue est remplacée dans l'équation, qui doit être vraie.
L'analyseur ignore ce qu'il ne comprend pas (lettres autres que x, texte) ; les écarts sont à lire : faux positifs
possibles quand l'expression n'est qu'une partie du calcul (« le carré de \\(9\\) », « 15 % de \\(360\\) »).

Formes lues : « Calcule : \\(…\\) » et étapes « … : \\(…\\) = ? » (pas « le carré de \\(9\\) »).
Usage : nice python3 tools/recalcul.py [N, défaut 30]
"""
import html, json, re, subprocess, sys
from pathlib import Path
import sympy as sp

ROOT = Path(__file__).resolve().parent.parent
N = int(sys.argv[1]) if len(sys.argv) > 1 else 30
s = (ROOT / "build.py").read_text()
JS = [f for f in eval(re.search(r"JS = (\[.*?\])", s, re.S).group(1)) if f != "app.js"]
page = ('<!doctype html><meta charset="utf-8"><main id="app"></main><script>window.MathJax={typesetPromise:()=>Promise.resolve()};</script>'
        + "".join('<script src="../src/%s"></script>' % f for f in JS)
        + '<pre id="out"></pre><script>const out=[];for(const n of NOTIONS)for(const d of [1,2,3])for(let r=1;r<=%d;r++){let q;'
          'try{q=Engine.build(n.id,d,r);}catch(e){continue;}if(!q)continue;'
          'out.push(n.id+"/"+d+"/"+r+"\\t"+JSON.stringify({q:q.q,spec:q.spec,code:q.code,guide:(q.guide||[]).map(g=>({ask:g.ask,spec:g.spec}))}));}'
          'document.getElementById("out").textContent=out.join("\\n");</script>' % N)
(ROOT / "tests" / "_recalcul.html").write_text(page, encoding="utf-8")
dom = subprocess.run(["timeout", "-k", "5", "580", "chromium", "--headless", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=500000",
                      "--dump-dom", f"file://{ROOT}/tests/_recalcul.html"], capture_output=True, text=True).stdout
dom = dom[dom.find('<pre id="out">') + len('<pre id="out">'):]
lines = html.unescape(dom[:dom.find("</pre>")]).split("\n")

X = sp.Symbol("x")


def tex2py(t):
    for a, b in [("\\left", ""), ("\\right", ""), ("\\,", ""), ("\\;", ""), ("\\!", ""), ("\\ ", ""), ("{,}", "."), ("{'}", ""), ("'", ""),
                 ("−", "-"), ("–", "-"), ("\\cdot", "*"), ("\\times", "*"), ("×", "*"), ("·", "*"), ("\\div", "/"), ("÷", "/"), ("\\pi", "sp.pi")]:
        t = t.replace(a, b)
    t = re.sub(r"(?<=\d),(?=\d)", ".", t)
    for _ in range(6):
        t = re.sub(r"\\d?frac\{([^{}]*)\}\{([^{}]*)\}", r"((\1)/(\2))", t)
        t = re.sub(r"\\sqrt\[(\d)\]\{([^{}]*)\}", r"((\2)**(sp.Rational(1,\1)))", t)
        t = re.sub(r"\\sqrt\{([^{}]*)\}", r"(sp.sqrt(\1))", t)
        t = re.sub(r"\^\{([^{}]*)\}", r"**(\1)", t)
    t = re.sub(r"\^(-?\d)", r"**\1", t)
    return t.replace("[", "(").replace("]", ")").replace("{", "(").replace("}", ")")


def ev(t, var=False):
    p = tex2py(t)
    if var:
        for a, b in [(r"(\d)\s*x", r"\1*x"), (r"\)\s*\(", r")*("), (r"(\d)\s*\(", r"\1*("), (r"x\s*\(", r"x*("), (r"\)\s*x", r")*x")]:
            p = re.sub(a, b, p)
    rest = re.sub(r"sp\.(sqrt|Rational|pi)", "", p)
    if re.search(r"[A-Za-wyz\\]" if var else r"[A-Za-z\\]", rest):
        return None
    p = re.sub(r"(\d+\.\d+)", r"sp.Rational('\1')", p)
    if not var:
        p = re.sub(r"(?<![\w.'])(\d+)(?![\w.'])", r"sp.Integer(\1)", p)
    try:
        v = eval(p, {"sp": sp, "x": X})
        return v if var else sp.nsimplify(v)
    except Exception:
        return None


calc, eqs, bad, seen = 0, 0, [], set()
for l in lines:
    if "\t" not in l:
        continue
    key, js = l.split("\t", 1)
    try:
        q = json.loads(js)
    except Exception:
        continue
    st = (q.get("q") or "").replace("\xa0", " ")
    spec = q.get("spec") or {}
    items = []
    m = re.match(r"^(Calcule|Effectue|Calculer)( sans calculatrice| astucieusement)?\s*:?\s*\\\((.+?)\\\)\s*\.?\s*$", st)
    if m and spec.get("kind") == "value":
        items.append((m.group(3), spec))
    for g in q.get("guide") or []:
        gm = re.search(r"(?:^|:)\s*\\\(([^()]*?(?:\([^()]*\)[^()]*?)*)\\\)\s*=\s*\?\s*$", (g.get("ask") or "").replace("\xa0", " "))
        if gm and (g.get("spec") or {}).get("kind") == "value":
            items.append((gm.group(1), g["spec"]))
    for expr, sv in items:
        if "=" in expr or "approx" in expr or "≈" in expr or not isinstance(sv.get("value"), (int, float)):
            continue
        v = ev(expr)
        if v is None or not v.is_real:
            continue
        fv = float(v)
        calc += 1
        tol = max(1e-6 * abs(fv), 1e-9, (float(sv["round"]) / 2 + 1e-9) if sv.get("round") else 0)
        if abs(fv - sv["value"]) > tol:
            k = (key.split("/")[0], re.sub(r"\d+", "#", expr))
            if k not in seen:
                seen.add(k); bad.append(f"{key} {q.get('code')} : {expr} = {fv:g} ≠ {sv['value']}")
    m = re.match(r"^(Résous|Résoudre)[^\\]*\\\((.+?)\\\)\s*\.?\s*$", st)
    if m and m.group(2).count("=") == 1:
        L, R = m.group(2).split("=")
        a, b = ev(L, True), ev(R, True)
        vals = [spec["value"]] if spec.get("kind") == "value" and isinstance(spec.get("value"), (int, float)) else spec.get("values") if spec.get("kind") == "set" else None
        if a is None or b is None or not isinstance(vals, list):
            continue
        for v in vals:
            try:
                d = float(sp.N((a - b).subs(X, sp.nsimplify(v))))
            except Exception:
                continue
            eqs += 1
            if abs(d) > 1e-6:
                k = (key.split("/")[0], re.sub(r"\d+", "#", m.group(2)))
                if k not in seen:
                    seen.add(k); bad.append(f"{key} {q.get('code')} : {m.group(2)} non vérifiée par x = {v}")
print(f"Recalcul indépendant : {calc} calculs, {eqs} solutions d'équations vérifiés ; {len(bad)} écart(s) (motifs distincts)")
for b in bad:
    print("  " + b)
