#!/usr/bin/env python3
"""Attributs de difficulté par forme et RÈGLE EXÉCUTABLE de la grille N1–N3 (12.12, /contenu, audit de difficulté de la 11e ;
demande de l'enseignant : « noter pour chaque forme les attributs qui fondent le verdict, pour rendre la grille exécutable »).

Registre : tools/diff_attr.json (hors de l'app : rien dans le paquet, aucun poids). Clé « classe|notion|ctx » ; valeurs :
  niv      : niveau(x) déclaré(s) où la forme est servie (liste, ex. [2, 3] si la même étiquette sert à deux niveaux) ;
  donnees  : "figure" (tout sur la figure) | "texte" (données directes dans l'énoncé) | "a_chercher" (à extraire d'un
             texte à contexte, à déduire, ou sans figure en géométrie : croquis) ;
  methode  : "donnee" (la consigne dit quoi faire : « développe », « avec la formule », « convertis ») | "a_trouver" ;
  etapes   : nombre d'étapes de raisonnement (étapes du pas à pas, sans l'étape « plan ») ;
  calcul   : "tete" | "papier" ;
  qcm      : true si choix multiple ;
  inverse  : true si problème inverse (trouver la donnée de départ, la valeur qui…) ;
  nombres  : "simples" | "moins_sympa" (fractions, décimaux, racines, coefficient sous une puissance… ; 12.12, renseigné
             à la lecture, PAS utilisé par la règle : retouche R1 refusée par l'enseignant le 12.12) ;
  piege    : true si piège classique (signe, facteur qui ne s'annule pas…) ; jamais N1 (R8, 12.12) ;
  par_niv  : {"1": {...}, "3": {...}} attributs propres à un niveau quand la même étiquette (ctx) sert à plusieurs niveaux
             avec des énoncés différents (TECH partagé) ; ils remplacent les attributs de base pour ce niveau ;
  source   : "auto" (pré-rempli par ce script à partir des tirages) | "lu" (attributs corrigés à la lecture, à garder) ;
  note     : remarque libre (verdict de l'audit).
Conventions de lecture (12.12, 691 formes de 11e lues) : « étapes » = règles ou techniques du chapitre enchaînées (la
conclusion — produit nul, réduction finale, fraction — ne compte pas ; une même vérification répétée compte une fois) ;
méthode « donnee » = dite par la consigne OU seule méthode du chapitre (formule du discriminant, favorables / possibles,
principe multiplicatif) ; données « a_chercher » = quantité intermédiaire à construire, tableau à lire, ou géométrie SANS
figure (croquis) ; une traduction mot à mot d'une phrase courte reste « texte ».
Les entrées « lu » ne sont jamais écrasées par --maj.

Règle (tools/grille_difficulte.md, section « Règle exécutable ») — niveau(attributs) :
  N3 si etapes ≥ 3, ou etapes ≥ 2 avec (inverse, ou donnees = a_chercher et methode = a_trouver, ou géométrie sans
     figure — notion de GEO et donnees = a_chercher : R6, enseignant 12.12) ;
  N1 si etapes ≤ 1, donnees ≠ a_chercher, calcul = tete et methode = donnee (R7, enseignant 12.12 : plus d'exception
     « ou données sur la figure ») ;
  N2 sinon. Garde-fous : un QCM n'est jamais N3 (→ 2) ; donnees = figure n'est jamais N3 (→ 2) ; un piège classique
  (piege = true) n'est jamais N1 (→ 2 ; R8, enseignant 12.12). R1 (nombres) et R5 (géométrie, données dans le texte)
  refusées le 12.12 ; R9 (enchaînement non guidé) non tranchée.

Usage : python3 tools/diff_attr.py CH11 --maj   → tire les formes (Chromium sans interface), complète le registre (entrées
                                                  « auto » refaites, « lu » gardées), puis --verif
        python3 tools/diff_attr.py CH11 --verif → formes servies sans attributs, formes dont le niveau déclaré diffère de la
                                                  règle ; code 0 (non bloquant) sauf --strict (code 1 s'il manque des attributs)
        python3 tools/diff_attr.py CH11 --controle → contrôle de la suite complète (12.12, tools/run_tests.sh) : une ligne
                                                  « ok … » ou « ÉCHEC … » ; ÉCHEC seulement pour une forme de la classe SANS
                                                  attributs ou NOUVELLEMENT divergente (absente de tools/diff_attr_connues.txt,
                                                  divergences lues et expliquées : tools/archive/contenu_attributs11_12-12.md).
                                                  Après un déplacement voulu ou de nouveaux attributs : --maj, lire, puis
                                                  --connues pour réécrire la liste (et dire pourquoi dans le commit).
"""
import html, json, re, subprocess, sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent
REG = R / "tools" / "diff_attr.json"
PAGE = R / "tests" / "_diff_attr.html"
CONNUES = R / "tools" / "diff_attr_connues.txt"

JS = r"""
<pre id="out">démarré</pre>
<script>window.onerror=(m,u,l)=>{document.getElementById("out").textContent+=" ERR "+m+" l."+l};
const CL="%CL%", sys=CL.slice(0,2), g=+CL.slice(2), prof={system:sys,grade:g,track:sys==="FR"?(g>=10?"lycee":"college"):"college"};
const strip=(h)=>String(h||"").replace(/<svg[\s\S]*?<\/svg>/g," ").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();
const sigD=(v)=>{ if(typeof v!=="number"||!isFinite(v)) return 0; const s=String(Math.round(Math.abs(v)*1e6)/1e6).replace(".","").replace(/^0+/,"").replace(/0+$/,""); return s.length; };
const out={};
try{
  const st=Engine.newState(Object.assign({minutes:5},prof)); Engine.autoInit(st);
  const ids=Object.keys(st.notions).filter(id=>GEN[id]&&(()=>{const pl=placeOf(NOTIONS.find(n=>n.id===id),prof);return pl&&pl[0]===g;})());
  for(const id of ids) for(const d of [1,2,3]) for(let s=1;s<=120;s++){ let q; try{q=Engine.build(id,d,s,prof);}catch(e){continue;} if(!q||Engine.horsCO(st,id,q)) continue;
    const k=id+"|"+(q.ctx||"?"), t=strip(q.q), words=t.replace(/\\\(.*?\\\)/g," X ").split(" ").filter(w=>/[a-zà-ÿ]{2,}/i.test(w)).length;
    const gs=(q.guide||[]).filter(x=>!/^Plan\b/.test(strip(x.ask))).length, sp=q.spec||{};
    const o=out[k]=out[k]||{niv:[],n:0,fig:0,qcm:0,words:0,gs:0,sig:0,meth:0,inv:0}; o.inv+=/Pour quelles? valeurs?|[Qq]uel(le)? (était|doit|faut)|de départ|tel(le)?s? que|[Rr]etrouve|faut-il/.test(t)?1:0;
    if(!o.niv.includes(d)) o.niv.push(d); o.n++; o.fig+=q.fig?1:0; o.qcm+=(q.choix||sp.kind==="choice")?1:0; o.words+=words; o.gs+=gs;
    o.sig=Math.max(o.sig,sigD(sp.value)); o.meth+=/^(Développe|Factorise|Résous|Réduis|Simplifie|Convertis|Calcule|Écris|Exprime|Complète|Supprime|Dans la formule)|avec (la formule|une identité|le théorème)/i.test(t)?1:0; }
}catch(e){ out.EXC=String(e.stack); }
document.getElementById("out").textContent=JSON.stringify(out);
</script>"""

GEO = {"thales", "thalesrec", "pythrec", "pyth", "pythfig", "angles", "cercthales", "simil", "volcone", "volcomp", "volmanq", "airepyr", "vol", "repere3d",
       "euclide", "exactes", "geocomb", "trigo", "trigexact", "droitesrem"}  # 13.12 : géométrie de 1re Collège (R6)


def regle(a, id_=""):
    """Niveau selon les attributs. Retouches acceptées par l'enseignant le 12.12 : R7 (plus d'exception « ou données sur la
    figure » pour le N1), R6 (géométrie sans figure + deux étapes → N3), R8 (piège classique → au moins N2). R1 et R5 refusées
    (12.12), R9 non tranchée."""
    e, don, met, cal = a["etapes"], a["donnees"], a["methode"], a["calcul"]
    geo_sans_fig = id_ in GEO and don == "a_chercher"  # R6
    if e >= 3 or (e >= 2 and (a.get("inverse") or (don == "a_chercher" and met == "a_trouver") or geo_sans_fig)): n = 3
    elif e <= 1 and don != "a_chercher" and cal == "tete" and met == "donnee": n = 1  # R7
    else: n = 2
    if n == 3 and (a.get("qcm") or don == "figure"): n = 2
    if n == 1 and a.get("piege"): n = 2  # R8
    return n


def auto(cl, k, o):
    id_ = k.split("|")[0]
    n = o["n"] or 1
    fig, qcm, words, gs, meth = o["fig"] / n > 0.5, o["qcm"] / n > 0.5, o["words"] / n, o["gs"] / n, o["meth"] / n > 0.5
    don = "figure" if fig else ("a_chercher" if words >= 22 or (id_ in GEO and not fig and words >= 14) else "texte")
    return {"niv": sorted(o["niv"]), "donnees": don, "methode": "donnee" if meth or qcm else "a_trouver",
            "etapes": max(1, round(gs)), "calcul": "papier" if o["sig"] >= 4 or gs >= 3 else "tete", "qcm": qcm, "inverse": o["inv"] / n > 0.5, "source": "auto"}


def mesure(cl):
    head = next(l for l in (R / "tests" / "france.html").read_text().split("\n") if "../src/curriculum.js" in l)
    PAGE.write_text('<!doctype html><meta charset="utf-8"><body><main id="app"></main>\n<script>window.MathJax={typesetPromise:()=>Promise.resolve()};'
                    'try{localStorage.clear()}catch(e){}</script>\n' + head + JS.replace("%CL%", cl), encoding="utf-8")
    r = subprocess.run(["timeout", "-k", "5", "900", "nice", "chromium", "--headless", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=800000",
                        "--dump-dom", f"file://{PAGE}"], capture_output=True, text=True)
    PAGE.unlink(missing_ok=True)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    if not m or not m.group(1).startswith("{"): sys.exit("ÉCHEC page : " + (m.group(1)[:300] if m else r.stdout[-300:]))
    D = json.loads(html.unescape(m.group(1)))
    if "EXC" in D: sys.exit("ÉCHEC " + D["EXC"][:300])
    return D


def main():
    a = sys.argv[1:]
    if not a or not re.fullmatch(r"(CH|FR)\d{1,2}", a[0]): raise SystemExit(__doc__)
    cl = a[0]
    reg = json.loads(REG.read_text(encoding="utf-8")) if REG.exists() else {}
    D = mesure(cl)
    if "--maj" in a:
        for k, o in D.items():
            key = cl + "|" + k
            if reg.get(key, {}).get("source") == "lu": reg[key]["niv"] = sorted(o["niv"]); continue
            reg[key] = auto(cl, k, o)
        for key in [x for x in reg if x.startswith(cl + "|") and x[len(cl) + 1:] not in D]:  # forme non tirée : supprimée si « auto » ;
            if reg[key].get("source") == "lu": print("  non tirée (attributs « lu » gardés) :", key)  # « lu » gardée (12.12 : une forme
            else: del reg[key]  # rare peut manquer aux 120 tirages — section-rayon perdue au tri du 12.12 ; retirer à la main si supprimée)
        REG.write_text("{\n" + ",\n".join(json.dumps(k, ensure_ascii=False) + ": " + json.dumps(reg[k], ensure_ascii=False) for k in sorted(reg)) + "\n}\n", encoding="utf-8")
    sans = [k for k in D if cl + "|" + k not in reg]
    div = []
    for k, o in D.items():
        x = reg.get(cl + "|" + k)
        if not x: continue
        pn = x.get("par_niv")
        if pn:  # attributs par niveau : chaque niveau servi est contrôlé avec les siens
            for d in sorted(o["niv"]):
                r = regle({**x, **pn.get(str(d), {})}, k.split("|")[0])
                if r != d: div.append((f"{k} (N{d})", [d], r, x["source"]))
            continue
        r = regle(x, k.split("|")[0])
        if r not in o["niv"]: div.append((k, sorted(o["niv"]), r, x["source"]))
    if "--controle" not in a: print(f"{cl} : {len(D)} formes servies, {len(sans)} sans attributs, {len(div)} dont le niveau déclaré diffère de la règle"
          f" ({sum(1 for d in div if d[3] == 'lu')} lues, {sum(1 for d in div if d[3] == 'auto')} pré-remplies)")
    if "--connues" in a:
        autres = [l for l in (CONNUES.read_text(encoding="utf-8").splitlines() if CONNUES.exists() else []) if l and not l.startswith(cl + "|")]
        CONNUES.write_text("\n".join(sorted(autres + [cl + "|" + d[0] for d in div])) + "\n", encoding="utf-8")
    if "--controle" in a:
        con = set(CONNUES.read_text(encoding="utf-8").split("\n")) if CONNUES.exists() else set()
        nouv = [d[0] for d in div if cl + "|" + d[0] not in con]
        if sans or nouv:
            print("ÉCHEC " + cl + " : " + "; ".join(([f"{len(sans)} forme(s) sans attributs ({', '.join(sorted(sans)[:5])})"] if sans else [])
                  + ([f"{len(nouv)} nouvelle(s) divergence(s) avec la règle ({', '.join(sorted(nouv)[:5])})"] if nouv else []))
                  + " — lire la forme, attributs dans tools/diff_attr.json (source lu), puis --connues si la divergence est voulue")
        else:
            print(f"ok {cl} : {len(D)} formes avec attributs, {len(div)} divergences connues")
        return
    for k in sans[:20]: print("  sans attributs :", k)
    if "--detail" in a:
        for k, niv, r, s in sorted(div): print(f"  {k} : déclaré {niv}, règle N{r} ({s})")
    if "--strict" in a and sans: sys.exit(1)


if __name__ == "__main__":
    main()
