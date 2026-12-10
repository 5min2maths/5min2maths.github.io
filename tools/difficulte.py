#!/usr/bin/env python3
"""Sonde de DIFFICULTÉ (10.12.2026) : applique la grille de tools/grille_difficulte.md aux questions réellement tirées.

Usage : python3 tools/difficulte.py CH11 [--n 20]      (classes : CH9 CH10 CH11 CH12 … CH15, FR6 … FR12)
→ suivi/difficulte/<classe>.md : pour chaque notion DE L'ANNÉE et chaque niveau 1–3, niveau estimé par la grille
  (calcul, consigne, de tête ou sur papier) sur n tirages, accord avec le niveau déclaré, questions hors grille.

Estimation (heuristique, à affiner avec les jugements de l'enseignant) :
  niveau 3 estimé : corrigé en 3 étapes ou plus, OU plusieurs parties, OU consigne longue (≥ 40 mots),
                    OU calcul pas faisable de tête dans un contexte ;
  niveau 1 estimé : au plus 1 étape, consigne courte (≤ 18 mots), faisable de tête, sans contexte ;
  sinon niveau 2.
  « De tête » : au plus 2 étapes, nombres entiers ≤ 100 en valeur absolue, ni fraction ni décimal.
Indicateurs relevés (non décisifs) : méthode imposée par la consigne, contexte.
Lance Chromium sans interface sur une page jetable tests/_difficulte.html (hors suite : préfixe « _ »).
Ne pas lancer pendant tools/run_tests.sh si le build change ; la page lit src/ directement.
"""
import json, re, subprocess, sys, html
from pathlib import Path

R = Path(__file__).resolve().parent.parent
PAGE = R / "tests" / "_difficulte.html"

JS = r"""
<pre id="out">démarré</pre>
<script>
window.onerror=(m,u,l)=>{document.getElementById("out").textContent+="\nERR "+m+" l."+l};
const P=new URLSearchParams(location.hash.slice(1)), CL=P.get("classe")||"CH11", N=+(P.get("n")||20);
const sys=CL.slice(0,2), g=+CL.slice(2).replace(/MA[12]$/,""), prof={system:sys,grade:g,track:sys==="FR"?(g>=10?"lycee":"college"):"college"}; if(/MA[12]$/.test(CL)) prof.niv=CL.slice(-3); /* 11.12 : CH14MA1, CH15MA2… */
const strip=(h)=>String(h||"").replace(/<[^>]*>/g," ").replace(/\\\(|\\\)/g," ").replace(/\\[a-zA-Z]+/g," ").replace(/[{}]/g," ").replace(/\s+/g," ").trim();
function feat(q){
  const raw=String(q.q||"")+" "+(q.parts||[]).map(p=>p.label||"").join(" ");
  /* formules de réponse répétées (« Donne toutes les solutions, séparées par… », « Réponds « x ; y » », parenthèses de format) : hors consigne */
  const t=strip(raw).replace(/\([^()]*\)/g," ").replace(/(Donne|Réponds|Écris par exemple|Arrondis|Choisis la réponse)[^.?]*[.?]?/g," ").replace(/\s+/g," ").trim();
  /* 11.12 (/contenu) : propositions d'un QCM (« 1) … 2) … », « (1) … (2) … ») comptées au tiers : on les lit, ce n'est pas la consigne */
  const wc=(x)=>x.replace(/&nbsp;/g," ").split(" ").filter(w=>/[a-zA-Zéèàùâêîôûç]/.test(w)).length, qcm=t.search(/(^|\s)\(?1\)\s/), isQ=qcm>0&&/\(?2\)\s/.test(t.slice(qcm));
  const words=isQ?wc(t.slice(0,qcm))+Math.round(wc(t.slice(qcm))/3):wc(t);
  const steps=(q.guide&&q.guide.length)||(q.parts?q.parts.reduce((s,p)=>s+((p.guide&&p.guide.length)||1),0):0)||((splitSol(q.sol||"")||[]).length)||1;
  const nums=(raw.replace(/\{,\}/g,",").match(/-?\d+(,\d+)?/g)||[]).map(x=>parseFloat(x.replace(",",".")));
  const maxAbs=nums.length?Math.max(...nums.map(Math.abs)):0, frac=/\\frac|\d\s*\/\s*\d/.test(raw), dec=/\d\{,\}\d|\d,\d/.test(raw);
  const parts=(q.parts||[]).length, ctx=words>=22, method=/avec (la formule|une identité|le théorème|la propriété)|en utilisant|utilise (la|le|une)|en mettant en évidence/i.test(t);
  const ops=(raw.match(/[+×·*^²³]|\\cdot|\\times|\^|(?<=[\w)}])\s?[−-]\s?(?=[\w(\\])/g)||[]).length; // opérations à garder en tête
  const tete=steps<=2&&maxAbs<=100&&!frac&&!dec&&parts<2&&ops<=6;
  const est=(steps>=3||parts>=2||words>=40||(!tete&&(ctx||steps>=2)))?3:(steps<=2&&words<=20&&tete&&!ctx)?1:2;
  return {est,words,steps,tete,ctx,method,t};
}
const out=[];
try{
  const st=Engine.newState(Object.assign({minutes:5},prof)); Engine.autoInit(st);
  const ids=Object.keys(st.notions).filter(id=>GEN[id]&&(()=>{const pl=placeOf(NOTIONS.find(n=>n.id===id),prof);return pl&&pl[0]===g;})());
  const res=[];
  for(const id of ids){ const n=NOTIONS.find(x=>x.id===id), row={id,label:n.label,lv:{}};
    for(const d of [1,2,3]){ const F=[]; for(let s=1;s<=N;s++){ let q; try{q=Engine.build(id,d,s,prof);}catch(e){} if(q&&!Engine.horsCO(st,id,q)) F.push(feat(q)); } /* 11.12 : formes hors programme de la classe (jamais servies) écartées */
      if(!F.length) continue;
      const acc=F.filter(f=>f.est===d).length/F.length, hors=F.filter(f=>f.est!==d);
      row.lv[d]={acc,mw:F.reduce((a,f)=>a+f.words,0)/F.length,ms:F.reduce((a,f)=>a+f.steps,0)/F.length,tete:F.filter(f=>f.tete).length/F.length,
        meth:F.filter(f=>f.method).length/F.length,est:[1,2,3].map(k=>F.filter(f=>f.est===k).length),ex:hors.slice(0,2).map(f=>"[estimé "+f.est+"] "+f.t.slice(0,220))}; }
    res.push(row); }
  out.push(JSON.stringify({classe:CL,n:N,res}));
}catch(e){out.push("EXC "+e.stack)}
document.getElementById("out").textContent=out.join("\n");
</script>"""


def head():
    for l in (R / "tests" / "france.html").read_text(encoding="utf-8").split("\n"):
        if '../src/curriculum.js' in l:
            return l
    raise SystemExit("en-tête de scripts introuvable dans tests/france.html")


def main():
    a = sys.argv[1:]
    if not a or not re.fullmatch(r"(CH|FR)\d{1,2}(MA[12])?", a[0]):
        raise SystemExit(__doc__)
    cl, n = a[0], int(a[a.index("--n") + 1]) if "--n" in a else 20
    PAGE.write_text('<!doctype html><meta charset="utf-8"><body><main id="app"></main>\n<script>window.MathJax={typesetPromise:()=>Promise.resolve()};'
                    'try{localStorage.clear()}catch(e){}</script>\n' + head() + JS, encoding="utf-8")
    r = subprocess.run(["timeout", "-k", "5", "900", "nice", "chromium", "--headless", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=800000",
                        "--dump-dom", f"file://{PAGE}#classe={cl}&n={n}"], capture_output=True, text=True)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    txt = html.unescape(m.group(1)) if m else ""
    line = next((l for l in txt.split("\n") if l.startswith("{")), None)
    if not line:
        raise SystemExit("sonde en échec : " + txt[:500])
    D = json.loads(line)
    L = [f"# Difficulté selon la grille — {cl} ({n} tirages par niveau)", "",
         "Grille : tools/grille_difficulte.md. Accord = part des tirages dont le niveau estimé par la grille égale le niveau déclaré.",
         "Estimation heuristique : à confirmer en lisant les exemples (le juge reste l'enseignant).", "",
         "| notion | accord N1 / N2 / N3 | niveau estimé moyen N1 / N2 / N3 | de tête N1 / N3 | mots N1 / N3 | étapes N1 / N3 | signal |", "|---|---|---|---|---|---|---|"]
    det = []
    for r_ in sorted(D["res"], key=lambda x: sum(x["lv"].get(str(d), {}).get("acc", 1) for d in (1, 3))):
        v = {int(k): x for k, x in r_["lv"].items()}
        g = lambda d, k, f="{:.0%}": f.format(v[d][k]) if d in v else "–"
        moy = {d: sum((k + 1) * c for k, c in enumerate(v[d]["est"])) / max(1, sum(v[d]["est"])) for d in v}  # 11.12 : progression des niveaux
        sig = []
        if 1 in v and v[1]["acc"] < 0.5: sig.append("N1 trop lourd")
        if 3 in v and v[3]["acc"] < 0.4: sig.append("N3 trop léger")
        if 3 in v and v[3]["tete"] > 0.6: sig.append("N3 faisable de tête")
        if 1 in v and 3 in v and v[3]["ms"] <= v[1]["ms"] and v[3]["mw"] <= v[1]["mw"]: sig.append("N3 ≤ N1")
        if all(d in moy for d in (1, 2, 3)) and not (moy[1] < moy[2] < moy[3]): sig.append("niveaux non croissants")
        L.append(f"| {r_['id']} — {r_['label']} | {g(1,'acc')} / {g(2,'acc')} / {g(3,'acc')} | {' / '.join(f'{moy[d]:.1f}'.replace('.', ',') if d in moy else '–' for d in (1, 2, 3))} | {g(1,'tete')} / {g(3,'tete')} | "
                 f"{g(1,'mw','{:.0f}')} / {g(3,'mw','{:.0f}')} | {g(1,'ms','{:.1f}')} / {g(3,'ms','{:.1f}')} | {', '.join(sig) or 'ok'} |")
        if sig:
            det.append(f"\n## {r_['id']} — {', '.join(sig)}")
            for d in (1, 2, 3):
                if d in v and v[d]["ex"]:
                    det += [f"- N{d} : {e}" for e in v[d]["ex"]]
    nb = sum(1 for l in L if l.startswith("| ") and not l.endswith("| ok |") and "notion |" not in l)
    acc = {d: [x["lv"][str(d)]["acc"] for x in D["res"] if str(d) in x["lv"]] for d in (1, 2, 3)}
    cro = sum(1 for l in L if l.startswith("| ") and "notion |" not in l and "niveaux non croissants" not in l)
    L.insert(5, f"**{nb} notions signalées sur {len(D['res'])}** (notions de l'année seulement). Accord moyen N1 / N2 / N3 : "
             + " / ".join(f"{sum(a) / max(1, len(a)):.0%}" for a in acc.values()) + f" ; niveaux croissants (N1 < N2 < N3 estimés) : {cro} / {len(D['res'])}.\n")
    out = R / "suivi" / "difficulte" / f"{cl}.md"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(L + ["", "# Exemples hors grille (au plus 2 par niveau)"] + det) + "\n", encoding="utf-8")
    print(f"{cl} : {nb} notions signalées sur {len(D['res'])} → {out}")


if __name__ == "__main__":
    main()
