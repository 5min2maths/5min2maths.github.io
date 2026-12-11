#!/usr/bin/env python3
"""Sonde de DIFFICULTÉ (10.12.2026) : applique la grille de tools/grille_difficulte.md aux questions réellement tirées.

Usage : python3 tools/difficulte.py CH11 [--n 20]      (classes : CH9 CH10 CH11 CH12 … CH15, FR6 … FR12)
→ suivi/difficulte/<classe>.md : pour chaque notion DE L'ANNÉE et chaque niveau 1–3, niveau estimé par la grille
  (calcul, consigne, de tête ou sur papier) sur n tirages, accord avec le niveau déclaré, questions hors grille.

Sonde v2 (11.12, /entretien) — faux signaux de la v1 corrigés :
  (a) consigne = l'énoncé seul : les propositions d'un QCM (tout ce qui suit « 1) » quand « 2) » suit) ne comptent pas ;
  (b) les formules de réponse (« Réponds x ; y », « séparées par », « Tape le numéro… », « Arrondis… », parenthèses de
      format) sont retirées ; une formule mathématique compte pour un mot ;
  (c) « de tête » = petits nombres et peu d'opérations : entier ≤ 100 ou rond (2'000, 3'600), décimal à ≤ 2 chiffres
      significatifs (0,5 ; 2,5 ; 0,25), fraction à termes ≤ 12 → de tête ; décimal à 3–4 chiffres → moins sympathique ;
      ≥ 5 chiffres significatifs ou grand entier non rond → papier. Nombres lus dans l'énoncé ET dans les résultats du guide ;
  (d) les formules sont lues : opérations comptées (+ − × ÷ : /, fraction, racine, puissance, produit implicite), dans
      l'énoncé et dans le corrigé (travail écrit = opérations du corrigé).
Trois axes de la grille, chacun noté 1–3 :
  calcul   : 3 si ≥ 12 opérations au corrigé ou ≥ 4 étapes de guide ; 2 si ≥ 5 opérations, 3 étapes, nombres moins
             sympathiques ou contexte (≥ 24 mots) ; 1 sinon ;
  consigne : ≤ 12 mots → 1 ; ≤ 24 → 2 ; au-delà → 3 ;
  de tête  : 3 si nombres « papier » ou ≥ 10 opérations au corrigé ; 1 si nombres de tête et ≤ 3 opérations ; 2 sinon.
  Niveau estimé = médiane des trois axes ; consigne courte (calcul nu, ≤ 12 mots) : le plus haut de calcul et de tête.
  Problème inverse (« Pour quelle valeur… », « était », « de départ », « tel que », « est solution »…) : un cran de plus.
Étalonnage (11.12) : 146 questions lues (graine 1, 9e : 1 notion sur 3 ; 10e : 1 sur 3 ; 11e : toutes, N1–N3) et
  jugées selon la grille, à la main : accord exact sonde / lecture 67 % (v1 : 45 %), écart d'au plus un niveau 99 %.
  La sonde tasse vers le milieu (N1 lus 1 → estimés 1 dans 64 % des cas ; N3 lus 3 → estimés 3 dans 62 %).
  Lecture seule (même échantillon) : niveau déclaré conforme à la grille en 9e N1 13/17, N2 10/17, N3 3/16 ;
  10e 10/12, 4/12, 7/12 ; 11e 17/20, 16/20, 13/20. Le juge final reste l'enseignant (planches de contrôle).
  Relancer l'étalonnage : --echantillon 1 → suivi/difficulte/<classe>_echantillon.md (axes et corrigé de chaque tirage).
NOTION CONFORME (critère lu par tools/must.py) : sur n tirages par niveau,
  1. les niveaux montent : moyenne estimée N1 ≤ N2 ≤ N3 (tolérance 0,1) et N3 − N1 ≥ 0,5 ;
  2. la majorité des tirages (tous niveaux) est dans la bonne bande (niveau estimé = niveau déclaré), ≥ 50 % ;
     une notion parfaitement étiquetée y serait vers 65 % (précision de la sonde) ;
  3. pas d'inversion grossière : au plus 25 % des N1 estimés 3, au plus 25 % des N3 estimés 1.
Indicateurs relevés (non décisifs) : méthode imposée par la consigne, contexte, N3 faisable de tête.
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
const P=new URLSearchParams(location.hash.slice(1)), CL=P.get("classe")||"CH11", N=+(P.get("n")||20), ECH=+(P.get("ech")||0);
const sys=CL.slice(0,2), g=+CL.slice(2).replace(/MA[12]$/,""), prof={system:sys,grade:g,track:sys==="FR"?(g>=10?"lycee":"college"):"college"}; if(/MA[12]$/.test(CL)) prof.niv=CL.slice(-3); /* 11.12 : CH14MA1, CH15MA2… */
/* Sonde v2 (11.12, /entretien) : consigne = énoncé seul ; formules lues ; « de tête » = petits nombres et peu d'opérations. */
const MATH=/\\\(([\s\S]*?)\\\)/g;
function enonce(q){
  let h=String(q.q||"")+" "+(q.parts||[]).map(p=>p.label||"").join(" ");
  /* (a) propositions d'un QCM : tout ce qui suit « 1) » quand « 2) » suit aussi */
  const k=h.search(/(<br>|\s|^)\s*(<b>)?\s*\(?1\)\s*(<\/b>)?/);
  if(k>=0&&/(<b>)?\s*\(?2\)/.test(h.slice(k+3))) h=h.slice(0,k);
  return h;
}
const FORMAT=/(Tape le numéro|Tape la lettre|Réponds|séparée?s? par|Arrondis|Donne (la|ta) réponse|Écris (ta|la) réponse sous|au format|sous la forme «|Écris par exemple|Choisis la réponse|∅ ou « aucune »)/i;
function texte(h){
  /* (b) formules de réponse : phrases et parenthèses de format hors des formules */
  const parts=[]; let last=0, m; MATH.lastIndex=0;
  while((m=MATH.exec(h))){ parts.push(h.slice(last,m.index)); parts.push(" ⟨f⟩ "); last=m.index+m[0].length; }
  parts.push(h.slice(last));
  let t=parts.join("").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ");
  t=t.replace(/\([^()]*\)/g,(x)=>FORMAT.test(x)||/«|»/.test(x)?" ":x);
  t=t.split(/(?<=[.?!:])\s+/).filter(s=>!FORMAT.test(s)).join(" ");
  return t.trim();
}
const wcount=(t)=>t.split(" ").filter(w=>w==="⟨f⟩"||/[a-zA-Zéèàùâêîôûç]/.test(w)).length;
function formules(h){ const F=[]; let m; MATH.lastIndex=0; while((m=MATH.exec(h))) F.push(m[1]); return F; }
/* (d) opérations d'une formule : + − × · ÷ : / fraction racine puissance, multiplication implicite nombre·lettre ou parenthèses */
function nops(f){
  const s=f.replace(/\\(left|right|,|;|!|quad|qquad|text\{[^}]*\}|mathrm\{[^}]*\})/g," ").replace(/\{,\}/g,",");
  const bin=(s.match(/(?<=[\w)}\]²³])\s*(\+|-|−|\\times|\\cdot|·|×|\\div|÷|:|\/)\s*(?=[\w(\\{])/g)||[]).length;
  const fr=(s.match(/\\frac|\\dfrac|\\sqrt/g)||[]).length, pw=(s.match(/\^|²|³/g)||[]).length;
  const imp=(s.match(/\d\s*[a-z(]|\)\s*\(/g)||[]).length;
  return bin+fr+pw+imp;
}
/* nombres : niveau 1 = de tête (entier ≤ 100, rond ≤ 10'000, décimal ≤ 2 chiffres significatifs, fraction à termes ≤ 12) ;
   3 = papier (≥ 4 chiffres significatifs, grand entier non rond) ; 2 sinon. (c) : 0,5 · 8 se fait de tête. */
function nivNombre(x){
  const s=String(x).replace(/^-/,"").replace(/'/g,"");
  if(!/^\d+([.,]\d+)?$/.test(s)) return 1;
  const [e,d]=s.split(/[.,]/), sig=(e.replace(/^0+/,"")+(d||"")).replace(/^0+/,"").replace(/0+$/,"").length;
  if(!d){ const n=+e; if(n<=100) return 1; if(sig<=1||(sig<=2&&n<=10000)) return 1; return sig<=2||n<=1000?2:3; }
  return sig<=2?1:sig<=4?2:3; /* décimal à 3–4 chiffres (11,29 ; 170,4) : moins sympathique, pas forcément sur papier */
}
function nombres(h,q){
  const v=[]; const src=h.replace(/\{,\}/g,",").replace(/\\text\{'\}|\\,|'/g,"");
  (src.match(/\d+(,\d+)?/g)||[]).forEach(x=>v.push(x));
  const g=(q.guide||[]).concat(...(q.parts||[]).map(p=>p.guide||[]));
  g.forEach(s=>{const sp=s.spec||{}; if(typeof sp.value==="number"&&isFinite(sp.value)) v.push(String(Math.round(sp.value*1e6)/1e6)); (sp.values||[]).forEach(y=>typeof y==="number"&&v.push(String(Math.round(y*1e6)/1e6)));});
  let fr=0; (h.match(/\\d?frac\{(\d+)\}\{(\d+)\}/g)||[]).forEach(f=>{const m=f.match(/\{(\d+)\}\{(\d+)\}/); fr=Math.max(fr,(+m[1]<=12&&+m[2]<=12)?1:2);});
  return {niv:Math.max(1,fr,...v.map(nivNombre)),n:v.length};
}
const INV=/Pour quelles? valeurs?|[Qq]uel(le)? était|de départ|avant \?|tel(le)?s? que|a la solution|est solution|[Rr]etrouve/;
const med=(a,b,c)=>a+b+c-Math.max(a,b,c)-Math.min(a,b,c);
function feat(q){
  const h=enonce(q), t=texte(h), words=wcount(t), F=formules(h);
  const ops=F.reduce((s,f)=>s+nops(f),0), opsMax=F.reduce((s,f)=>Math.max(s,nops(f)),0);
  const parts=(q.parts||[]).length;
  const steps=(q.guide&&q.guide.length)||(parts?q.parts.reduce((s,p)=>s+((p.guide&&p.guide.length)||1),0):0)||((splitSol(q.sol||"")||[]).length)||1;
  const N=nombres(h,q), ctx=words>=20, FS=formules(String(q.sol||"")), opsS=FS.reduce((s,f)=>s+nops(f),0), eqS=FS.reduce((s,f)=>s+(f.match(/=|\\iff|\\Rightarrow/g)||[]).length,0);
  const method=/avec (la formule|une identité|le théorème|la propriété)|en utilisant|utilise (la|le|une)|en mettant en évidence/i.test(t);
  /* trois axes de la grille, chacun 1–3 (seuils étalonnés le 11.12 sur 146 questions lues, voir l'en-tête) */
  const work=opsS, inv=INV.test(t);
  const aCalc=(work>=12||steps>=4)?3:(work>=5||steps>=3||N.niv>=2||words>=24)?2:1;
  const aCons=words<=12?1:words<=24?2:3;
  const aTete=(N.niv>=3||work>=10)?3:(N.niv===1&&work<=3)?1:2;
  /* consigne courte (calcul nu) : l'axe consigne ne dit rien, on prend le plus haut des deux autres ; sinon la médiane des trois */
  let est=words<=12?Math.max(aCalc,aTete):med(aCalc,aCons,aTete);
  if(inv) est=Math.min(3,est+1); /* problème inverse : un cran de plus */
  return {est,aCalc,aCons,aTete,inv,words,steps,ops,opsMax,opsS,eqS,nb:N.niv,tete:aTete===1,ctx,method,t};
}
const out=[];
try{
  const st=Engine.newState(Object.assign({minutes:5},prof)); Engine.autoInit(st);
  const ids=Object.keys(st.notions).filter(id=>GEN[id]&&(()=>{const pl=placeOf(NOTIONS.find(n=>n.id===id),prof);return pl&&pl[0]===g;})());
  const res=[];
  for(const id of ids){ const n=NOTIONS.find(x=>x.id===id), row={id,label:n.label,lv:{}};
    for(const d of [1,2,3]){ const F=[]; for(let s=1;s<=N;s++){ let q; try{q=Engine.build(id,d,s,prof);}catch(e){} if(q&&!Engine.horsCO(st,id,q)) F.push(Object.assign(feat(q),ECH?{sol:String(q.sol||"").replace(/<[^>]*>/g," ").slice(0,200),seed:s}:{})); } /* 11.12 : formes hors programme de la classe (jamais servies) écartées */
      if(!F.length) continue;
      const acc=F.filter(f=>f.est===d).length/F.length, hors=F.filter(f=>f.est!==d);
      row.lv[d]={acc,mw:F.reduce((a,f)=>a+f.words,0)/F.length,ms:F.reduce((a,f)=>a+f.steps,0)/F.length,tete:F.filter(f=>f.tete).length/F.length,
        meth:F.filter(f=>f.method).length/F.length,est:[1,2,3].map(k=>F.filter(f=>f.est===k).length),ex:hors.slice(0,2).map(f=>"[estimé "+f.est+" : calcul "+f.aCalc+", consigne "+f.aCons+", tête "+f.aTete+"] "+f.t.slice(0,220)),
        ech:ECH?F.slice(0,ECH):undefined}; }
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
    ech = int(a[a.index("--echantillon") + 1]) if "--echantillon" in a else 0
    PAGE.write_text('<!doctype html><meta charset="utf-8"><body><main id="app"></main>\n<script>window.MathJax={typesetPromise:()=>Promise.resolve()};'
                    'try{localStorage.clear()}catch(e){}</script>\n' + head() + JS, encoding="utf-8")
    r = subprocess.run(["timeout", "-k", "5", "900", "nice", "chromium", "--headless", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=800000",
                        "--dump-dom", f"file://{PAGE}#classe={cl}&n={n}&ech={ech}"], capture_output=True, text=True)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    txt = html.unescape(m.group(1)) if m else ""
    line = next((l for l in txt.split("\n") if l.startswith("{")), None)
    if not line:
        raise SystemExit("sonde en échec : " + txt[:500])
    D = json.loads(line)
    if ech:
        (R / "suivi" / "difficulte").mkdir(parents=True, exist_ok=True)
        (R / "suivi" / "difficulte" / f"{cl}_echantillon.json").write_text(line, encoding="utf-8")
    L = [f"# Difficulté selon la grille — {cl} ({n} tirages par niveau)", "",
         "Grille : tools/grille_difficulte.md. Accord = part des tirages dont le niveau estimé par la grille égale le niveau déclaré.",
         "Estimation heuristique : à confirmer en lisant les exemples (le juge reste l'enseignant).", "",
         "| notion | accord N1 / N2 / N3 | niveau estimé moyen N1 / N2 / N3 | de tête N1 / N3 | mots N1 / N3 | étapes N1 / N3 | verdict |", "|---|---|---|---|---|---|---|"]
    det = []
    for r_ in sorted(D["res"], key=lambda x: sum(x["lv"].get(str(d), {}).get("acc", 1) for d in (1, 2, 3))):
        v = {int(k): x for k, x in r_["lv"].items()}
        g = lambda d, k, f="{:.0%}": f.format(v[d][k]) if d in v else "–"
        moy = {d: sum((k + 1) * c for k, c in enumerate(v[d]["est"])) / max(1, sum(v[d]["est"])) for d in v}  # 11.12 : progression des niveaux
        sig = []
        if 1 in v and v[1]["est"][2] / max(1, sum(v[1]["est"])) > 0.25: sig.append("N1 souvent estimé 3")
        if 3 in v and v[3]["est"][0] / max(1, sum(v[3]["est"])) > 0.25: sig.append("N3 souvent estimé 1")
        if 3 in v and v[3]["tete"] > 0.6: sig.append("N3 faisable de tête")
        ds = sorted(moy)
        monte = len(ds) < 2 or (moy[ds[-1]] - moy[ds[0]] >= 0.5 and all(moy[x] <= moy[y] + 0.1 for x, y in zip(ds, ds[1:])))
        if not monte: sig.append("niveaux qui ne montent pas")
        tot = sum(sum(v[d]["est"]) for d in v)
        bande = sum(v[d]["est"][d - 1] for d in v) / max(1, tot)
        if bande < 0.5: sig.append(f"bonne bande {bande:.0%}")
        conf = monte and bande >= 0.5 and not any(s_.startswith(("N1 souvent", "N3 souvent")) for s_ in sig)
        r_["conf"], r_["monte"], r_["bande"] = conf, monte, bande
        L.append(f"| {r_['id']} — {r_['label']} | {g(1,'acc')} / {g(2,'acc')} / {g(3,'acc')} | {' / '.join(f'{moy[d]:.1f}'.replace('.', ',') if d in moy else '–' for d in (1, 2, 3))} | {g(1,'tete')} / {g(3,'tete')} | "
                 f"{g(1,'mw','{:.0f}')} / {g(3,'mw','{:.0f}')} | {g(1,'ms','{:.1f}')} / {g(3,'ms','{:.1f}')} | {'conforme' if conf else 'à revoir'}{' : ' if sig else ''}{', '.join(sig)} |")
        if not conf:
            det.append(f"\n## {r_['id']} — {', '.join(sig)}")
            for d in (1, 2, 3):
                if d in v and v[d]["ex"]:
                    det += [f"- N{d} : {e}" for e in v[d]["ex"]]
    nconf = sum(1 for x in D["res"] if x.get("conf"))
    acc = {d: [x["lv"][str(d)]["acc"] for x in D["res"] if str(d) in x["lv"]] for d in (1, 2, 3)}
    L.insert(5, f"**{nconf} notions conformes sur {len(D['res'])}** (notions de l'année seulement ; critère dans l'en-tête de tools/difficulte.py). "
             "Accord moyen N1 / N2 / N3 : " + " / ".join(f"{sum(a) / max(1, len(a)):.0%}" for a in acc.values())
             + f" ; niveaux qui montent : {sum(1 for x in D['res'] if x.get('monte'))} / {len(D['res'])}"
             + f" ; tirages dans la bonne bande ≥ 50 % : {sum(1 for x in D['res'] if x.get('bande', 0) >= 0.5)} / {len(D['res'])}.\n")
    out = R / "suivi" / "difficulte" / f"{cl}.md"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(L + ["", "# Exemples hors grille (au plus 2 par niveau)"] + det) + "\n", encoding="utf-8")
    if ech:  # étalonnage : questions lues une à une, avec les trois axes estimés
        E = [f"# Échantillon d'étalonnage — {cl} ({ech} tirage(s) par notion et par niveau)", "",
             "Format : notion · niveau déclaré → estimé (calcul / consigne / de tête) · mots, étapes, opérations max, niveau des nombres.", ""]
        for r_ in D["res"]:
            for d, x in sorted(r_["lv"].items()):
                for f in x.get("ech") or []:
                    E.append(f"- **{r_['id']} N{d} → {f['est']}** ({f['aCalc']}/{f['aCons']}/{f['aTete']}) · {f['words']} mots, {f['steps']} ét., "
                             f"{f['opsMax']} op., nombres {f['nb']} — {f['t'][:260]} ‖ corrigé : {f['sol'][:160]}")
        (out.parent / f"{cl}_echantillon.md").write_text("\n".join(E) + "\n", encoding="utf-8")
    print(f"{cl} : {nconf} notions conformes sur {len(D['res'])} → {out}")


if __name__ == "__main__":
    main()
