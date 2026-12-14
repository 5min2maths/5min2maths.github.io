#!/usr/bin/env python3
"""Indicateurs de ROBUSTESSE de Pépite² (14.12.2026, demande de l'enseignant : « un indicateur de robustesse de l'app »).

LIMITE (à lire d'abord) : ces indicateurs ne voient QUE ce que les contrôles automatiques et les lecteurs détectent.
Un taux bas ne prouve pas que l'app est juste. Mesuré : erreurs mécaniques (réponse non finie, réponse juste refusée par
le robot, exceptions, écrans bloqués), textes et formules cassés, figures, aides (pièges, indices), signalements des
lecteurs critiques. PAS mesuré : exactitude indépendante des réponses (recalcul indépendant, MUST 4), niveau et difficulté
réels, ambiguïté des énoncés, lisibilité, pédagogie. Les défauts vus par l'enseignant et non par l'indicateur vont dans
suivi/robustesse/trous.md (avec l'idée de contrôle automatique qui les aurait vus).

Deux indicateurs SÉPARÉS par classe du MUST (11e, 10e, 9e, 1re Collège, 2e Collège ; France en une ligne « au mieux ») :

1. TAUX DE DÉFAUTS POUR 1'000 QUESTIONS TIRÉES (pondéré). Chaque source donne un taux pour 1'000 questions de SA mesure ;
   les taux s'additionnent par catégorie, puis taux pondéré = Σ poids × taux :
     réponse fausse 10 (bonne réponse refusée, réponse attendue non finie) · blocage 5 (erreur JS, exception, écran figé
     ou sans issue, pas à pas qui n'aboutit pas, robot bloqué, question répétée) · énoncé cassé 2 (formule ou texte cassé,
     valeur triviale, débordement) · figure fausse 2 · aide inutile 1 (piège vide, en double ou égal à la réponse,
     indice qui contient la réponse) · signalé 1 (remarques GRAVES des lecteurs critiques).
   Sources : robot de la nuit (suivi/robot/dernier.json : problèmes par classe / questions jouées + balayées ; périmé
   après 48 h) ; sonde par tirages (tests/robustesse_sonde.js, page générée tests/_robustesse.html, Chromium sans
   interface ; ne double pas les contrôles du robot) ; lectures critiques (suivi/lectures/AAAA-MM-JJ*.md des 7 derniers
   jours, dernière lecture de chaque chapitre : graves / questions lues, ≈ 7 par notion : 2 par niveau + 1 défi).
   Affichés à côté, hors taux (pas de dénominateur) : commentaires non traités (même mécanisme que
   Calendrier/stats_5min2maths.py ; seul le NOMBRE est lu, la clé n'est jamais affichée), réponses approchées non vérifiées
   du robot, tests de la nuit (suivi/tests_nuit/dernier.txt), erreurs JS des testeurs (tools/erreurs.py, 7 jours).
   Source absente ou périmée → « non mesuré », jamais comptée zéro.

2. RÈGLES DE NIVEAU (% conforme, moyenne simple des composantes mesurées ; ne mélange pas « cassé » et « pas au bon niveau ») :
     (1) classement N1–N3 relu à la main, exceptions écrites (tools/must.py, critère 3) ; la sonde de difficulté (suivi/difficulte/) n'est qu'une alerte affichée hors score (14.12 soir) ;
     (2) N1 = automatisme : part des formes de N1 sans marqueur (mêmes critères que tests/difficulte.html, mesurés par la sonde
         sur toutes les classes) ;
     (3) ≥ 3 vrais N3 par notion (tools/must.py, critère 3 ; seulement si les attributs de la classe sont relus) ;
     (4) formes : ≥ 3 au N1, ≥ 4 aux N2–N3 (notion × niveau, formes observées par la sonde) ;
     (5) oui / non au N1 ≤ 1/3 des tirages, par notion (sonde ; heuristique : ctx « oui-non », choix oui / non ou vrai / faux) ;
     (6) solutions non entières par notion × niveau : lu dans suivi/niveaux/non_entieres.json ({"CH11": [conformes, total], …})
         quand le contrôle existera (branche agent/niveaux) ; sinon « non mesuré » ;
     (7) niveau servi = niveau affiché (sonde : q.d = niveau demandé).
   Non mesuré : niveau par rapport au plan d'études (planches de l'enseignant, lectures critiques).

Usage : python3 tools/robustesse.py              mesure complète (sonde comprise, ≈ 30 s) + tableau + historique
        python3 tools/robustesse.py --point      1 à 3 lignes pour le point du jour (lit la dernière mesure, ne relance rien)
        python3 tools/robustesse.py --sans-sonde reprend la dernière sonde enregistrée
        python3 tools/robustesse.py --nuit       mesure complète, sans affichage (fin de tools/tests_nuit.sh)
        options : --n 30 (tirages par notion et niveau), --sans-reseau, --sans-historique
Sorties : suivi/robustesse/derniere.json (dernière mesure), sonde_AAAA-MM-JJ.json, historique.tsv (append-only, une
ligne par jour et par classe : la première mesure complète du jour), trous.md (registre tenu à la main).
"""
import datetime as dt, html, json, re, subprocess, sys, time
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# suivi/ est local (hors dépôt) : depuis un worktree, on lit et écrit celui du dépôt principal
SUIVI = ROOT / "suivi" if (ROOT / "suivi").is_dir() else Path.home() / "Projets" / "5min2maths" / "suivi"
OUT = SUIVI / "robustesse"
POIDS = {"réponse fausse": 10, "blocage": 5, "énoncé cassé": 2, "figure fausse": 2, "aide inutile": 1, "signalé": 1}
CATS = list(POIDS)
# (nom affiché, clé du robot, profil de la sonde, classe des lectures, clé de difficulte/must)
CLASSES = [("11e", ["11e"], ["CH11"], ["11"], ["CH11"]), ("10e", ["10e"], ["CH10"], ["10"], ["CH10"]), ("9e", ["9e"], ["CH9"], ["9"], ["CH9"]),
           ("1re C", ["1re"], ["CH12"], ["12"], ["CH12"]), ("2e C", ["2e"], ["CH13"], ["13"], ["CH13"]),
           ("France", ["Tle"], ["FR9", "FR10", "FR11", "FR12"], ["fr9", "fr10", "fr11", "Tle"], ["FR9", "FR10", "FR11", "FR12"])]
COUVERTURE = "mesuré : erreurs mécaniques, textes, figures, aides, signalements · NON mesuré : exactitude indépendante (MUST 4), niveau/difficulté, ambiguïté des énoncés, lisibilité, pédagogie"


def categorie_robot(t):
    if t.startswith("réponse juste refusée"):
        return "réponse fausse"
    if t.startswith("figure"):
        return "figure fausse"
    if t.startswith(("formule", "texte cassé", "valeur triviale", "dépasse en largeur")):
        return "énoncé cassé"
    return "blocage"  # erreur JavaScript, exception, écran figé / sans issue / sans champ, robot bloqué, question répétée


def age_h(p):
    return (time.time() - p.stat().st_mtime) / 3600


# ---------- sources ----------

def robot():
    f = SUIVI / "robot" / "dernier.json"
    if not f.exists():
        return None
    d = json.loads(f.read_text(encoding="utf-8"))
    date = dt.datetime.fromisoformat(d["date"])
    if (dt.datetime.now() - date).total_seconds() > 48 * 3600:
        return {"date": d["date"][:10], "perime": True}
    par = {}
    for c, s in d["stats"].items():
        par[c] = {"n": s.get("questions", 0) + s.get("balayage", 0), "nonverif": s.get("nonverif", 0), "cats": Counter()}
    for p in d["problemes"]:
        if p["classe"] in par:
            par[p["classe"]]["cats"][categorie_robot(p["type"])] += 1
        elif p["type"] == "robot bloqué":
            par[p["classe"]] = {"n": 0, "nonverif": 0, "cats": Counter(), "bloque": True}
    return {"date": d["date"][:10], "par": par}


def page_sonde():
    s = (ROOT / "build.py").read_text(encoding="utf-8")
    js = eval(re.search(r"JS = (\[.*?\])", s, re.S).group(1))
    p = ROOT / "tests" / "_robustesse.html"
    p.write_text('<!doctype html><meta charset="utf-8"><main id="app" style="display:none"></main><pre id="out">en cours</pre>'
                 '<script>window.MathJax={typesetPromise:()=>Promise.resolve()};try{localStorage.clear()}catch(e){}</script>'
                 + "".join(f'<script src="../src/{f}"></script>' for f in js) + '<script src="robustesse_sonde.js"></script>\n', encoding="utf-8")
    return p


def sonde(relancer=True, n=30):
    OUT.mkdir(parents=True, exist_ok=True)
    der = OUT / "sonde_derniere.json"
    if relancer:
        p = page_sonde()
        try:
            dom = subprocess.run(["nice", "timeout", "-k", "5", "400", "chromium", "--headless", "--disable-gpu", "--no-sandbox",
                                  "--virtual-time-budget=1500000", "--dump-dom", f"file://{p}#n={n}"],
                                 capture_output=True, text=True, timeout=450).stdout
            m = re.findall(r'<pre id="out">(.*?)</pre>', dom, re.S)
            d = json.loads(html.unescape(m[-1]))
            d["date"] = dt.datetime.now().isoformat(timespec="seconds")
            der.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
            (OUT / f"sonde_{dt.date.today()}.json").write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
        except Exception as e:
            print(f"sonde : échec ({e}) ; dernière sonde enregistrée utilisée", file=sys.stderr)
    if not der.exists():
        return None
    d = json.loads(der.read_text(encoding="utf-8"))
    if age_h(der) > 48:
        return {"date": d["date"][:10], "perime": True}
    return d


def lectures(jours=7):
    """Dernière lecture de chaque (classe, chapitre) des 7 derniers jours : graves et questions lues."""
    lim = dt.date.today() - dt.timedelta(days=jours)
    der = {}
    for f in sorted((SUIVI / "lectures").glob("20*.md")):
        try:
            jour = dt.date.fromisoformat(f.name[:10])
        except ValueError:
            continue
        if jour < lim:
            continue
        t = f.read_text(encoding="utf-8").split("\n", 1)[0]
        m = re.search(r"classe (\S+) · (.*?) \((\d+) notions?\).*?dont (\d+) grave", t)  # chapitre = titre (France : sans numéro)
        if not m:
            continue
        der[(m[1], m[2])] = (jour, int(m[3]) * 7, int(m[4]))  # ≈ 7 questions par notion (2 par niveau + 1 défi)
    par = {}
    for (cl, ch), (jour, nq, g) in der.items():
        x = par.setdefault(cl, {"chap": 0, "n": 0, "graves": 0, "date": jour})
        x["chap"] += 1; x["n"] += nq; x["graves"] += g; x["date"] = max(x["date"], jour)
    return par


def classe_commentaire(c):
    c = str(c)
    if "sec. II" in c or "Collège" in c:
        return "1re C" if c.split("·")[-1].strip().startswith("1") else "2e C" if c.split("·")[-1].strip().startswith("2") else None
    for nom in ("11e", "10e", "9e"):
        if nom in c:
            return nom
    if re.search(r"6e|5e|4e|3e|2nde|1re|Tle|France", c):
        return "France"
    return None


def commentaires():
    """Nombre de commentaires non traités par classe (comme Calendrier/stats_5min2maths.py ; la clé n'est jamais affichée)."""
    try:
        import urllib.request
        url = re.search(r'VOTE_ENDPOINT = "([^"]+)"', (ROOT / "src" / "app.js").read_text(encoding="utf-8")).group(1)
        cle = (Path.home() / "Projets" / "5min2maths" / "tools" / ".cle_lecture").read_text().strip()
        with urllib.request.urlopen(url + "?commentaires=" + cle, timeout=20) as r:
            c = json.loads(r.read().decode("utf-8"))
        tf = Path.home() / "Projets" / "5min2maths" / "tools" / "commentaires_traites.txt"
        faits = {l[:19] for l in tf.read_text(encoding="utf-8").splitlines() if l.strip()} if tf.exists() else set()
        nv = [x for x in c if str(x.get("recu", ""))[:19] not in faits]
        return Counter(classe_commentaire(x.get("classe")) or "autre" for x in nv)
    except Exception:
        return None


def erreurs_js():
    """Erreurs JS des testeurs sur 7 jours, appareils de l'auteur exclus (même adresse que tools/erreurs.py ; la clé et la liste
    des appareils sont lues dans le dépôt principal : fichiers locaux, absents des worktrees)."""
    try:
        import urllib.request
        P = Path.home() / "Projets" / "5min2maths" / "tools"
        url = re.search(r'VOTE_ENDPOINT = "([^"]+)"', (ROOT / "src" / "app.js").read_text(encoding="utf-8")).group(1)
        with urllib.request.urlopen(f"{url}?erreurs={(P / '.cle_lecture').read_text().strip()}&jours=7", timeout=20) as r:
            d = json.loads(r.read().decode())
        if not isinstance(d, dict) or "lignes" not in d:
            return None
        f = P / "appareils_auteur.txt"
        aut = {l.strip() for l in f.read_text().splitlines() if l.strip() and not l.startswith("#")} if f.exists() else set()
        return sum(1 for l in d["lignes"] if dict(zip(d["colonnes"], l)).get("appareil") not in aut)
    except Exception:
        return None


def tests_nuit():
    f = SUIVI / "tests_nuit" / "dernier.txt"
    if not f.exists():
        return None
    return {"txt": f.read_text(encoding="utf-8").strip(), "perime": age_h(f) > 36}


def difficulte(cles):
    ok = tot = 0
    dates = []
    for k in cles:
        f = SUIVI / "difficulte" / f"{k}.md"
        if not f.exists() or age_h(f) > 72:
            continue
        m = re.search(r"\*\*(\d+) notions conformes sur (\d+)\*\*", f.read_text(encoding="utf-8"))
        if m:
            ok += int(m[1]); tot += int(m[2]); dates.append(dt.date.fromtimestamp(f.stat().st_mtime))
    return (ok, tot, max(dates)) if tot else None


def classement_relu(cles):
    """14.12 soir (enseignant : « pour le niveau, c'était pas réglé en 11e ? ») : la conformité du classement N1–N3 = attributs
    relus à la main (exceptions écrites, tools/must.py critère 3), pas la sonde heuristique (simple alerte, calibrage en janvier)."""
    try:
        sys.path.insert(0, str(ROOT / "tools"))
        import must
        ok = tot = 0
        for k in cles:
            lu, n, nd, ok3, nn, man = must.attributs(k)
            if n:
                ok += lu; tot += n
        return (ok, tot) if tot else (0, 1)  # classe pas encore relue : 0 % (« à relire »), pas « non mesuré »
    except Exception:
        return None


def vrais_n3(cles):
    try:
        sys.path.insert(0, str(ROOT / "tools"))
        import must
        ok = tot = 0
        for k in cles:
            lu, n, nd, ok3, nn, man = must.attributs(k)
            if n and lu == n:
                ok += ok3; tot += nn
        return (ok, tot) if tot else None
    except Exception:
        return None


def non_entieres(cles):
    f = SUIVI / "niveaux" / "non_entieres.json"
    if not f.exists():
        return None
    d = json.loads(f.read_text(encoding="utf-8"))
    v = [d[k] for k in cles if k in d]
    return (sum(a for a, b in v), sum(b for a, b in v)) if v else None


# ---------- assemblage ----------

def mesurer(relancer_sonde=True, reseau=True, n=30):
    R, S, L = robot(), sonde(relancer_sonde, n), lectures()
    C = commentaires() if reseau else None
    res = {"date": dt.datetime.now().isoformat(timespec="seconds"), "couverture": COUVERTURE, "classes": {},
           "sources": {"robot": R and R["date"] + (" (périmé)" if R.get("perime") else ""),
                       "sonde": S and S["date"][:10] + (" (périmée)" if S.get("perime") else f", {S.get('n')} tirages par notion et niveau"),
                       "lectures": "7 derniers jours" if L else None,
                       "commentaires": "réseau" if C is not None else None},
           "tests_nuit": tests_nuit(), "erreurs_js_7j": erreurs_js() if reseau else None}
    for nom, kr, ks, kl, kd in CLASSES:
        taux, nmes, src, ex = Counter(), {}, [], {}
        # robot
        if R and not R.get("perime"):
            rr = [R["par"][k] for k in kr if k in R["par"]]
            nq = sum(x["n"] for x in rr)
            if nq:
                src.append("robot")
                for x in rr:
                    for c, v in x["cats"].items():
                        taux[c] += 1000 * v / nq
                nmes["robot"] = {"questions": nq, "nonverif": sum(x["nonverif"] for x in rr), "problemes": sum(sum(x["cats"].values()) for x in rr)}
        # sonde
        if S and not S.get("perime"):
            ss = [S["classes"][k] for k in ks if k in S["classes"] and not S["classes"][k].get("erreur")]
            nt = sum(x["tirages"] for x in ss)
            if nt:
                src.append("sonde")
                for x in ss:
                    for c, v in x["defauts"].items():
                        taux[c] += 1000 * v / nt
                    for c, e in x["exemples"].items():
                        ex.setdefault(c, []).extend(e[:3])
                nmes["sonde"] = {"tirages": nt, "defauts": sum(sum(x["defauts"].values()) for x in ss)}
        # lectures critiques
        ll = [L[k] for k in kl if k in L]
        nl = sum(x["n"] for x in ll)
        if nl:
            src.append("lectures")
            taux["signalé"] += 1000 * sum(x["graves"] for x in ll) / nl
            nmes["lectures"] = {"chapitres": sum(x["chap"] for x in ll), "questions": nl, "graves": sum(x["graves"] for x in ll),
                                "date": max(x["date"] for x in ll).isoformat()}
        mes = {"robot": "robot" in src or None, "sonde": "sonde" in src or None, "lectures": "lectures" in src or None}
        # catégorie non mesurée : aucune source qui la couvre
        couvre = {"réponse fausse": ("robot", "sonde"), "blocage": ("robot", "sonde"), "énoncé cassé": ("robot",), "figure fausse": ("robot",),
                  "aide inutile": ("sonde",), "signalé": ("lectures",)}
        cats = {c: (round(taux[c], 2) if any(mes[s] for s in couvre[c]) else None) for c in CATS}
        pond = round(sum(POIDS[c] * v for c, v in cats.items() if v is not None), 1) if src else None
        # part automatique (robot + sonde, sans les signalements des lecteurs) : la plus stable d'un jour à l'autre
        auto = round(sum(POIDS[c] * v for c, v in cats.items() if v is not None and c != "signalé"), 1) if ("robot" in src or "sonde" in src) else None
        # règles de niveau
        comp = {}
        d = difficulte(kd)
        comp["classement N1–N3 relu (exceptions écrites)"] = classement_relu(kd)
        alerte = (d[0], d[1]) if d else None  # sonde heuristique : alerte affichée, hors score
        sx = [S["classes"][k] for k in ks if S and not S.get("perime") and k in S.get("classes", {}) and not S["classes"][k].get("erreur")]
        tot = lambda a, b: (sum(x[a] for x in sx), sum(x[b] for x in sx)) if sx and sum(x[b] for x in sx) else None
        n1 = tot("n1_non_auto", "n1_formes")
        comp["N1 = automatisme (formes)"] = (n1[1] - n1[0], n1[1]) if n1 else None
        comp["≥ 3 vrais N3 par notion"] = vrais_n3(kd)
        comp["formes ≥ 3 (N1) / ≥ 4 (N2–N3)"] = tot("formes_ok", "formes_tot")
        comp["oui/non au N1 ≤ 1/3"] = tot("ouinon_ok", "ouinon_tot")
        comp["solutions non entières"] = non_entieres(kd)
        sv = tot("servi_faux", "servi_tot")
        comp["niveau servi = affiché"] = (sv[1] - sv[0], sv[1]) if sv else None
        pcs = [100 * a / b for a, b in (v for v in comp.values() if v)]
        res["classes"][nom] = {"taux_pondere": pond, "taux_auto": auto, "categories": cats, "sources": src, "mesures": nmes, "exemples": ex,
                               "commentaires_non_traites": (C.get(nom, 0) if C is not None else None),
                               "regles": {"score": round(sum(pcs) / len(pcs), 1) if pcs else None, "composantes": comp, "alerte_sonde": alerte}}
    if C is not None and C.get("autre"):
        res["commentaires_autres"] = C["autre"]
    return res


def precedent(classe, avant):
    """Dernière ligne de l'historique d'une classe, d'un jour antérieur."""
    f = OUT / "historique.tsv"
    if not f.exists():
        return None
    der = None
    for l in f.read_text(encoding="utf-8").splitlines()[1:]:
        c = l.split("\t")
        if len(c) > 3 and c[1] == classe and c[0] < avant:
            der = c
    return der


ENTETE = ["date", "classe", "taux_pondere", "taux_auto", *CATS, "regles_pct", "questions_auto", "sources", "commentaires"]


def historique(res):
    f = OUT / "historique.tsv"
    jour = res["date"][:10]
    if not f.exists():
        f.write_text("\t".join(ENTETE) + "\n", encoding="utf-8")
    deja = {tuple(l.split("\t")[:2]) for l in f.read_text(encoding="utf-8").splitlines()}
    with f.open("a", encoding="utf-8") as h:  # append-only : la première mesure complète du jour fait foi
        for nom, c in res["classes"].items():
            if (jour, nom) in deja:
                continue
            v = lambda x: "" if x is None else str(x)
            q = c["mesures"].get("robot", {}).get("questions", 0) + c["mesures"].get("sonde", {}).get("tirages", 0)
            h.write("\t".join([jour, nom, v(c["taux_pondere"]), v(c["taux_auto"]), *(v(c["categories"][k]) for k in CATS), v(c["regles"]["score"]), str(q),
                               "+".join(c["sources"]), v(c["commentaires_non_traites"])]) + "\n")


def fmt(x, nd=1):
    return "non mesuré" if x is None else f"{x:.{nd}f}".replace(".", ",")


def tendance(nom, c, jour):
    p = precedent(nom, jour)
    if not p or not p[2] or c["taux_pondere"] is None:
        return "–"
    d = c["taux_pondere"] - float(p[2])
    return f"{'+' if d >= 0 else '−'}{fmt(abs(d))} (vs {p[0][8:10]}.{p[0][5:7]})"


def tableau(res):
    jour = res["date"][:10]
    o = [f"Robustesse de Pépite² — mesure du {jour[8:10]}.{jour[5:7]}.{jour[:4]} {res['date'][11:16]}", "",
         "LIMITE : l'indicateur ne voit que ce que les contrôles automatiques et les lecteurs détectent.",
         "Couverture : " + res["couverture"], "",
         "1. Taux de défauts pour 1'000 questions tirées (pondéré : réponse fausse 10, blocage 5, énoncé cassé 2, figure 2, aide 1, signalé 1)", ""]
    w = [18, 8, 7, 10, 8, 8, 8, 8, 8, 18, 21, 6]
    h = ["classe", "pondéré", "dont auto", "rép.fausse", "blocage", "énoncé", "figure", "aide", "signalé", "tendance", "sources", "comm."]
    o.append(" ".join(x.ljust(w[i]) for i, x in enumerate(h)))
    for nom, c in res["classes"].items():
        k = c["categories"]
        r = [nom + (" (au mieux)" if nom == "France" else ""), fmt(c["taux_pondere"]), fmt(c["taux_auto"])] + [fmt(k[x], 2) if k[x] is not None else "n.m." for x in CATS] + \
            [tendance(nom, c, jour), "+".join(c["sources"]) or "aucune", "n.m." if c["commentaires_non_traites"] is None else str(c["commentaires_non_traites"])]
        o.append(" ".join(str(x).ljust(w[i]) for i, x in enumerate(r)))
    o += ["", "dont auto = robot + sonde (sans les signalements des lecteurs, la part la plus stable) ; n.m. = non mesuré (aucune source à jour ne couvre la catégorie) ; comm. = commentaires non traités (hors taux : pas de dénominateur)", ""]
    s = res["sources"]
    o.append("Sources : robot " + (s["robot"] or "non mesuré") + " · sonde " + (s["sonde"] or "non mesurée") + " · lectures critiques "
             + (s["lectures"] or "non mesurées") + " · commentaires " + ("lus" if s["commentaires"] else "non mesurés (réseau)"))
    for nom, c in res["classes"].items():
        m = c["mesures"]
        d = []
        if "robot" in m:
            d.append(f"robot {m['robot']['problemes']} pb / {m['robot']['questions']} q. ({m['robot']['nonverif']} réponses approchées non vérifiées)")
        if "sonde" in m:
            d.append(f"sonde {m['sonde']['defauts']} / {m['sonde']['tirages']} tirages")
        if "lectures" in m:
            d.append(f"lectures {m['lectures']['graves']} graves / ≈ {m['lectures']['questions']} q. lues ({m['lectures']['chapitres']} chap., dernière {m['lectures']['date'][8:10]}.{m['lectures']['date'][5:7]})")
        o.append(f"  {nom} : " + " · ".join(d))
    tn = res["tests_nuit"]
    o.append("Tests de la nuit : " + ("non mesuré" if not tn else tn["txt"] + (" (PÉRIMÉ)" if tn["perime"] else "")) +
             " · erreurs JS des testeurs (7 j) : " + ("non mesuré" if res["erreurs_js_7j"] is None else str(res["erreurs_js_7j"])))
    o += ["", "2. Règles de niveau (% conforme, moyenne des composantes mesurées ; non mesuré : niveau vs plan d'études — planches, lectures)", ""]
    noms = list(next(iter(res["classes"].values()))["regles"]["composantes"])
    o.append("classe".ljust(12) + "score  " + " | ".join(noms))
    for nom, c in res["classes"].items():
        g = c["regles"]
        cel = [("n.m." if v is None else "à relire (0 %)" if tuple(v) == (0, 1) else f"{v[0]}/{v[1]} ({round(100 * v[0] / v[1])} %)") for v in g["composantes"].values()]
        o.append(nom.ljust(12) + (fmt(g["score"], 0) + " %" if g["score"] is not None else "n.m.").ljust(7) + " | ".join(cel))
    o.append("Alerte (sonde heuristique de difficulté, hors score, à lire seulement) : " + ", ".join(
        f"{nom} {c['regles']['alerte_sonde'][0]}/{c['regles']['alerte_sonde'][1]}" for nom, c in res["classes"].items() if c["regles"].get("alerte_sonde")))
    ex = {c: e for nom, x in res["classes"].items() for c, e in x["exemples"].items()}
    if ex:
        o += ["", "Exemples de la sonde (à vérifier avant de corriger) :"]
        for nom, x in res["classes"].items():
            for c, e in x["exemples"].items():
                o.append(f"  {nom} · {c} : " + " ; ".join(e[:3]))
    o += ["", "Trous connus (défauts vus par l'enseignant, pas par l'indicateur) : suivi/robustesse/trous.md"]
    return "\n".join(o)


def point():
    f = OUT / "derniere.json"
    if not f.exists():
        return ["Robustesse : pas encore de mesure (python3 tools/robustesse.py)"]
    res = json.loads(f.read_text(encoding="utf-8"))
    jour = res["date"][:10]
    vieux = " — ANCIENNE" if age_h(f) > 36 else ""
    must = [(n, c) for n, c in res["classes"].items() if n != "France"]
    rf = lambda c: fmt(c["categories"]["réponse fausse"]) if c["categories"]["réponse fausse"] is not None else "n.m."
    # 14.12 soir (recommandation appliquée, enseignant absent de décision : chiffre principal = contrôles automatiques, stables ;
    # lectures de nuit en alerte à côté ; commentaires non traités hors taux)
    l1 = f"Robustesse {jour[8:10]}.{jour[5:7]}{vieux} — défauts auto / 1'000 q. (robot + sonde ; RF = réponses fausses ; lect. = avec lectures de nuit) : " + ", ".join(
        f"{n} {fmt(c.get('taux_auto'))} (RF {rf(c)}, lect. {fmt(c['taux_pondere'])})" for n, c in must)
    fr = res["classes"].get("France")
    if fr:
        l1 += f" · France {fmt(fr.get('taux_auto'))}"
    l2 = "  Règles de niveau : " + ", ".join(f"{n} {fmt(c['regles']['score'], 0)} %" for n, c in must) + \
         " · couverture : erreurs mécaniques, figures, aides ; PAS l'exactitude indépendante (MUST 4), le niveau réel, l'ambiguïté, la pédagogie"
    return [l1, l2]


def main():
    a = sys.argv[1:]
    if "--point" in a:
        print("\n".join("  " + l if i == 0 else l for i, l in enumerate(point())))
        return
    n = int(a[a.index("--n") + 1]) if "--n" in a else 30
    res = mesurer(relancer_sonde="--sans-sonde" not in a, reseau="--sans-reseau" not in a, n=n)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "derniere.json").write_text(json.dumps(res, ensure_ascii=False, indent=1, default=str), encoding="utf-8")
    if "--sans-historique" not in a:
        historique(res)
    if "--nuit" not in a:
        print(tableau(res))


if __name__ == "__main__":
    main()
