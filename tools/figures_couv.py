#!/usr/bin/env python3
"""Couverture des figures par classe (MUST 8, enseignant 11.12 : « figures qui couvrent entièrement le programme des années »).

Règle de la grille (tools/grille_difficulte.md, géométrie, 11.12) : N1 = figure avec toutes les données dessus ; N2 = figure,
données éventuellement dans le texte ; N3 = PAS de figure (l'élève fait le croquis).
Pour chaque notion de la classe (au programme de l'année, comme la sonde de difficulté) et chaque niveau 1–3 : tirages réels
(Engine.build, formes hors programme écartées), forme par forme (ctx) : a-t-elle une figure ?
  - géométrie = thème « es » + thème « gm » sauf conversions, durées et grandeurs quotients (GM_SANS_GEO) : figure ATTENDUE
    aux N1–N2 → manque = trou ; figure au N3 = à revoir ;
  - GM_SANS_GEO : liste indicative (une conversion n'a pas besoin de figure) ;
  - « no », « fa » : informatif (graphiques de fonctions : à juger) ;
  - 11.12 : géométrie ANALYTIQUE et vecteurs (ANA : 3e–4e Collège) : « figure là où elle aide » (grille, règles par type) ; comptée
    à part : formes avec figure, sans figure utile (SANS_UTILE, jugement à confirmer par l'enseignant), à juger ; N3 avec figure à revoir.
Sortie : suivi/figures/<classe>.md (détail) et une ligne de synthèse ; --json : suivi/figures/<classe>.json (pour tools/must.py).

Usage : python3 tools/figures_couv.py CH11 [CH9 CH10 …] [--n 12]
Page jetable tests/_figures_couv.html (préfixe « _ » : hors suite) ; lit src/ directement : ne pas lancer pendant run_tests.sh.
"""
import json, re, subprocess, sys, html
from pathlib import Path

R = Path(__file__).resolve().parent.parent
PAGE = R / "tests" / "_figures_couv.html"
OUT = R / "suivi" / "figures"

JS = r"""
<pre id="out">démarré</pre>
<script>
window.onerror=(m,u,l)=>{document.getElementById("out").textContent+="\nERR "+m+" l."+l};
const P=new URLSearchParams(location.hash.slice(1)), CL=P.get("classe")||"CH11", N=+(P.get("n")||12);
const sys=CL.slice(0,2), g=+CL.slice(2).replace(/MA[12]$/,""), prof={system:sys,grade:g,track:sys==="FR"?(g>=10?"lycee":"college"):"college"}; if(/MA[12]$/.test(CL)) prof.niv=CL.slice(-3);
const out=[];
try{
  const st=Engine.newState(Object.assign({minutes:5},prof)); Engine.autoInit(st);
  const ids=Object.keys(st.notions).filter(id=>GEN[id]&&(()=>{const pl=placeOf(NOTIONS.find(n=>n.id===id),prof);return pl&&pl[0]===g;})());
  const res=[];
  for(const id of ids){ const n=NOTIONS.find(x=>x.id===id), row={id,label:n.label,theme:n.theme,lv:{}};
    for(const d of [1,2,3]){ const F={}; for(let s=1;s<=N;s++){ let q; try{q=Engine.build(id,d,s,prof);}catch(e){} if(!q||Engine.horsCO(st,id,q)) continue;
        const k=q.ctx||"(sans ctx)", f=F[k]=F[k]||{n:0,fig:0,q:""}; f.n++; if(q.fig) f.fig++; if(!f.q) f.q=String(q.q||"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").slice(0,140); }
      if(Object.keys(F).length) row.lv[d]=F; }
    res.push(row); }
  out.push(JSON.stringify({classe:CL,n:N,res}));
}catch(e){out.push("EXC "+e.stack)}
document.getElementById("out").textContent=out.join("\n");
</script>"""


def head():
    for l in (R / "tests" / "france.html").read_text(encoding="utf-8").split("\n"):
        if l.count("<script src=") > 50:
            return l
    raise SystemExit("en-tête de scripts introuvable dans tests/france.html")


def sonde(cl, n):
    PAGE.write_text('<!doctype html><meta charset="utf-8"><body><main id="app"></main>\n<script>window.MathJax={typesetPromise:()=>Promise.resolve()};'
                    'try{localStorage.clear()}catch(e){}</script>\n' + head() + JS, encoding="utf-8")
    r = subprocess.run(["timeout", "-k", "5", "900", "nice", "chromium", "--headless", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=800000",
                        "--dump-dom", f"file://{PAGE}#classe={cl}&n={n}"], capture_output=True, text=True)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    txt = html.unescape(m.group(1)) if m else ""
    j = next((l for l in txt.split("\n") if l.startswith("{")), None)
    if not j:
        raise SystemExit(f"{cl} : sonde sans résultat\n{txt[:2000]}")
    return json.loads(j)


# Grandeurs et mesures SANS géométrie (conversions, durées, grandeurs quotients) : figure non attendue.
GM_SANS_GEO = {"gquot", "p8conv", "uaire", "ulong", "utemps", "uvol", "vitesse", "ucomp"}
geo = lambda row: (row["theme"] == "es" and row["id"] not in ANA) or (row["theme"] == "gm" and row["id"] not in GM_SANS_GEO)

# 11.12 (/contenu figures 3e–4e) : géométrie ANALYTIQUE et vecteurs (grille, règles par type : « figure là où elle aide », pas la règle
# N1 = tout sur la figure de la géométrie). Comptées à part ; N3 avec figure toujours à revoir. SANS_UTILE : formes N1–N2 jugées
# sans figure utile (paramètre inconnu : rien à dessiner ; équation à décoder ; la figure donnerait la réponse ; dessin non
# fidèle) — jugement de l'agent, soumis à l'enseignant (tools/archive/contenu_figures3e4e_11-12.md, « À décider »).
ANA = {"vect3d", "colin", "droite3d", "plans", "posrel", "pscal3d", "distances", "sphere", "pvect", "translin", "bases"}
SANS_UTILE = {
    "vect3d": {"chasles": "vecteurs sans point de départ", "norme-inconnue": "composante inconnue"},
    "droite3d": {"parametre-direction": "direction inconnue"},
    "plans": {"point-st": "plan paramétrique (traces = calcul)", "param-appartenance": "plan paramétrique", "point-plan-m": "point inconnu",
              "trace-axe": "la figure donnerait la réponse", "trace-plan": "la figure donnerait la réponse"},
    "posrel": {"droite-plan": "triangle des traces trompeur (intersection souvent hors du triangle)", "parallele-m": "paramètre inconnu",
               "plans-paralleles": "paramètre inconnu", "secantes-m": "paramètre inconnu", "droite-contenue": "paramètre inconnu",
               "deux-plans": "deux plans : figure illisible", "position-droites": "la figure donnerait la réponse"},
    "pscal3d": {"orthogonal-m": "paramètre inconnu", "rectangle-m": "paramètre inconnu"},
    "distances": {"plans-paralleles": "deux plans : figure illisible"},
    "sphere": {"sphere-centre": "la figure donnerait la réponse", "sphere-developpee": "équation à décoder", "plan-normal": "la figure donnerait la réponse (d)",
               "cercle-section": "équation à décoder"},
    "translin": {"image-point": "matrice quelconque (calcul)", "antecedent": "matrice quelconque (calcul)", "aire-image": "aire et déterminant",
                 "composition": "produit de matrices", "colonnes": "images de la base : la figure montrerait la construction (méthode) — à confirmer"},
    "bases": {"liee-plan": "paramètre inconnu", "sous-espace": "ensembles", "dimension": "rang", "composantes-espace": "système 3 × 3",
              "combinaison-coplanaire": "système 3 × 3", "liee-espace": "paramètre inconnu", "changement-base": "deux bases : figure illisible"},
}


def analyse(D):
    lignes, trous, n3fig, es_ok, es_tot, gm_manq = [], [], [], 0, 0, []
    ana_manq, ana_su, ana_fig = [], [], [0, 0]
    for row in D["res"]:
        th, lv = row["theme"], row["lv"]
        sans = {d: [k for k, f in lv.get(str(d), {}).items() if f["fig"] == 0] for d in (1, 2)}
        avec3 = [k for k, f in lv.get("3", {}).items() if f["fig"] > 0]
        tot = {d: len(lv.get(str(d), {})) for d in (1, 2, 3)}
        cnt = lambda d: f"{tot[d] - len(sans[d])}/{tot[d]}" if d < 3 else f"{len(avec3)}/{tot[3]}"
        if geo(row):
            es_tot += 1
            if not sans[1] and not sans[2]:
                es_ok += 1
            for d in (1, 2):
                trous += [(row["id"], d, k, lv[str(d)][k]["q"]) for k in sans[d]]
            n3fig += [(row["id"], k) for k in avec3]
        elif row["id"] in ANA:  # 11.12 : analytique, figure là où elle aide
            su = SANS_UTILE.get(row["id"], {})
            for d in (1, 2):
                for k in sans[d]:
                    (ana_su if k in su else ana_manq).append((row["id"], d, k, su.get(k) or lv[str(d)][k]["q"]))
                ana_fig[0] += tot[d] - len(sans[d]); ana_fig[1] += tot[d]
            n3fig += [(row["id"], k) for k in avec3]
        elif th == "gm":  # conversions, durées, grandeurs quotients : indicatif
            for d in (1, 2):
                gm_manq += [(row["id"], d, k, lv[str(d)][k]["q"]) for k in sans[d]]
        lignes.append(f"| {row['id']} — {row['label']} | {th} | {cnt(1)} | {cnt(2)} | {cnt(3)} |")
    return lignes, trous, n3fig, es_ok, es_tot, gm_manq, ana_manq, ana_su, ana_fig


def main():
    a = sys.argv[1:]
    n = 12
    if "--n" in a:
        i = a.index("--n"); n = int(a[i + 1]); del a[i:i + 2]
    OUT.mkdir(parents=True, exist_ok=True)
    for cl in a or ["CH11"]:
        D = sonde(cl, n)
        lignes, trous, n3fig, es_ok, es_tot, gm_manq, ana_manq, ana_su, ana_fig = analyse(D)
        synth = f"{cl} : géométrie (espace + mesures géométriques) {es_ok}/{es_tot} notions avec figure à toutes les formes N1–N2 ; {len(trous)} formes N1–N2 sans figure ; " \
                f"{len(n3fig)} formes N3 avec figure (à revoir) ; mesures (gm) : {len(gm_manq)} formes N1–N2 sans figure (à juger)" + \
                (f" ; analytique : {ana_fig[0]}/{ana_fig[1]} formes N1–N2 avec figure, {len(ana_su)} sans figure utile, {len(ana_manq)} à juger" if ana_fig[1] else "")
        md = [f"# Couverture des figures — {cl} (tools/figures_couv.py, {n} tirages par niveau)", "",
              "Règle (grille, 11.12) : N1 figure + toutes les données dessus ; N2 figure, données éventuellement dans le texte ; N3 sans figure.", "",
              f"**{synth}**", "",
              "| notion | thème | N1 formes avec figure | N2 | N3 avec figure (à éviter en géométrie) |", "|---|---|---|---|---|"] + lignes
        md += ["", "## Géométrie : formes N1–N2 sans figure (trous)"] + [f"- {i} N{d} « {k} » : {q}" for i, d, k, q in trous]
        md += ["", "## Géométrie : formes N3 avec figure (à revoir : la figure peut passer au N2)"] + [f"- {i} « {k} »" for i, k in n3fig]
        if ana_fig[1]:
            md += ["", "## Analytique et vecteurs : formes N1–N2 sans figure, à juger (figure là où elle aide)"] + [f"- {i} N{d} « {k} » : {q}" for i, d, k, q in ana_manq]
            md += ["", "## Analytique et vecteurs : formes N1–N2 sans figure utile (SANS_UTILE, à confirmer)"] + [f"- {i} N{d} « {k} » : {q}" for i, d, k, q in ana_su]
        md += ["", "## Mesures : formes N1–N2 sans figure (à juger : une conversion n'en a pas besoin)"] + [f"- {i} N{d} « {k} » : {q}" for i, d, k, q in gm_manq]
        (OUT / f"{cl}.md").write_text("\n".join(md) + "\n", encoding="utf-8")
        (OUT / f"{cl}.json").write_text(json.dumps({"classe": cl, "es_ok": es_ok, "es_tot": es_tot, "trous": len(trous), "n3fig": len(n3fig),
                                                    "gm_sans": len(gm_manq), "ana_fig": ana_fig, "ana_sans_utile": len(ana_su), "ana_a_juger": len(ana_manq)}, ensure_ascii=False), encoding="utf-8")
        print(synth)


if __name__ == "__main__":
    main()
