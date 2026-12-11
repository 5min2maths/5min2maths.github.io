#!/usr/bin/env python3
"""Planche de contrôle des FIGURES, avant / après (11.12, /contenu figures 3e–4e Collège).

Pour chaque classe et chaque notion donnée : un tirage par forme (ctx) et par niveau 1–3, avant (copie de src/ d'un commit) et
après (src/ du dépôt), mêmes graines ; seules les formes dont la figure a changé (ajoutée, retirée ou modifiée) sont montrées,
côte à côte, à la largeur d'un téléphone (360 px). Avis « OK / À revoir » + remarque par forme, enregistrés dans localStorage,
bouton de téléchargement. Styles des figures de l'app injectés (figcss de tools/planche_difficulte.py). Aucune donnée d'élève.

Usage : python3 tools/planche_figures.py <racine_avant> <sortie.html> "CH14:vect3d,plans" "CH15:geoesp,translin" […]
  racine_avant : dossier qui contient src/ et tests/france.html de l'état d'avant (ex. git archive <commit> src tests | tar -x -C …)
Lit src/ directement : ne pas lancer pendant tools/run_tests.sh.
"""
import html, json, re, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from planche_difficulte import figcss  # noqa: E402

R = Path(__file__).resolve().parent.parent
JS = r"""<pre id="out">x</pre><script>
const out=[];try{
const P=new URLSearchParams(location.hash.slice(1)), CL=P.get("classe"), ids=P.get("ids").split(",");
const g=+CL.slice(2), prof={system:"CH",grade:g,track:"college"};
try{state={profile:prof};}catch(e){}
const st=Engine.newState(Object.assign({minutes:5},prof)); Engine.autoInit(st);
const res={};
for(const id of ids) for(const d of [1,2,3]) for(let s=1;s<=80;s++){ let q; try{q=Engine.build(id,d,s,prof);}catch(e){continue;}
  if(!q||Engine.horsCO(st,id,q)) continue; const k=id+"|"+d+"|"+(q.ctx||"");
  if(res[k]) continue; res[k]={id,d,ctx:q.ctx||"",s,q:String(q.q||""),fig:typeof q.fig==="string"&&/^\s*<svg/.test(q.fig)?q.fig:"",label:(NOTIONS.find(n=>n.id===id)||{}).label||id}; }
out.push(JSON.stringify(res));
}catch(e){out.push("EXC "+e.stack)}
document.getElementById("out").textContent=out.join("\n");</script>"""


def tirer(root, cl, ids):
    head = next(l for l in (root / "tests" / "france.html").read_text(encoding="utf-8").split("\n") if "../src/curriculum.js" in l)
    page = root / "tests" / "_planche_fig.html"
    page.write_text('<!doctype html><meta charset="utf-8"><body><main id="app"></main>\n<script>window.MathJax={typesetPromise:()=>Promise.resolve()};try{localStorage.clear()}catch(e){}</script>\n' + head + JS, encoding="utf-8")
    r = subprocess.run(["timeout", "600", "nice", "chromium", "--headless", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=300000", "--dump-dom",
                        f"file://{page}#classe={cl}&ids={','.join(ids)}"], capture_output=True, text=True)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    t = html.unescape(m.group(1)) if m else ""
    if not t.startswith("{"):
        raise SystemExit("tirage en échec (" + str(root) + ") : " + t[:400])
    return json.loads(t)


NOMS = {"CH14": "3e Collège", "CH15": "4e Collège"}


def main():
    avant, sortie, lots = Path(sys.argv[1]).resolve(), Path(sys.argv[2]), [a.split(":") for a in sys.argv[3:]]
    jour = sortie.parent.name.split("_")[-1]
    H = [f'<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Figures 3e–4e Collège — {jour}</title>',
         '<script>window.MathJax={tex:{inlineMath:[["\\\\(","\\\\)"]]},svg:{fontCache:"global"}};</script><script async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-svg.js"></script>',
         "<style>body{font:15px/1.45 system-ui,sans-serif;margin:12px;color:#1d2b4f}h1{font-size:1.25rem}h2{margin-top:26px;border-bottom:2px solid #1d2b4f;font-size:1.1rem}"
         ".row{display:flex;flex-wrap:wrap;gap:12px;margin:10px 0 4px}.card{width:360px;box-sizing:border-box;border:1px solid #ccd5e6;border-radius:8px;padding:8px;background:#fff}"
         ".card.av{background:#f6f6f6;color:#555}.card .fig svg{width:100%;height:auto}.tag{font-size:.75rem;font-family:monospace;color:#5b6687}.q{font-size:.9rem}"
         ".avis{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:6px 8px;background:#fbfcfe;border:1px solid #ccd5e6;margin-bottom:16px;max-width:732px}"
         ".avis label{padding:6px 12px;border:1px solid #ccd5e6;border-radius:999px;cursor:pointer;min-height:32px;display:inline-flex;align-items:center}.avis input[type=radio]{margin-right:6px}"
         ".avis input[type=text]{flex:1;min-width:200px;padding:7px;border:1px solid #ccd5e6;border-radius:6px;font:inherit}"
         "#bar{position:sticky;bottom:0;background:#1d2b4f;color:#fff;padding:10px 16px;display:flex;gap:12px;align-items:center;border-radius:8px;flex-wrap:wrap}#bar button{font:inherit;font-weight:700;padding:8px 14px;border-radius:6px;border:0;cursor:pointer}</style>",
         f"<h1>Figures de 3e et 4e Collège : avant / après ({jour})</h1>",
         "<p>Grille du 11.12 : <b>géométrie</b> N1 = figure avec toutes les données dessus et question d'une ligne, N2 = figure (données éventuellement dans le texte), "
         "N3 = <b>pas de figure</b> (croquis de l'élève) ; <b>géométrie analytique et vecteurs</b> : figure là où elle aide. Jamais la réponse ni la méthode sur la figure. "
         "Une carte par forme dont la figure a changé (même tirage avant et après) ; cartes à la largeur d'un téléphone (360 px). Avis enregistrés dans ce navigateur ; bouton en bas pour les télécharger.</p>"]
    n = 0
    for cl, ids in lots:
        ids = ids.split(",")
        A, B = tirer(avant, cl, ids), tirer(R, cl, ids)
        H.append(f"<h2>{html.escape(NOMS.get(cl, cl))}</h2>")
        for k in sorted(B, key=lambda k: (ids.index(B[k]["id"]), B[k]["d"], B[k]["ctx"])):
            b, a = B[k], A.get(k)
            if a and a["fig"] == b["fig"]:
                continue
            if not a and not b["fig"]:
                continue
            n += 1
            quoi = "figure ajoutée" if b["fig"] and not (a and a["fig"]) else "figure retirée (N3)" if not b["fig"] else "figure modifiée"
            carte = lambda x, cls: (f'<div class="card {cls}"><div class="tag">{"avant" if cls else "après"} · {html.escape(b["id"])}-{b["d"]} graine {x["s"]}</div>'
                                    f'<div class="q">{x["q"]}</div><div class="fig">{x["fig"] or "<i>(pas de figure)</i>"}</div></div>')
            H.append(f'<h3 style="font-size:1rem;margin:18px 0 0">{html.escape(b["label"])} — niveau {b["d"]} — <span class="tag">{html.escape(b["ctx"])}</span> · {quoi}</h3>')
            H.append('<div class="row">' + (carte(a, "av") if a else '<div class="card av"><i>(forme absente avant)</i></div>') + carte(b, "") + "</div>")
            kk = html.escape(f"{cl}|{b['id']}|{b['d']}|{b['ctx']}")
            H.append(f'<div class="avis" data-k="{kk}"><label><input type="radio" name="{kk}" value="OK">OK</label><label><input type="radio" name="{kk}" value="À revoir">À revoir</label><input type="text" placeholder="Remarque (facultatif)"></div>')
    key = f"pepite-figures34-{jour}"
    H.append('<div id="bar"><span id="cpt"></span><button id="dl">⬇ Télécharger mes réponses</button><span style="font-size:.85rem">(enregistrées dans ce navigateur au fur et à mesure)</span></div>')
    H.append("<script>const KEY=" + json.dumps(key) + ',S=JSON.parse(localStorage.getItem(KEY)||"{}");const rows=[...document.querySelectorAll(".avis")];'
             'function save(){localStorage.setItem(KEY,JSON.stringify(S));const n=Object.values(S).filter(v=>v.v).length;document.getElementById("cpt").textContent=n+" / "+rows.length+" formes jugées";}'
             'rows.forEach(d=>{const k=d.dataset.k,v=S[k]||{};d.querySelectorAll("input[type=radio]").forEach(r=>{if(r.value===v.v)r.checked=true;r.onchange=()=>{S[k]=Object.assign(S[k]||{},{v:r.value});save();};});'
             'const t=d.querySelector("input[type=text]");t.value=v.r||"";t.oninput=()=>{S[k]=Object.assign(S[k]||{},{r:t.value});save();};});'
             'document.getElementById("dl").onclick=()=>{const txt=rows.map(d=>{const v=S[d.dataset.k]||{};return d.dataset.k+" | "+(v.v||"—")+(v.r?" | "+v.r:"");}).join("\\n");'
             'const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/plain"}));a.download=' + json.dumps(f"figures34_{jour}_avis.txt") + ';a.click();};save();</script>')
    sortie.parent.mkdir(parents=True, exist_ok=True)
    sortie.write_text("\n".join(H).replace("</title>", "</title>" + figcss(), 1) + "\n", encoding="utf-8")
    print(f"{sortie} : {n} formes")


if __name__ == "__main__":
    main()
