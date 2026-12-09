#!/usr/bin/env python3
"""Tableau de suivi du contenu de 5min2maths (14.11) : suivi/Suivi_5min2maths.xlsx.

Un onglet par classe (9e … MP 2e), une ligne par question (notion × niveau 1, 2, 3, défi, problème),
dans l'ordre des chapitres de l'année. Colonnes automatiques (lues dans l'app par tests/inventaire.html,
dans Chromium sans interface) : générateur, figure, leçon, leçon active, votes et commentaires des testeurs.
Colonnes de l'utilisateur, jamais écrasées : « Contrôlé » (à faire / vu / à corriger / validé) et « Remarque ».
Usage : python3 tools/suivi.py   (relancer après chaque changement de l'app)
"""
import html, json, os, re, shutil, subprocess, sys, urllib.request
from pathlib import Path

try:
    from openpyxl import Workbook, load_workbook
    from openpyxl.formatting.rule import CellIsRule, FormulaRule
    from openpyxl.styles import Alignment, Font, PatternFill
    from openpyxl.worksheet.datavalidation import DataValidation
except ImportError:
    sys.exit("openpyxl manquant : lancer avec ~/.venvs/cfpt/bin/python")

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "suivi" / "Suivi_5min2maths.xlsx"
INV = ROOT / "suivi" / "inventaire.json"
STATUTS = ["à faire", "vu", "à corriger", "validé"]
NIV = {1: "N1", 2: "N2", 3: "N3", 4: "Défi"}
COLS = ["Chapitre", "Notion", "id", "Question", "Compétence", "Révision", "Générateur", "Formes", "Figure", "Leçon",
        "Leçon active", "Retours leçon", "👍", "👎", "💬", "Contrôlé", "Remarque", "Ex. 1", "Ex. 2", "Ex. 3", "Voir la leçon", "Audit de niveau"]
SITE = "https://5min2maths.github.io/"
WIDTH = [30, 30, 10, 9, 42, 9, 11, 8, 9, 9, 13, 13, 5, 5, 5, 12, 40, 7, 7, 7, 12]


def inventaire():
    page = ROOT / "tests" / "inventaire.html"
    # 26.11 : la page d'inventaire charge exactement les fichiers de build.py (sinon les notions récentes manquaient).
    _b = (ROOT / "build.py").read_text(); _js = re.findall(r'"([a-z0-9_]+\.js)"', _b[_b.index("JS = ["):_b.index("]", _b.index("JS = ["))])
    _t = "".join(f'<script src="../src/{f}"></script>' for f in _js if f not in ("app.js", "parents.js", "presente.js"))
    _h = page.read_text(); _i = _h.index("<!-- 26.11 : même liste que build.py"); _j = _h.index("<script>", _h.index("engine.js", _i))
    page.write_text(_h[:_i] + "<!-- 26.11 : même liste que build.py (sans app.js, parents.js, presente.js) ; tools/suivi.py la régénère -->" + _t + _h[_j:])
    chrome = shutil.which("chromium") or shutil.which("chromium-browser") or shutil.which("google-chrome")
    if not chrome:
        sys.exit("Chromium introuvable")
    r = subprocess.run([chrome, "--headless", "--no-sandbox", "--disable-gpu", "--allow-file-access-from-files",
                        "--virtual-time-budget=120000", "--dump-dom", page.as_uri()], capture_output=True, text=True, timeout=300)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    t = html.unescape(m.group(1)) if m else ""
    if not t.startswith("{"):
        sys.exit("Inventaire impossible : " + t[:300])
    INV.write_text(t)
    return json.loads(t)


def retours():
    """Votes et commentaires des testeurs (comptes seulement). En cas d'échec : vide."""
    try:
        url = re.search(r'VOTE_ENDPOINT = "([^"]+)"', (ROOT / "src" / "app.js").read_text()).group(1)
        lire = lambda u: json.loads(urllib.request.urlopen(u, timeout=20).read().decode())
        votes = lire(url)
        cle = (ROOT / "tools" / ".cle_lecture").read_text().strip()
        comms = lire(url + "?commentaires=" + cle)
        return votes, comms if isinstance(comms, list) else []
    except Exception as e:
        print("(retours des testeurs indisponibles :", e, ")")
        return {}, []


def banques_riches():
    """Chapitres qui ont un test de préparation de qualité (src/riche.js, 15.11) : clé -> (notions, nb exercices, nb raisonnement)."""
    out = {}
    # Ordre de chargement de build.py (23.11) : comme richChapter (sujet), à égalité la première banque chargée l'emporte.
    ordre = re.search(r'JS = \[(.*?)\]', (ROOT / "build.py").read_text(), re.S)
    ordre = re.findall(r'"(riche[^"]*\.js)"', ordre.group(1)) if ordre else []
    for f in sorted((ROOT / "src").glob("riche*.js"), key=lambda f: (ordre.index(f.name) if f.name in ordre else 99, f.name)):
        s = f.read_text()
        for m in re.finditer(r'RICH\.(\w+) = \{ ids: \[([^\]]*)\](, track: "(\w+)")?', s):
            out[m.group(1)] = re.findall(r'"([a-z0-9]+)"', m.group(2))
            TRACK[m.group(1)] = m.group(4)  # 23.11 : banque réservée à une filière (mp / col)
    return out


TRACK = {}


def manuel():
    """(classe, id, question) -> (contrôlé, remarque) du tableau existant."""
    if not OUT.exists():
        return {}
    wb, keep = load_workbook(OUT), {}
    for ws in wb.worksheets:
        if ws.title == "Synthèse":
            continue
        head = [c.value for c in ws[1]]
        if "id" not in head:
            continue
        i, q, c, r = head.index("id"), head.index("Question"), head.index("Contrôlé"), head.index("Remarque")
        for row in ws.iter_rows(min_row=2, values_only=True):
            if row[i]:
                keep[(ws.title, row[i], row[q])] = (row[c], row[r])
    return keep


TRAITES = ROOT / "tools" / "commentaires_traites.txt"
try:
    NIVREG = json.loads((ROOT / "tools" / "niveau.json").read_text())  # 24.11 : registre des audits de niveau
except Exception:
    NIVREG = {}
C_COLS = ["Reçu le", "Classe", "Code", "Commentaire", "Traité", "Ce qui a été fait", "Remarque"]


def traites():
    """horodatage -> ce qui a été fait (tools/commentaires_traites.txt : « horodatage | note », note facultative)."""
    out = {}
    if TRAITES.exists():
        for l in TRAITES.read_text().splitlines():
            if l.strip() and not l.startswith("#"):
                t, _, note = l.partition("|")
                out[t.strip()[:19]] = note.strip()  # 05.12 : clé à la seconde (horodatages avec ou sans millisecondes)
    return out


def manuel_comms():
    """Onglet Commentaires existant : reçu -> (traité, fait, remarque) saisis à la main (conservés)."""
    if not OUT.exists():
        return {}
    wb = load_workbook(OUT)
    if "Commentaires" not in wb.sheetnames:
        return {}
    ws, keep = wb["Commentaires"], {}
    head = [c.value for c in ws[1]]
    if head[:len(C_COLS)] != C_COLS:
        return {}
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[0]:
            keep[str(row[0])] = (row[4], row[5], row[6])
    return keep


def onglet_commentaires(wb, comms, bold, head_fill):
    """Onglet « Commentaires » (22.11) : tous les commentaires, du plus récent au plus ancien, traité ou non et ce qui a
    été fait. Sources : l'Apps Script (texte) et tools/commentaires_traites.txt (traité + note) ; ce que l'utilisateur
    écrit dans les colonnes Traité, Ce qui a été fait et Remarque est conservé d'une génération à l'autre."""
    T, keep = traites(), manuel_comms()
    ws = wb.create_sheet("Commentaires", 1)
    ws.append(C_COLS)
    for c in ws[1]:
        c.font, c.fill = bold, head_fill
    n_non = 0
    for x in sorted(comms, key=lambda x: str(x.get("recu", "")), reverse=True):
        recu = str(x.get("recu", ""))
        k_tr, k_fait, k_rem = keep.get(recu, (None, None, None))
        fait_txt = T.get(recu[:19]) or k_fait or ("traité (détail dans le journal git)" if recu[:19] in T else "")
        tr = "oui" if recu[:19] in T else (k_tr or "non")
        if tr != "oui":
            n_non += 1
        ws.append([recu[:16].replace("T", " "), x.get("classe", ""), x.get("code", ""), " ".join(str(x.get("commentaire", "")).split()),
                   tr, fait_txt if (recu[:19] in T or fait_txt) else "", k_rem or ""])
    dv = DataValidation(type="list", formula1='"oui,non,sans suite"', allow_blank=True)
    ws.add_data_validation(dv)
    dv.add(f"E2:E{max(2, ws.max_row)}")
    ws.conditional_formatting.add(f"A2:G{max(2, ws.max_row)}", FormulaRule(formula=['$E2="non"'], fill=PatternFill("solid", fgColor="FFF2CC")))
    for col, w in zip("ABCDEFG", [16, 14, 26, 70, 9, 55, 30]):
        ws.column_dimensions[col].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:G{max(1, ws.max_row)}"
    return len(comms), n_non


def onglet_volumes(wb, bold, head_fill):
    """07.12 (demande de l'enseignant) : volumes de questions par classe, Suisse et France (tools/volumes.py → suivi/volumes.json) ;
    dernière mesure, puis l'évolution des formes par date (une colonne par mesure)."""
    f = ROOT / "suivi" / "volumes.json"
    if not f.exists():
        return None
    hist = json.loads(f.read_text())
    d = hist[-1]
    ws = wb.create_sheet("Volumes", 1)
    ws.append([f"Volumes de questions — mesure du {d['date']} (commit {d.get('commit', '?')}) : {d['notions']} notions, "
               f"{d['curieux']} maths curieuses, {d['histoires']} histoires. Remesurer : python3 tools/volumes.py (quelques minutes), puis tools/suivi.py."])
    ws.append(["Formes = types de question distincts (contextes) sur 30 tirages par niveau, niveaux 1 à 3 des notions de l'année : borne basse. "
               "Notions disponibles = catalogue complet (années précédentes comprises, pour les rappels)."])
    ws.append([])
    dates = [h["date"] for h in hist]
    ws.append(["Classe", "Système", "Notions disponibles", "Notions de l'année", "Formes (niv. 1–3)", "Formes par notion", "Niveaux < 3 formes", "Niveaux",
               "Compétences", "Comp. < 3 formes", "Comp. lien à préciser", "Comp. sans question"] + [f"Formes {x[8:10]}.{x[5:7]}" for x in dates])
    for c in ws[4]:
        c.font, c.fill = bold, head_fill
    for c in d["classes"]:
        evo = [next((k["formes"] for k in h["classes"] if k["classe"] == c["classe"]), None) for h in hist]
        ws.append([c["classe"], "France" if c["classe"].startswith("FR") else "Suisse", c["catalogue"], c["annee"], c["formes"],
                   round(c["formes"] / c["annee"], 1) if c["annee"] else None, c["peu"], c["niveaux"]] + comp_cols(c) + evo)
    for col, w in zip("ABCDEFGH", [14, 9, 12, 12, 12, 11, 12, 9]):
        ws.column_dimensions[col].width = w
    ws.freeze_panes = "B5"
    # 07.12 : une ligne par compétence du référentiel de l'année (onglet Compétences), pour enrichir compétence par compétence.
    if any(c.get("comps") for c in d["classes"]):
        wc = wb.create_sheet("Compétences (formes)", 2)
        wc.append([f"Formes de question par compétence du référentiel de l'année — mesure du {d['date']}. Rouge : moins de 3 formes ; "
                   "jaune : lien à préciser (la compétence partage une notion sans liste de formes : elle hérite de toutes ses formes, compte surestimé) ; "
                   "gris : sans question dans l'app."])
        wc.append(["Classe", "Code", "Niveau", "Thème", "Compétence", "Notions de l'app", "Formes", "Lien"])
        for x in wc[2]:
            x.font, x.fill = bold, head_fill
        red, yel, gry = PatternFill("solid", fgColor="FFC7CE"), PatternFill("solid", fgColor="FFF2CC"), PatternFill("solid", fgColor="EDEDED")
        for c in d["classes"]:
            for k in sorted(c.get("comps") or [], key=lambda k: (k["lien"] == "sans question", k["formes"])):
                wc.append([c["classe"], k["code"], k["niv"], k["theme"], k["label"], k["notions"], k["formes"], k["lien"]])
                row = wc[wc.max_row]
                f = gry if k["lien"] == "sans question" else red if k["formes"] < 3 else yel if k["lien"] == "à préciser" else None
                if f:
                    for x in row:
                        x.fill = f
        for col, w in zip("ABCDEFGH", [15, 12, 9, 22, 60, 30, 8, 14]):
            wc.column_dimensions[col].width = w
        wc.freeze_panes = "C3"
        wc.auto_filter.ref = f"A2:H{wc.max_row}"
    return d


def onglet_jesais(wb, bold, head_fill):
    """09.12 (décision de l'enseignant) : les « Je sais… » sont la PREMIÈRE PORTE D'ENTRÉE pour mesurer la couverture de l'app.
    Un tableau unique par classe et par ligne : questions (formes), niveaux 1–3 et défi 4, leçon active, figures, audit de niveau,
    visualisations. Specs : 5min2maths-presentation/controle/je_sais_09-12/_outils ; source suivi/je_sais_visus.json, écrite par
    _outils/visu_couv.py (à relancer après un changement de spec, de visualisation, de suivi/inventaire.json ou de tools/niveau.json).
    Limites : une notion partagée par plusieurs lignes leur prête ses formes ; ce qui est hors référentiel n'apparaît que par les
    lignes « au-delà du programme » (histoires, maths curieuses, trésors : onglet Volumes)."""
    f = ROOT / "suivi" / "je_sais_visus.json"
    if not f.exists():
        return None
    d = json.loads(f.read_text())
    L = d["lignes"]
    ws = wb.create_sheet("Je sais…", 1)
    ws.append([f"Couverture de l'app par les « Je sais… » (porte d'entrée, décision du 09.12) — {d['date']} ({d.get('note', '')}). "
               "Hors « en classe ». Compte double ou triple : une notion qui sert à plusieurs lignes leur prête les mêmes formes (le « ≥ 3 formes » "
               "de ces lignes est surestimé). Détail ligne par ligne et filtres : onglet « Je sais… (détail) »."])
    H = ["Classe", "« Je sais… »", "En classe (hors app)", "Avec questions", "≥ 3 formes", "Faibles (< 3)", "Bientôt (aucune)", "Niveaux 1–2–3",
         "Défi 4", "Leçon active", "Figures", "Audit : au niveau", "Visualisation", "Au-delà du programme", "% ≥ 3 formes", "% visualisées",
         "Notion propre (compté 1 fois)", "Notion partagée ×2", "Partagée ×3 ou plus"]
    ws.append(H)
    for x in ws[2]:
        x.font, x.fill = bold, head_fill
    for r in d["resume"]:
        cl = [x for x in L if x["classe"] == r["classe"]]
        app = [x for x in cl if x["questions"] != "en classe"]
        c = lambda f: sum(1 for x in app if f(x))
        n = len(app)
        ws.append([r["classe"], len(cl), len(cl) - n, c(lambda x: x["formes"] > 0), c(lambda x: x["questions"] == "ok"), c(lambda x: x["questions"].startswith("faible")),
                   c(lambda x: x["questions"] == "bientôt"), c(lambda x: x.get("niveaux") == "123"), c(lambda x: x.get("defi4")), c(lambda x: x.get("lecon")),
                   c(lambda x: x.get("figures")), c(lambda x: x.get("audit") == "au niveau"), c(lambda x: x["visus"]), c(lambda x: x.get("plus")),
                   round(100 * c(lambda x: x["questions"] == "ok") / n) if n else None, round(100 * c(lambda x: x["visus"]) / n) if n else None,
                   c(lambda x: x["formes"] > 0 and x.get("partage", 1) == 1), c(lambda x: x["formes"] > 0 and x.get("partage", 1) == 2), c(lambda x: x["formes"] > 0 and x.get("partage", 1) >= 3)])
    for col, w in zip("ABCDEFGHIJKLMNOPQRS", [16, 11, 11, 11, 10, 10, 11, 11, 8, 10, 9, 12, 12, 12, 11, 11, 14, 12, 12]):
        ws.column_dimensions[col].width = w
    ws.freeze_panes = "B3"
    wd = wb.create_sheet("Je sais… (détail)", 2)
    wd.append(["Une ligne par « Je sais… ». Gris : sans question ; rouge : moins de 3 formes, niveaux incomplets ou audit à revoir ; vert : présent. "
               "Visualisation : lien …/#v-<nom>. Filtrer par classe ou par colonne."])
    wd.append(["Classe", "Chapitre", "Je sais…", "Questions", "Formes", "Niveaux", "Défi 4", "Leçon active", "Figures", "Audit de niveau",
               "Visualisations", "Liens", "Au-delà du programme", "Compté × (notion partagée)", "Notions partagées", "Notions de l'app", "Codes du référentiel"])
    for x in wd[2]:
        x.font, x.fill = bold, head_fill
    red, gry, grn = PatternFill("solid", fgColor="FFC7CE"), PatternFill("solid", fgColor="EDEDED"), PatternFill("solid", fgColor="C6EFCE")
    oui = lambda b: "oui" if b else ""
    for x in L:
        wd.append([x["classe"], x["chapitre"], x["jesais"], x["questions"], x["formes"], x.get("niveaux", ""), oui(x.get("defi4")), oui(x.get("lecon")),
                   oui(x.get("figures")), x.get("audit", ""), " ; ".join(x["visus"]), " ".join(x["liens"]), oui(x.get("plus")), x.get("partage", 1) if x["formes"] else None, x.get("partage_notions", ""), x["notions"], x["codes"]])
        row = wd[wd.max_row]
        q = x["questions"]
        if q in ("bientôt", "en classe"):
            for k in range(3, 10):
                row[k].fill = gry
            continue
        row[3].fill = red if q.startswith("faible") else grn
        row[5].fill = grn if x.get("niveaux") == "123" else red
        row[7].fill = grn if x.get("lecon") else gry
        row[9].fill = grn if x.get("audit") == "au niveau" else red if x.get("audit") == "à revoir" else gry
        if x["visus"]:
            row[10].fill = grn
        if x.get("partage", 1) >= 3:
            row[13].fill = red
        elif x.get("partage", 1) == 2:
            row[13].fill = PatternFill("solid", fgColor="FFF2CC")
    for col, w in zip("ABCDEFGHIJKLMNOPQ", [15, 26, 52, 12, 7, 8, 7, 8, 8, 12, 36, 20, 10, 11, 24, 26, 26]):
        wd.column_dimensions[col].width = w
    wd.freeze_panes = "D3"
    wd.auto_filter.ref = f"A2:Q{wd.max_row}"
    return d

def comp_cols(c):
    k = c.get("comps") or []
    if not k:
        return [None, None, None, None]
    return [len(k), sum(1 for x in k if x["lien"] != "sans question" and x["formes"] < 3), sum(1 for x in k if x["lien"] == "à préciser"),
            sum(1 for x in k if x["lien"] == "sans question")]


def onglet_robot(wb, bold, head_fill):
    """Onglet « Robot » (22.11) : problèmes trouvés par l'élève-robot (tools/bot_eleve.py, suivi/robot/dernier.json)."""
    f = ROOT / "suivi" / "robot" / "dernier.json"
    if not f.exists():
        return 0
    d = json.loads(f.read_text())
    ws = wb.create_sheet("Robot", 2)
    ws.append(["Nouveau", "Type", "Classe", "Code", "Où", "Détail"])
    for c in ws[1]:
        c.font, c.fill = bold, head_fill
    for p in sorted(d.get("problemes", []), key=lambda p: (not p.get("nouveau"), p["type"], p["classe"])):
        ws.append(["oui" if p.get("nouveau") else "", p["type"], p["classe"], p["code"], p.get("ou", ""), p["detail"]])
    ws.conditional_formatting.add(f"A2:F{max(2, ws.max_row)}", FormulaRule(formula=['$A2="oui"'], fill=PatternFill("solid", fgColor="FFF2CC")))
    for col, w in zip("ABCDEF", [9, 26, 9, 22, 10, 90]):
        ws.column_dimensions[col].width = w
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:F{max(1, ws.max_row)}"
    ws.append([])
    ws.append([f"Rapport du {d.get('date', '')[:10]} : " + ", ".join(f"{k} {v['questions'] + v['balayage']} q." for k, v in d.get("stats", {}).items())])
    return len(d.get("problemes", []))


def onglet_chantiers(wb, bold, head_fill):
    """Onglet « Chantiers » (23.11) : tous les chantiers du projet et leur état (source : tools/chantiers.tsv, à tenir à
    jour) ; la colonne « Remarque » de l'utilisateur est conservée d'une génération à l'autre."""
    src = ROOT / "tools" / "chantiers.tsv"
    if not src.exists():
        return 0
    rem = {}
    if OUT.exists():
        try:
            old = load_workbook(OUT)
            if "Chantiers" in old.sheetnames:
                w = old["Chantiers"]
                h = [c.value for c in w[1]]
                if "Remarque" in h:
                    for r in w.iter_rows(min_row=2, values_only=True):
                        if r[0] and r[h.index("Remarque")]:
                            rem[r[0]] = r[h.index("Remarque")]
        except Exception:
            pass
    lignes = [l.split("\t") for l in src.read_text().splitlines() if l.strip()]
    ws = wb.create_sheet("Chantiers", 1)
    ws.append(lignes[0] + ["Remarque"])
    for c in ws[1]:
        c.font, c.fill = bold, head_fill
    for l in lignes[1:]:
        ws.append(l + [rem.get(l[0])])
    couleurs = {"fait": "C6EFCE", "en cours": "DDEBF7", "à contrôler": "FFEB9C", "en partie": "DDEBF7", "à faire": "F2F2F2",
                "abandonné": "D9D9D9", "en attente": "F2F2F2", "en réserve": "F2F2F2", "études": "F2F2F2", "à décider": "FFC7CE"}
    n = ws.max_row
    for st, col in couleurs.items():
        ws.conditional_formatting.add(f"E2:E{n}", CellIsRule(operator="equal", formula=[f'"{st}"'], fill=PatternFill("solid", fgColor=col)))
    for col, w in zip("ABCDEFGHIJ", [8, 48, 12, 6, 12, 11, 10, 60, 50, 30]):
        ws.column_dimensions[col].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.freeze_panes = "C2"
    ws.auto_filter.ref = f"A1:J{n}"
    return n - 1


def onglet_referentiel(wb, bold, head_fill, P):
    """Onglet « Référentiel Collège » (25.11) : une ligne par compétence officielle du Collège (tools/ref_matu.py) :
    code, année, niveau, intitulé, notions de l'app rattachées, état (couvert / à faire / hors saisie). Filtrable."""
    try:
        sys.path.insert(0, str(ROOT / "tools"))
        import ref_matu
        rs = ref_matu.rows()
    except Exception as e:
        print("(référentiel du Collège indisponible :", e, ")")
        return 0
    lk = ref_matu.links(rs)
    ws = wb.create_sheet("Référentiel Collège", 1)
    ws.append(["Code", "Année", "Niveau", "Thème", "Notion du référentiel", "Compétence", "Notions de l'app rattachées", "État"])
    for c in ws[1]:
        c.font, c.fill = bold, head_fill
    lab = lambda n: (P.get(n.split("@")[0], {}).get("label", "") + " [" + n.split("@")[0] + "]").strip() + (" (niv. " + ", ".join(n.split("@")[1]) + ")" if "@" in n else "")
    for r in rs:
        L = lk[r["code"]]
        ws.append([r["code"], r["annee"], r["niveau"], r["theme"], r["notion"], r["competence"], " ; ".join(lab(n) for n in L), ref_matu.etat(r, L)])
    n = ws.max_row
    for st, col in {"couvert": "C6EFCE", "à faire": "FFC7CE", "hors saisie": "F2F2F2"}.items():
        ws.conditional_formatting.add(f"H2:H{n}", CellIsRule(operator="equal", formula=[f'"{st}"'], fill=PatternFill("solid", fgColor=col)))
    for col, w in zip("ABCDEFGH", [10, 7, 10, 18, 26, 70, 50, 12]):
        ws.column_dimensions[col].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = f"A1:H{n}"
    return n - 1


CO_COL = {"9e": "E", "10e": "F", "11e": "G"}  # colonnes des années dans l'onglet Référentiel CO


def onglet_referentiel_co(wb, bold, head_fill, P):
    """Onglet « Référentiel CO » (25.11, phase CO) : une ligne par item du PER (MSN 31–34) affiché dans « Mes compétences »
    d'un profil CO (tools/ref_co.py) : code, axe, champ du PER, intitulé court, années (x dans 9e, 10e, 11e), notions de
    l'app rattachées, état (couvert / hors saisie), texte du PER. Filtrable."""
    try:
        sys.path.insert(0, str(ROOT / "tools"))
        import ref_co
        rs = ref_co.rows()
    except Exception as e:
        print("(référentiel du CO indisponible :", e, ")")
        return 0
    ws = wb.create_sheet("Référentiel CO", 3)
    ws.append(["Code", "Axe", "Champ du PER", "Intitulé (app)", "9e", "10e", "11e", "Notions de l'app rattachées", "État", "Texte du PER"])
    for c in ws[1]:
        c.font, c.fill = bold, head_fill
    lab = lambda n: (P.get(n.split("@")[0], {}).get("label", "") + " [" + n.split("@")[0] + "]").strip() + (" (niv. " + ", ".join(n.split("@")[1]) + ")" if "@" in n else "")
    for r in rs:
        ws.append([r["code"], r["axe"] + " " + r["theme"], r["champ"], r["label"]] + ["x" if r["y1"] <= y <= r["y2"] else "" for y in (9, 10, 11)]
                  + [" ; ".join(lab(n) for n in r["links"]), ref_co.etat(r), r["per"]])
    n = ws.max_row
    for st, col in {"couvert": "C6EFCE", "hors saisie": "F2F2F2"}.items():
        ws.conditional_formatting.add(f"I2:I{n}", CellIsRule(operator="equal", formula=[f'"{st}"'], fill=PatternFill("solid", fgColor=col)))
    for col, w in zip("ABCDEFGHIJ", [9, 22, 24, 50, 5, 5, 5, 50, 12, 70]):
        ws.column_dimensions[col].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = f"A1:J{n}"
    return n - 1


def onglet_referentiel_mp(wb, bold, head_fill, P):
    """Onglet « Référentiel MP » (26.11, phase MP) : une ligne par objectif du plan d'études MP affiché dans « Mes
    compétences » d'un profil MP (tools/ref_mp.py) : code, année (MP 1re–4e), semestre, chapitre, statut (PEC, * ajouté
    par l'école, facultatif), intitulé de l'app, notions rattachées, état (couvert / à faire / hors saisie). Filtrable."""
    try:
        sys.path.insert(0, str(ROOT / "tools"))
        import ref_mp
        rs = ref_mp.rows()
    except Exception as e:
        print("(référentiel MP indisponible :", e, ")")
        return 0
    lk = ref_mp.links(rs)
    ws = wb.create_sheet("Référentiel MP", 4)
    ws.append(["Code", "Année", "Semestre", "Chapitre", "Statut", "Objectif (app)", "Notions de l'app rattachées", "État"])
    for c in ws[1]:
        c.font, c.fill = bold, head_fill
    lab = lambda n: (P.get(n.split("@")[0], {}).get("label", "") + " [" + n.split("@")[0] + "]").strip() + (" (niv. " + ", ".join(n.split("@")[1]) + ")" if "@" in n else "")
    an = lambda a: "MP " + ("1re" if a == "MP1" else a[2] + "e")
    for r in rs:
        L = lk[r["code"]]
        ws.append([r["code"], an(r["annee"]), r["semestre"], ref_mp.chapitre(r), r["statut"], ref_mp.court(r), " ; ".join(lab(n) for n in L), ref_mp.etat(r, L)])
    n = ws.max_row
    for st, col in {"couvert": "C6EFCE", "à faire": "FFC7CE", "hors saisie": "F2F2F2"}.items():
        ws.conditional_formatting.add(f"H2:H{n}", CellIsRule(operator="equal", formula=[f'"{st}"'], fill=PatternFill("solid", fgColor=col)))
    for col, w in zip("ABCDEFGH", [10, 8, 9, 30, 10, 70, 50, 12]):
        ws.column_dimensions[col].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = f"A1:H{n}"
    return n - 1


def onglet_referentiel_fr(wb, bold, head_fill, P):
    """Onglet « Référentiel France » (25.11, phase France) : une ligne par item officiel affiché dans « Mes compétences »
    d'un profil France (tools/ref_fr.py) : code, classe, domaine, thème ou chapitre, intitulé, type, notions de l'app
    rattachées, état (couvert / partiel / à faire / hors saisie). Filtrable."""
    try:
        sys.path.insert(0, str(ROOT / "tools"))
        import ref_fr
        xs = ref_fr.items()
    except Exception as e:
        print("(référentiel France indisponible :", e, ")")
        return 0
    ws = wb.create_sheet("Référentiel France", 2)
    ws.append(["Code", "Classe", "Domaine", "Thème / chapitre", "Intitulé officiel", "Type", "Notions de l'app rattachées", "État"])
    for c in ws[1]:
        c.font, c.fill = bold, head_fill
    lab = lambda n: (P.get(n, {}).get("label", "") + " [" + n + "]").strip()
    for x in xs:
        notions = " ; ".join(lab(n) for n in x["links"]) + ("".join(f" ; {n} (absente de l'app)" for n in x["absentes"]) if x["absentes"] else "")
        ws.append([x["show"], x["classe"], x["domaine"], x["theme"], x["texte"], x["type"], notions.strip(" ;"), ref_fr.etat(x)])
    n = ws.max_row
    for st, col in {"couvert": "C6EFCE", "partiel": "FFEB9C", "à faire": "FFC7CE", "hors saisie": "F2F2F2"}.items():
        ws.conditional_formatting.add(f"H2:H{n}", CellIsRule(operator="equal", formula=[f'"{st}"'], fill=PatternFill("solid", fgColor=col)))
    for col, w in zip("ABCDEFGH", [11, 7, 24, 26, 70, 11, 50, 12]):
        ws.column_dimensions[col].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = f"A1:H{n}"
    return n - 1

def main():
    d = inventaire()
    votes, comms = retours()
    keep = manuel()
    global RICH_B
    RICH_B = banques_riches()
    P = d["probe"]
    # votes : « notion · niveau d » et « lecon · niveau id » ; commentaires : code « notion-d-… » ou « lecon-id »
    v_q, v_l, c_q, c_l = {}, {}, {}, {}
    for k, x in votes.items():
        m = re.match(r"(\S+) · niveau (\S+)", k)
        if m and m.group(1) == "lecon":
            v_l[m.group(2)] = x
        elif m:
            v_q[(m.group(1), m.group(2))] = x
    for x in comms:
        code = str(x.get("code", ""))
        if code.startswith("lecon-"):
            c_l[code[6:]] = c_l.get(code[6:], 0) + 1
        else:
            p = code.split("-")
            if len(p) >= 2:
                c_q[(p[0], p[1])] = c_q.get((p[0], p[1]), 0) + 1

    wb = Workbook()
    syn = wb.active
    syn.title = "Synthèse"
    bold, head_fill = Font(bold=True), PatternFill("solid", fgColor="DCE6F8")
    fills = {"validé": "C6EFCE", "vu": "DDEBF7", "à corriger": "FFC7CE", "à faire": "F2F2F2"}
    for cl in d["classes"]:
        ws = wb.create_sheet(cl["name"])
        ws.append(COLS)
        for c in ws[1]:
            c.font, c.fill = bold, head_fill
        rows = cl["rows"]
        for k, row in enumerate(rows):
            n = P[row["id"]]
            comps = n["comps"] or [n["label"]] * 3
            act = "✓ dynamique" if n["active"] else ("curseur" if n["dyn"] else "à faire")
            vl, cnl = v_l.get(row["id"], {}), c_l.get(row["id"], 0)
            rl = " ".join(s for s in [f"{vl.get('up', 0)}👍" if vl.get("up") else "", f"{vl.get('down', 0)}👎" if vl.get("down") else "", f"{cnl}💬" if cnl else ""] if s)
            qs = [(NIV[l["d"]], comps[min(l["d"], 3) - 1], l) for l in n["lv"]]
            if n.get("prob"):
                qs.append(("Problème", comps[2], {"d": "P", **n["prob"], "err": ""}))
            for qn, comp, l in qs:
                ok = l["ok"] > 0
                gen = "✓" if ok else ("✗ " + l["err"][:30] if l["err"] else "✗")
                fig = "✓" if l["fig"] == l["ok"] and ok else (f"{l['fig']}/{l['ok']}" if l["fig"] else "—")
                key = (row["id"], str(l["d"]))
                vq = v_q.get(key, {})
                ctl, rem = keep.get((cl["name"], row["id"], qn), ("à faire", None))
                ws.append([row["chap"], n["label"], row["id"], qn, comp, "oui" if row["again"] else "", gen, l.get("forms"), fig,
                           "✓" if n["lesson"] else "—", act, rl, vq.get("up") or None, vq.get("down") or None,
                           c_q.get(key) or None, ctl or "à faire", rem])
                # Liens de contrôle (15.11) : trois tirages de la question dans l'app (…/#q-id-niveau-graine) et la leçon.
                lv = 4 if l["d"] in (4, "P") else l["d"]
                r = ws.max_row
                for j, seed in enumerate(["1", "2", "3"]):
                    c = ws.cell(r, 18 + j, f"ex. {j + 1}"); c.hyperlink = f"{SITE}#q-{row['id']}-{lv}-{seed}"; c.font = Font(color="1F4FD8", underline="single")
                if n["lesson"]:
                    c = ws.cell(r, 21, "leçon"); c.hyperlink = f"{SITE}#l-{row['id']}"; c.font = Font(color="1F4FD8", underline="single")
                # 24.11 : agents robustesse (/audit-niveau) : verdict du registre tools/niveau.json, sinon « à auditer »
                au = NIVREG.get(row["id"]) or {}
                au = (au.get("par_classe") or {}).get(cl["name"], au)  # 25.11 : verdict propre à la classe (audit 11e d'une notion partagée)
                ws.cell(r, 22, (au.get("verdict", "") + " (" + au.get("audit", "") + ")") if au else "à auditer")
            # Fin de chapitre : statut du test de préparation (évaluation d'entraînement, demande du 15.11).
            if k + 1 == len(rows) or rows[k + 1]["chap"] != row["chap"]:
                ids = [r["id"] for r in rows if r["chap"] == row["chap"]]
                mp = cl["name"].startswith("MP")
                cand = [c for c in RICH_B if not TRACK.get(c) or TRACK[c] == ("mp" if mp else "col")]
                cand.sort(key=lambda c: (-sum(i in RICH_B[c] for i in ids), not TRACK.get(c)))
                ch = next((c for c in cand if 2 * sum(i in RICH_B[c] for i in ids) >= len(ids)), None)
                sid = "sujet:" + row["chap"][:20]
                ctl, rem = keep.get((cl["name"], sid, "Test"), ("à faire", None))
                ws.append([row["chap"], "Test de préparation (évaluation)", sid, "Test", "Sujet type test : automatismes, exercices en situation, raisonnement", "",
                           ("✓ qualité (banque " + ch + ")") if ch else "✗ drill seulement", None, "", "", "", "", None, None, None, ctl or "à faire", rem])
                for c in ws[ws.max_row]:
                    c.fill = PatternFill("solid", fgColor="FFF2CC")
        last = ws.max_row
        for i, w in enumerate(WIDTH):
            ws.column_dimensions[chr(65 + i)].width = w
        ws.freeze_panes = "E2"
        ws.auto_filter.ref = f"A1:U{last}"
        dv = DataValidation(type="list", formula1='"' + ",".join(STATUTS) + '"', allow_blank=True)
        ws.add_data_validation(dv)
        dv.add(f"P2:P{last}")
        for s, col in fills.items():
            ws.conditional_formatting.add(f"P2:P{last}", CellIsRule(operator="equal", formula=[f'"{s}"'], fill=PatternFill("solid", fgColor=col)))
        ws.conditional_formatting.add(f"K2:K{last}", CellIsRule(operator="equal", formula=['"✓ dynamique"'], fill=PatternFill("solid", fgColor="C6EFCE")))
        ws.conditional_formatting.add(f"G2:G{last}", FormulaRule(formula=['LEFT(G2,1)="✗"'], fill=PatternFill("solid", fgColor="FFC7CE")))
        # Variété (14.11) : une seule forme de question = rouge, deux = orange
        ws.conditional_formatting.add(f"H2:H{last}", CellIsRule(operator="equal", formula=["1"], fill=PatternFill("solid", fgColor="FFC7CE")))
        ws.conditional_formatting.add(f"H2:H{last}", CellIsRule(operator="equal", formula=["2"], fill=PatternFill("solid", fgColor="FFEB9C")))
        # chapitre en gras au premier rang de chaque chapitre
        prev = None
        for r in range(2, last + 1):
            if ws.cell(r, 1).value != prev:
                ws.cell(r, 1).font = bold
                prev = ws.cell(r, 1).value
            else:
                ws.cell(r, 1).font = Font(color="999999")

    n_c, n_non = onglet_commentaires(wb, comms, bold, head_fill)
    n_r = onglet_robot(wb, bold, head_fill)
    vol = onglet_volumes(wb, bold, head_fill)
    js = onglet_jesais(wb, bold, head_fill)  # 09.12 : « Je sais… » par classe, questions et visualisations
    n_ch = onglet_chantiers(wb, bold, head_fill)
    n_ref = onglet_referentiel(wb, bold, head_fill, P)
    n_reffr = onglet_referentiel_fr(wb, bold, head_fill, P)
    n_refco = onglet_referentiel_co(wb, bold, head_fill, P)
    n_refmp = onglet_referentiel_mp(wb, bold, head_fill, P)
    # Synthèse : formules (se met à jour quand l'utilisateur change « Contrôlé »)
    syn.append(["Classe", "Notions", "Questions", "Leçons actives", "% notions actives", "Validées", "À corriger", "Vues", "% validé", "Questions à 1 forme", "Tests de qualité", "Compétences du référentiel (couvertes / total)"])
    for c in syn[1]:
        c.font, c.fill = bold, head_fill
    for i, cl in enumerate(d["classes"], start=2):
        t = f"'{cl['name']}'!"
        notions = len(cl["rows"])
        actives = sum(1 for r in cl["rows"] if P[r["id"]]["active"])
        syn.append([cl["name"], notions, f"=COUNTA({t}C:C)-1", actives, f"=D{i}/B{i}",
                    f'=COUNTIF({t}P:P,"validé")', f'=COUNTIF({t}P:P,"à corriger")', f'=COUNTIF({t}P:P,"vu")', f"=F{i}/C{i}", f"=COUNTIF({t}H:H,1)", f'=COUNTIF({t}G:G,"✓ qualité*")&" / "&COUNTIF({t}D:D,"Test")',
                    # 26.11 : une notion de l'app couvre plusieurs compétences officielles ; on montre aussi les compétences
                    # (onglet Référentiel Collège) pour ne pas comparer notions et compétences (1re–4e Collège seulement).
                    (f"=COUNTIFS('Référentiel Collège'!B:B,\"{cl['name']}\",'Référentiel Collège'!H:H,\"couvert\")&\" / \"&COUNTIF('Référentiel Collège'!B:B,\"{cl['name']}\")" if cl["name"] in ("1re", "2e", "3e", "4e")
                     # 25.11 (phase CO) : 9e–11e = items du PER qui couvrent l'année (colonnes E, F, G de l'onglet Référentiel CO).
                     else f"=COUNTIFS('Référentiel CO'!{CO_COL[cl['name']]}:{CO_COL[cl['name']]},\"x\",'Référentiel CO'!I:I,\"couvert\")&\" / \"&COUNTIF('Référentiel CO'!{CO_COL[cl['name']]}:{CO_COL[cl['name']]},\"x\")" if cl["name"] in CO_COL and n_refco
                     # 26.11 (phase MP) : MP 1re–4e = objectifs du plan d'études MP de l'année (onglet Référentiel MP).
                     else f"=COUNTIFS('Référentiel MP'!B:B,\"{cl['name']}\",'Référentiel MP'!H:H,\"couvert\")&\" / \"&COUNTIF('Référentiel MP'!B:B,\"{cl['name']}\")" if cl["name"].startswith("MP") and n_refmp else "")])
        syn[f"E{i}"].number_format = syn[f"I{i}"].number_format = "0%"
    syn.append([])
    syn.append([f"Commentaires des testeurs : {n_c}, dont {n_non} non traités (onglet Commentaires, lignes en jaune)."])
    syn.append([f"Chantiers du projet : {n_ch} (onglet Chantiers, source tools/chantiers.tsv)."])
    syn.append([f"Référentiel du Collège : {n_ref} compétences officielles, rattachement aux notions de l'app (onglet Référentiel Collège)."])
    syn.append([f"Référentiel du CO : {n_refco} items du PER (MSN 31–34, 9e–11e), rattachement aux notions de l'app (onglet Référentiel CO)."])
    syn.append([f"Référentiel MP : {n_refmp} objectifs du plan d'études MP (MP 1re–4e, semestres 1 à 8), rattachement aux notions de l'app (onglet Référentiel MP)."])
    syn.append([f"Référentiel France : {n_reffr} items officiels (6e–Tle), rattachement aux notions de l'app (onglet Référentiel France)."])
    if vol:
        syn.append([f"Volumes de questions par classe (Suisse et France) : onglet Volumes, mesure du {vol['date']} ({vol['notions']} notions)."])
    if js:
        syn.append([f"PORTE D'ENTRÉE (09.12) : couverture par les « Je sais… » ({js['date']}, {len(js['lignes'])} lignes) — formes, niveaux, défi 4, leçon active, figures, audit, visualisations : onglets « Je sais… » et « Je sais… (détail) »."])
    syn.append([f"Élève-robot : {n_r} problème(s) dans le dernier rapport (onglet Robot ; nouveaux en jaune)."])
    syn.append(["Statuts « Contrôlé » : à faire → vu → à corriger → validé. Colonnes automatiques recalculées par tools/suivi.py ; Contrôlé et Remarque conservés."])
    for col, w in zip("ABCDEFGHIJK", [12, 9, 10, 14, 16, 9, 11, 7, 9, 18, 14]):
        syn.column_dimensions[col].width = w
    if "Volumes" in wb.sheetnames:  # 07.12 : juste après la Synthèse
        wb.move_sheet("Volumes", offset=1 - wb.sheetnames.index("Volumes"))
    if "Compétences (formes)" in wb.sheetnames:
        wb.move_sheet("Compétences (formes)", offset=2 - wb.sheetnames.index("Compétences (formes)"))
    for i, nm in enumerate(("Je sais…", "Je sais… (détail)"), start=1):  # 09.12 : porte d'entrée, juste après la Synthèse
        if nm in wb.sheetnames:
            wb.move_sheet(nm, offset=i - wb.sheetnames.index(nm))
    OUT.parent.mkdir(exist_ok=True)
    wb.save(OUT)
    tot = sum(1 for c, r in keep.values() if (c and c != "à faire") or r)
    print(f"{OUT.relative_to(ROOT)} : " + ", ".join(f"{c['name']} {len(c['rows'])} notions" for c in d["classes"]) + f" ; {tot} statuts ou remarques conservés ; commentaires : {n_c}, dont {n_non} non traités")


if __name__ == "__main__":
    main()
