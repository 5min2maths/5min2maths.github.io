#!/usr/bin/env python3
"""Planche de contrôle « difficulté des niveaux » (11.12, chantier /contenu ; modèle controle/difficulte_10-12/).

Usage : python3 tools/planche_difficulte.py <classe> <ids,…> <racine_avant> <rapport_avant.md> <sortie.html> [titre]
  racine_avant : copie des sources d'avant (ex. git archive <commit> src tests/france.html | tar -x -C <dossier>) ;
  rapport_avant.md : suivi/difficulte/<classe>.md d'avant (niveau estimé moyen N1 / N2 / N3) ; l'après est lu dans suivi/difficulte/.
  --regles <fichier.json> (11.12, facultatif) : {"regles": {type: [règle N1, N2, N3]}, "types": {notion: type}} → la règle de la
  grille appliquée est écrite sous chaque question « après » (types : tools/grille_difficulte.md, règles par type de problème).
Pour chaque notion : 2 questions par niveau (formes différentes) AVANT et APRÈS, avis « OK / À revoir » + remarque
enregistrés dans localStorage, bouton de téléchargement. Formules rendues par MathJax (CDN). Aucune donnée d'élève."""
import html, json, re, subprocess, sys
from pathlib import Path


def figcss():
    """11.12 : styles des figures de l'app (variables :root, .f-*, .fig), sinon les SVG s'affichent en aplats noirs sans traits
    (planche 11e : « la figure de l'œil est bizarre »)."""
    css = re.sub(r"/\*.*?\*/", "", (Path(__file__).resolve().parent.parent / "src" / "style.css").read_text(encoding="utf-8"), flags=re.S)
    root = re.search(r":root\s*{[^}]*}", css)
    rules = [r.strip() for r in re.findall(r"[^{}]+{[^{}]*}", css) if re.search(r"\.f-|\.fig\b", r.split("{")[0]) and "@" not in r]
    return "<style id='figcss'>" + (root.group(0) if root else "") + "".join(rules) + "</style>"

R = Path(__file__).resolve().parent.parent
JS = r"""<pre id="out">x</pre><script>
const out=[];try{
const P=new URLSearchParams(location.hash.slice(1)), CL=P.get("classe"), ids=P.get("ids").split(",");
const sys=CL.slice(0,2), g=+CL.slice(2).replace(/MA[12]$/,""), niv=/MA2$/.test(CL)?"MA2":/MA1$/.test(CL)?"MA1":undefined;
const prof={system:sys,grade:g,track:sys==="FR"?(g>=10?"lycee":"college"):"college"}; if(niv) prof.niv=niv;
const st=Engine.newState(Object.assign({minutes:5},prof)); Engine.autoInit(st);
const res={};
for(const id of ids){ res[id]={label:(NOTIONS.find(n=>n.id===id)||{}).label||id};
  for(const d of [1,2,3]){ const L=[], seen=new Set();
    for(let s=1;s<=60&&L.length<2;s++){ let q; try{q=Engine.build(id,d,s,prof);}catch(e){continue;} if(!q||Engine.horsCO(st,id,q)||seen.has(q.ctx)) continue; seen.add(q.ctx);
      L.push({q:String(q.q||"")+(q.parts?"<br>"+q.parts.map(p=>p.label).join("<br>"):""),fig:typeof q.fig==="string"&&/^\s*<svg/.test(q.fig)?q.fig:"",ctx:q.ctx||"",sol:String(q.sol||"")}); }
    res[id][d]=L; } }
out.push(JSON.stringify(res));
}catch(e){out.push("EXC "+e.stack)}
document.getElementById("out").textContent=out.join("\n");</script>"""


def tirer(root, cl, ids):
    head = next(l for l in (root / "tests" / "france.html").read_text(encoding="utf-8").split("\n") if "../src/curriculum.js" in l)
    page = root / "tests" / "_planche_diff.html"
    page.write_text('<!doctype html><meta charset="utf-8"><body><main id="app"></main>\n<script>window.MathJax={typesetPromise:()=>Promise.resolve()};try{localStorage.clear()}catch(e){}</script>\n' + head + JS, encoding="utf-8")
    r = subprocess.run(["timeout", "600", "nice", "chromium", "--headless", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=300000", "--dump-dom",
                        f"file://{page}#classe={cl}&ids={','.join(ids)}"], capture_output=True, text=True)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    t = html.unescape(m.group(1)) if m else ""
    if not t.startswith("{"): raise SystemExit("tirage en échec (" + str(root) + ") : " + t[:400])
    return json.loads(t)


def moyennes(md):
    M = {}
    for l in Path(md).read_text(encoding="utf-8").split("\n"):
        c = [x.strip() for x in l.split("|")]
        if len(c) > 4 and " — " in c[1] and "/" in c[3]: M[c[1].split(" — ")[0]] = c[3]
    return M


def main():
    a = sys.argv[1:]; RG = {}
    if "--regles" in a: k = a.index("--regles"); RG = json.loads(Path(a[k + 1]).read_text(encoding="utf-8")); del a[k:k + 2]
    cl, ids, avant, md_av, sortie = a[0], a[1].split(","), Path(a[2]).resolve(), a[3], Path(a[4])
    titre = a[5] if len(a) > 5 else cl
    regle = lambda id_, d: (RG.get("regles", {}).get(RG.get("types", {}).get(id_, ""), ["", "", ""]))[d - 1]
    A, B = tirer(avant, cl, ids), tirer(R, cl, ids)
    fB = R / "suivi" / "difficulte" / f"{re.sub(r'MA[12]$', '', cl)}.md"
    mA, mB = moyennes(md_av) if Path(md_av).exists() else {}, moyennes(fB) if fB.exists() else {}
    jour = sortie.parent.name.split("_")[-1]
    cell = lambda L, r="": "<hr>".join((x["fig"] and '<div class="fig">' + x["fig"] + "</div>") + x["q"] + '<div class="sc">' + html.escape(x["ctx"]) + (" · <i>" + html.escape(r) + "</i>" if r else "") + "</div>" for x in L) or "—"
    H = [f'<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Difficulté des niveaux — {html.escape(titre)} — {jour}</title>',
         '<script>window.MathJax={tex:{inlineMath:[["\\\\(","\\\\)"]]},svg:{fontCache:"global"}};</script><script async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-svg.js"></script>',
         "<style>body{font:15px/1.45 system-ui,sans-serif;margin:16px;max-width:1300px;color:#1d2b4f}h1{font-size:1.3rem}h2{margin-top:28px;border-bottom:2px solid #1d2b4f;font-size:1.1rem}table{border-collapse:collapse;width:100%;table-layout:fixed;margin:8px 0 4px}td,th{border:1px solid #ccd5e6;padding:6px 8px;vertical-align:top;font-size:.9rem;width:33%}th{background:#e4ecff;text-align:left}tr>:first-child{width:5%}td.av{background:#f6f6f6;color:#555}.id{font-family:monospace}.sc{color:#5b6687;font-size:.75rem;font-family:monospace}.fig svg{max-width:220px;height:auto}.avis{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:6px 8px;background:#fbfcfe;border:1px solid #ccd5e6;margin-bottom:18px}.avis label{padding:6px 12px;border:1px solid #ccd5e6;border-radius:999px;cursor:pointer;min-height:32px;display:inline-flex;align-items:center}.avis input[type=radio]{margin-right:6px}.avis input[type=text]{flex:1;min-width:220px;padding:7px;border:1px solid #ccd5e6;border-radius:6px;font:inherit}#bar{position:sticky;bottom:0;background:#1d2b4f;color:#fff;padding:10px 16px;display:flex;gap:12px;align-items:center;border-radius:8px}#bar button{font:inherit;font-weight:700;padding:8px 14px;border-radius:6px;border:0;cursor:pointer}</style>",
         f"<h1>Difficulté des niveaux 1, 2, 3 — {html.escape(titre)} : avant / après ({jour})</h1>",
         "<p>Grille validée le 10.12 (<b>N1</b> une étape, consigne courte, de tête ; <b>N2</b> deux étapes ou nombres moins simples ou petit contexte ; <b>N3</b> plusieurs étapes, problème inverse ou énoncé à comprendre, papier-crayon). Pour chaque notion recomposée : 2 questions tirées par niveau, <b>avant</b> (ligne grise) et <b>après</b>. "
         "« niveau estimé » = moyenne de la sonde tools/difficulte.py (heuristique, 1 à 3). Le défi (niveau 4) ne change pas. Avis enregistrés dans ce navigateur ; bouton en bas pour les télécharger.</p>"]
    for id_ in ids:
        H.append(f'<h2><span class="id">{id_}</span> — {html.escape(B[id_]["label"])} <span class="sc">niveau estimé N1 / N2 / N3 : avant {mA.get(id_, "–")} → après {mB.get(id_, "–")}</span></h2>')
        H.append("<table><tr><th></th><th>Niveau 1</th><th>Niveau 2</th><th>Niveau 3</th></tr>")
        H.append('<tr><th style="width:4%">avant</th>' + "".join('<td class="av">' + cell(A[id_].get(str(d), [])) + "</td>" for d in (1, 2, 3)) + "</tr>")
        H.append('<tr><th style="width:4%">après</th>' + "".join("<td>" + cell(B[id_].get(str(d), []), regle(id_, d)) + "</td>" for d in (1, 2, 3)) + "</tr></table>")
        k = html.escape(f"{titre}|{id_}")
        H.append(f'<div class="avis" data-k="{k}"><label><input type="radio" name="{k}" value="OK">OK</label><label><input type="radio" name="{k}" value="À revoir">À revoir</label><input type="text" placeholder="Remarque (facultatif) : quel niveau, pourquoi…"></div>')
    key = f"pepite-difficulte-{cl}-{jour}"
    H.append('<div id="bar"><span id="cpt"></span><button id="dl">⬇ Télécharger mes réponses</button><span style="font-size:.85rem">(enregistrées dans ce navigateur au fur et à mesure)</span></div>')
    H.append("<script>const KEY=" + json.dumps(key) + ',S=JSON.parse(localStorage.getItem(KEY)||"{}");const rows=[...document.querySelectorAll(".avis")];'
             'function save(){localStorage.setItem(KEY,JSON.stringify(S));const n=Object.values(S).filter(v=>v.v).length;document.getElementById("cpt").textContent=n+" / "+rows.length+" notions jugées";}'
             'rows.forEach(d=>{const k=d.dataset.k,v=S[k]||{};d.querySelectorAll("input[type=radio]").forEach(r=>{if(r.value===v.v)r.checked=true;r.onchange=()=>{S[k]=Object.assign(S[k]||{},{v:r.value});save();};});'
             'const t=d.querySelector("input[type=text]");t.value=v.r||"";t.oninput=()=>{S[k]=Object.assign(S[k]||{},{r:t.value});save();};});'
             'document.getElementById("dl").onclick=()=>{const txt=rows.map(d=>{const v=S[d.dataset.k]||{};return d.dataset.k+" | "+(v.v||"—")+(v.r?" | "+v.r:"");}).join("\\n");'
             'const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/plain"}));a.download=' + json.dumps(f"difficulte_{cl}_{jour}_avis.txt") + ';a.click();};save();</script>')
    sortie.parent.mkdir(parents=True, exist_ok=True)
    sortie.write_text("\n".join(H).replace("</title>", "</title>" + figcss(), 1) + "\n", encoding="utf-8")
    print(f"{sortie} : {len(ids)} notions")


if __name__ == "__main__":
    main()
