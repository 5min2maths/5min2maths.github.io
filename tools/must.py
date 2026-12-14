#!/usr/bin/env python3
"""Tableau de bord du MUST avant l'ouverture du 11.01.2027 (demande de l'enseignant, 10.12 : « l'évaluation actualisée et quotidienne »).

Vingt-trois critères (ROADMAP, « MUST AVANT L'OUVERTURE ») ; périmètre : 11e CO, et les 9e–10e qu'elle sert en rappel ; classes françaises
en indication (« au mieux »).
  1. Référentiels béton            : lignes « Je sais… » sans question (bientôt), validation de l'enseignant (tools/must_etat.json)
  2. « Je sais… » couverts, formes : part des lignes avec ≥ 9 formes (≈ 3 par niveau ; mesure de tools/jesais.py → suivi/jesais_formes.json)
  3. Difficulté solide             : DEPUIS LE 12.12 (soir) classement conforme à la grille (attributs relus, exceptions écrites)
                                     · au moins 3 vrais N3 par notion (déclarés N3 ET classés N3 par la règle) · planche validée ;
                                     calibrage réel en janvier (taux de réussite par niveau) ; la sonde n'est plus qu'une ALERTE ;
                                     en second, la sonde : notions de l'année conformes à la grille (tools/difficulte.py, sonde v2 du 11.12, relancée si le
                                     rapport a plus de 20 h) ; conforme = niveaux qui montent ET majorité des tirages dans la bonne
                                     bande ET pas d'inversion grossière (détail et étalonnage dans l'en-tête de tools/difficulte.py) ;
                                     « montent » donné à part : c'est le signal le plus sûr de la sonde
  4. Aucune erreur de réponse      : robot de la nuit (suivi/robot/resume.txt), tests de la nuit, recalcul indépendant (à la main) ;
                                     14.12 : ligne « Robustesse » (tools/robustesse.py --point : défauts pondérés / 1'000 questions,
                                     règles de niveau ; dernière mesure, rien n'est relancé)
  5. Aucune progression perdue     : chantier iPhone (à la main)
  6. Messages d'erreur justes      : lectures critiques faites / chapitres, remarques graves de la dernière lecture
  7. Infomaniak                    : adresse définitive avant l'ouverture (à la main)
  8. Figures sur tout le programme : chaque notion où une figure aide en a une (11.12 ; mesure à venir, planches de l'enseignant)
  9–23. Leçons, pas à pas, vraisemblance, Jour J, français et notation, vrais appareils, mentions légales, correctif rapide
        (11.12 ; état à la main dans tools/must_etat.json « autres », contenu exigé en entier sur 11C05 et 11C06)

Usage : python3 tools/must.py [--court]   → suivi/must.md (détail) ; --court : quelques lignes pour le point du jour.
"""
import json, re, subprocess, sys, time, datetime
from pathlib import Path

R = Path(__file__).resolve().parent.parent
MUST = [("11", "CH11", "11e"), ("10", "CH10", "10e"), ("9", "CH9", "9e"), ("1C", "CH12", "1re Collège"), ("2C", "CH13", "2e Collège")]  # 11.12 : 1re–2e Collège dans le périmètre (anciens élèves)
FR = [("FR10", "FR10", "2nde"), ("FR9", "FR9", "3e"), ("FR11", "FR11", "1re"), ("FR12", "FR12", "Tle")]


def difficulte(cl):
    f = R / "suivi" / "difficulte" / f"{cl}.md"
    if not f.exists() or time.time() - f.stat().st_mtime > 20 * 3600:
        subprocess.run(["nice", "python3", str(R / "tools" / "difficulte.py"), cl], capture_output=True, timeout=1200)
    t = f.read_text(encoding="utf-8") if f.exists() else ""
    m = re.search(r"\*\*(\d+) notions conformes sur (\d+)\*\*", t)  # sonde v2 (11.12) : critère dans l'en-tête de tools/difficulte.py
    if not m:  # rapport de la sonde v1 : relancer
        subprocess.run(["nice", "python3", str(R / "tools" / "difficulte.py"), cl], capture_output=True, timeout=1200)
        t = f.read_text(encoding="utf-8") if f.exists() else ""
        m = re.search(r"\*\*(\d+) notions conformes sur (\d+)\*\*", t)
    mt = re.search(r"niveaux qui montent : (\d+) / (\d+)", t)
    return (int(m.group(1)), int(m.group(2)), int(mt.group(1)) if mt else None) if m else None


def attributs(cl):
    """12.12 (enseignant : « change l'indicateur ») : critère 3 = attributs relus forme par forme (tools/diff_attr.json),
    désaccords avec la règle de la grille expliqués (tools/diff_attr_connues.txt, contrôlés par la suite complète),
    planche validée. La sonde (difficulte.py) reste affichée en second : estimation grossière, pour repérer seulement."""
    reg = R / "tools" / "diff_attr.json"
    A = json.loads(reg.read_text(encoding="utf-8")) if reg.exists() else {}
    F = [v for k, v in A.items() if k.startswith(cl + "|")]
    con = R / "tools" / "diff_attr_connues.txt"
    n_div = sum(1 for l in (con.read_text(encoding="utf-8").splitlines() if con.exists() else []) if l.startswith(cl + "|"))
    # 12.12 soir (enseignant : « oui change l'indicateur ») : + vrais N3 = formes déclarées N3 que la règle classe N3,
    # au moins 3 par notion ; la sonde n'est plus qu'une alerte ; calibrage réel en janvier (taux de réussite par niveau).
    sys.path.insert(0, str(R / "tools"))
    import diff_attr
    n3, notions = {}, set()
    for k, v in A.items():
        if k.startswith(cl + "|"):
            no = k.split("|")[1]
            notions.add(no)
            if 3 in v.get("niv", []) and diff_attr.regle(v, no) == 3:
                n3[no] = n3.get(no, 0) + 1
    manque = sorted(no for no in notions if n3.get(no, 0) < 3)
    return (sum(1 for v in F if v.get("source") == "lu"), len(F), n_div, len(notions) - len(manque), len(notions), manque)


def main():
    court = "--court" in sys.argv
    E = json.loads((R / "tools" / "must_etat.json").read_text(encoding="utf-8"))
    F = json.loads((R / "suivi" / "jesais_formes.json").read_text(encoding="utf-8"))
    j = (datetime.date.fromisoformat(E["ouverture"]) - datetime.date.today()).days
    out = [f"# MUST avant l'ouverture — {datetime.date.today():%d.%m.%Y} (J-{j}, ouverture le 11.01.2027)", ""]
    res = []
    for key, cl, nom in MUST + FR:
        L0 = [x for x in F.get(key, []) if not x[4] and not x[5]]  # hors révision, hors « au-delà »
        L = [x for x in L0 if x[3] != "c"]  # « en classe » (geste réel, matériel) : hors critère des formes
        n = len(L) or 1
        b = sum(1 for x in L if x[3] == "b")
        f9 = sum(1 for x in L if x[2] >= 9)
        d = difficulte(cl)
        res.append(dict(nom=nom, cle=key, must=(key, cl, nom) in MUST, n=len(L), b=b, c=len(L0) - len(L), f9=f9, d=d,
                        ref=E["referentiels_valides"].get(key), pl=E["planches_difficulte_validees"].get(cl), at=attributs(cl),
                        faibles=sorted(L, key=lambda x: x[2])[:5]))
    rob = (R / "suivi" / "robot" / "resume.txt")
    rob = rob.read_text(encoding="utf-8").strip() if rob.exists() else "pas de résultat"
    tn = R / "suivi" / "tests_nuit" / "dernier.txt"
    tn = tn.read_text(encoding="utf-8").strip() if tn.exists() else "pas de résultat"
    lec = sorted((R / "suivi" / "lectures").glob("20*.md"))
    graves = 0
    if lec:
        m = re.search(r"dont (\d+) grave", lec[-1].read_text(encoding="utf-8"))
        graves = int(m.group(1)) if m else 0
    pc = lambda a, b: f"{100 * a // max(b, 1)} %"
    try:  # 14.12 : indicateurs de robustesse (dernière mesure de tools/robustesse.py, rien n'est relancé)
        robu = subprocess.run([sys.executable, str(R / "tools" / "robustesse.py"), "--point"], capture_output=True, text=True, timeout=30).stdout.strip().splitlines()
    except Exception:
        robu = []
    out += ["| classe | 1. référentiel (lignes sans question · validé) | 2. lignes ≥ 9 formes | 3. difficulté : classement conforme (attributs relus · exceptions écrites) · notions avec ≥ 3 vrais N3 · planche validée (sonde = alerte ; calibrage en janvier) |",
            "|---|---|---|---|"]
    for r in res:
        sd = f"sonde {r['d'][0]}/{r['d'][1]}" if r["d"] else "sonde ?"
        lu, tot, nd, ok3, nn, man = r["at"]
        d = (f"attributs {lu}/{tot} relus · {nd} exceptions · vrais N3 {ok3}/{nn}" + (f" (manquent : {', '.join(man)})" if man else "")
             if tot else "attributs pas encore relus") + f" (alerte {sd})"
        out.append(f"| {'**' + r['nom'] + '**' if r['must'] else r['nom'] + ' (au mieux)'} | {r['b']} bientôt, {r['c']} en classe · {'oui' if r['ref'] else 'non' if r['ref'] is False else '–'} | "
                   f"{r['f9']}/{r['n']} ({pc(r['f9'], r['n'])}) | {d} · {'oui' if r['pl'] else 'non' if r['pl'] is False else '–'} |")
    out += ["", f"4. Réponses : {rob} ; tests de la nuit : {tn} ; recalcul indépendant : {E['recalcul_reponses']}",
            *(["   " + l.strip() for l in robu] or ["   Robustesse : pas de mesure (python3 tools/robustesse.py)"]),
            f"5. Progression : {E['progression_iphone']}",
            f"6. Messages : {len(lec)} lectures critiques (dernière : {lec[-1].stem if lec else '–'}, {graves} remarque(s) grave(s))",
            f"7. Infomaniak (adresse définitive avant l'ouverture) : {E.get('infomaniak', '?')}",
            "8. Figures sur tout le programme (tools/figures_couv.py, géométrie N1–N2 ; N3 sans figure) : " + " ; ".join(
                (lambda J: f"{J['classe']} {J['es_ok']}/{J['es_tot']} notions complètes, {J['trous']} formes N1–N2 sans figure, {J['n3fig']} N3 avec figure")(
                    json.loads((R / "suivi" / "figures" / f"{c}.json").read_text(encoding="utf-8")))
                for c in ("CH11", "CH10", "CH9", "CH12") if (R / "suivi" / "figures" / f"{c}.json").exists()) + " ; "
            f"trous connus : {E['figures']['trous_connus']} ; "
            f"planches validées : " + ", ".join(f"{k}e {'oui' if v else 'non'}" for k, v in E['figures']['planches_validees'].items())]
    out += [f"{k} : {v}" for k, v in E.get("autres", {}).items() if k != "_"] + ["",
            "## Lignes les moins fournies en formes (classes du must)"]
    for r in res:
        if r["must"]:
            out.append(f"- {r['nom']} : " + " ; ".join(f"« {x[1]} » ({x[2]})" for x in r["faibles"]))
    (R / "suivi").mkdir(exist_ok=True)
    (R / "suivi" / "must.md").write_text("\n".join(out) + "\n", encoding="utf-8")
    if court:
        print(f"  MUST 11.01 (J-{j}) — classes du must :")
        for r in res:
            if r["must"]:
                lu, tot, nd, ok3, nn, man = r["at"]
                d = f"classement {lu}/{tot} relu, {nd} exceptions, vrais N3 {ok3}/{nn} notions" if tot else "attributs pas encore relus"
                print(f"    {r['nom']:4} réf. {'validé' if r['ref'] else 'à valider'} ({r['b']} bientôt) · formes ≥ 9 : {pc(r['f9'], r['n'])} · "
                      f"difficulté : {d} ({'planche validée' if r['pl'] else 'planche à valider'})")
        fr = ", ".join(f"{r['nom']} {pc(r['d'][0], r['d'][1]) if r['d'] else '?'}" for r in res if not r["must"])
        print(f"    France (au mieux), difficulté conforme : {fr}")
        print(f"    Réponses : robot {rob.split(':', 1)[-1].strip()[:90]} · Progression iPhone : {E['progression_iphone'][:10]} · "
              f"Messages : dernière lecture {graves} grave(s)")
        # robustesse : PAS ici en --court (déjà dans la section 5min2maths du point, Calendrier/stats_5min2maths.py) ; dans suivi/must.md, section 4
        print(f"    Infomaniak : {E.get('infomaniak', '?')[:60]} · détail suivi/must.md")
        A = {k: v for k, v in E.get("autres", {}).items() if k != "_"}
        print(f"    9–23 : {sum(1 for v in A.values() if v.startswith(('à faire', 'à vérifier')))} à faire, {sum(1 for v in A.values() if not v.startswith(('à faire', 'à vérifier')))} en partie (11C05 d'abord)")
        fj = R / "suivi" / "figures" / "CH11.json"
        if fj.exists():
            J = json.loads(fj.read_text(encoding="utf-8"))
            print(f"    Figures 11e (géométrie N1–N2) : {J['es_ok']}/{J['es_tot']} notions complètes, {J['trous']} formes sans figure, {J['n3fig']} N3 avec figure · détail suivi/figures/")
    else:
        print("\n".join(out))


if __name__ == "__main__":
    main()
