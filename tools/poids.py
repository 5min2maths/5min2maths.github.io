#!/usr/bin/env python3
"""Poids du code publié et contrôle d'ordre (27.11, agents poids et ordre ; rapport tools/poids.md).

Usage :
  python3 tools/poids.py taille [DOSSIER…]   → taille brute / gzip de chaque fichier de docs/ (ou des dossiers donnés)
                                               et de ce qu'un élève télécharge avant son premier écran, par classe
  python3 tools/poids.py ordre [--profils 11,12mp,fr8] [--dossier DOCS] [--rapide N]   (alias : empreinte)
        --rapide N (27.11, niveau rapide de tools/publier.sh) : toutes les classes, premier écran seulement (ni « tout le
          code », ni après le paquet x), empreinte des questions sur une notion sur N (catalogue et registres complets).
        → contrôle de la suite (tools/run_tests.sh) : pour chaque classe, la version publiée chargée par son vrai
          chargeur exécute exactement les segments de la classe, dans l'ordre des sources, tous avant le lancement de
          l'app et rien après (sauf le paquet « x » à la demande) ; empreinte (Engine.make à graines fixes, niveaux 1–4,
          leçons, catalogue, registres restreints à la classe) identique à celle des sources dans l'ordre de build.py
          (= dist/ et pages de test), au premier écran et après le paquet x ; tout le code (liens #q-…) = sources,
          registres complets compris ; nouvel élève : code commun seul.
Sortie : « ok … » / « ÉCHEC … » ; code de retour 1 en cas d'échec. Un seul Chromium à la fois (verrou des tests ;
M2M_VERROU_TENU=1 quand l'appelant le tient déjà).
"""
import gzip, json, os, re, subprocess, sys, tempfile, hashlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
LOCK = "/tmp/5m2m_tests_v2.lock"

# Profils mesurés (clé courte → profil de l'app). need() = règle du chargeur de build.py.
PROFILS = {
    "nouveau": None,
    "9": {"system": "CH", "grade": 9, "track": "college"},
    "10": {"system": "CH", "grade": 10, "track": "college"},
    "11": {"system": "CH", "grade": 11, "track": "college"},
    "12": {"system": "CH", "grade": 12, "track": "college"},
    "13": {"system": "CH", "grade": 13, "track": "college"},
    "14": {"system": "CH", "grade": 14, "track": "college"},
    "15": {"system": "CH", "grade": 15, "track": "college"},
    "12mp": {"system": "CH", "grade": 12, "track": "mp"},
    "13mp": {"system": "CH", "grade": 13, "track": "mp"},
    "14mp": {"system": "CH", "grade": 14, "track": "mp"},
    "15mp": {"system": "CH", "grade": 15, "track": "mp"},
    **{"fr%d" % g: {"system": "FR", "grade": g} for g in range(6, 13)},
}
NOMS = {"nouveau": "Nouvel élève (écran d'entrée)", "11": "11e (CO)", "12": "1re Collège", "13mp": "MP 2e", "fr8": "4e France"}


def chargeur(dossier):
    """Segments du chargeur de index.html (27.11, agent ordre) : S (noms), C (segments de chaque classe), X (paquet x),
    U (code commun, nouvel élève). Ancienne construction (app.js + p-*.js) : None."""
    page = (Path(dossier) / "index.html").read_text()
    m = re.search(r'var V = "[^"]*", S = (\[.*?\]|\d+), C = (\{.*?\}), X = (\[.*?\]), U = (\[.*?\]),', page)
    if not m:
        return None
    S = json.loads(m.group(1))  # 07.12 soir : le chargeur ne donne plus que le nombre de segments (noms s00.js, s01.js…)
    if isinstance(S, int): S = ["s%02d.js" % i for i in range(S)]
    k = re.search(r', K = (\{.*?\}), T = ', page)  # 08.12 : chapitres différés (segment → notions), chargés à la demande
    K = {int(i): v.split() if isinstance(v, str) else v for i, v in json.loads(k.group(1)).items()} if k else {}
    C = json.loads(m.group(2))  # 09.12 : plages « 0-30,36-43,55 » (build.py plages)
    dec = lambda v: v if isinstance(v, list) else [x for r in v.split(",") if r for x in range(int(r.split("-")[0]), int(r.split("-")[-1]) + 1)]
    C = {c: dec(v) for c, v in C.items()}
    return {"S": S, "C": C, "X": json.loads(m.group(3)), "U": json.loads(m.group(4)), "K": K}


def cle(p):
    """Même règle que cle() du chargeur."""
    if not p:
        return None
    if p["system"] == "FR":
        return "FR6" if p["grade"] == 6 else "FR5" if p["grade"] == 7 else "FR4" if p["grade"] == 8 else "FR3" if p["grade"] == 9 else "FRc" if p["grade"] <= 9 else "FR10" if p["grade"] == 10 else "FR11" if p["grade"] == 11 else "FR12" if p["grade"] == 12 else "FRl"  # 02.12 : France collège / lycée ; 03.12 soir : 6e seule (FR6)
    return str(p["grade"]) + ("mp" if p.get("track") == "mp" and p["grade"] >= 12 else "")


def premier(ch, p, tout_vu=False):
    """Fichiers téléchargés avant le premier écran pour le profil p : élève de la classe sans chapitre en cours ni notion
    travaillée (08.12 : chapitres différés exclus) ; tout_vu : tous les chapitres de la classe (élève qui les a tous vus)."""
    L = ch["C"].get(cle(p)) if p else ch["U"]
    if L is None:
        L = list(range(len(ch["S"])))
    if not tout_vu:
        L = [i for i in L if i not in ch.get("K", {})]
    return ["index.html"] + [ch["S"][i] for i in L] + ["start.js"]


def gz(b):
    return len(gzip.compress(b, 9))


def taille(dossiers):
    for d in dossiers:
        d = Path(d)
        print(f"\n== {d}")
        fs = sorted(list(d.glob("*.js")) + [d / "index.html"], key=lambda p: -p.stat().st_size)
        tot = [0, 0]
        print(f"{'fichier':14s}{'brut Ko':>9s}{'gzip Ko':>9s}")
        for f in fs:
            b = f.read_bytes()
            tot[0] += len(b); tot[1] += gz(b)
            print(f"{f.name:14s}{len(b) / 1024:9.0f}{gz(b) / 1024:9.0f}")
        print(f"{'total':14s}{tot[0] / 1024:9.0f}{tot[1] / 1024:9.0f}")
        ch = chargeur(d)
        if ch is None:
            print("(ancienne construction : app.js + paquets p-*.js)"); continue
        print(f"\nAvant le premier écran (index.html + segments de la classe + start.js) :")
        for k in PROFILS:
            fichiers = premier(ch, PROFILS[k])
            b = [(d / f).read_bytes() for f in fichiers]
            tv = premier(ch, PROFILS[k], True)
            tvs = "" if tv == fichiers else f"   tous chapitres vus : {sum(gz((d / f).read_bytes()) for f in tv) / 1024:.0f} Ko gzip ({len(tv) - len(fichiers)} chapitres différés)"
            print(f"  {NOMS.get(k, k):32s}{sum(map(len, b)) / 1024:7.0f} Ko brut{sum(map(gz, b)) / 1024:7.0f} Ko gzip   ({len(fichiers) - 2} segments){tvs}")


# ---------------------------------------------------------------- empreinte
EMPREINTE_JS = r"""
function H(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
function G(n) { try { return (0, eval)("typeof " + n + " === 'undefined' ? undefined : " + n); } catch (e) { return undefined; } }
function J(v) { try { return JSON.stringify(v, (k, x) => typeof x === "function" ? "fn" : x); } catch (e) { return "E:" + e.message; } }
function empreinte(profil, pas) {
  const out = { reg: {}, q: {}, cat: null, err: [] };
  for (const n of ["NOTIONS", "LESSONS", "LESSONS_V2", "ACTIVE", "RICH", "VAR", "VARX", "PROBX", "HINTS", "COMPS", "PREREQ", "FINE", "HISTOIRE", "CURIEUX", "REF", "REFS"]) {
    const v = G(n); if (v === undefined) continue;
    out.reg[n] = Object.keys(v).length + ":" + H(Object.keys(v).sort().join(",")) + ":" + H(J(v));
  }
  const GENv = G("GEN"), hp = G("hasProb");
  let ids;
  if (profil) { const cat = Engine.catalog(profil); ids = cat.map((x) => x.id); out.cat = H(cat.map((x) => [x.id, x.label, x.theme, x.defaultStatus, x.current, J(placeOf(x, profil))].join("|")).join("\n")) + ":" + ids.length; }
  else ids = Object.keys(GENv).sort();
  const st = profil ? Engine.newState(profil) : null;
  if (st) for (const id of ids) st.notions[id] = Engine.newNotion("vu");
  /* 27.11 (tests à deux niveaux) : niveau rapide = une notion sur `pas` (même échantillon des deux côtés) */
  const qids = pas > 1 ? ids.filter((_, i) => i % pas === 0) : ids;
  for (const id of qids) {
    if (!GENv[id]) { out.q[id] = "absent"; continue; }
    const h = [];
    for (const lv of [1, 2, 3, 4]) {
      if (lv === 4 && !hp(id)) continue;
      for (const s of [1, 2, 7]) {
        try { h.push(H(J(st ? Engine.make(st, id, lv, s) : Engine.build(id, lv, s)))); } catch (e) { h.push("E:" + e.message); }
      }
    }
    const L = G("LESSONS"), A = G("ACTIVE");
    h.push("L" + (L && L[id] ? H(J(L[id])) : "-"), "A" + (A && A[id] ? "1" : "-"));
    out.q[id] = h.join(",");
  }
  /* 27.11 (agent ordre) : registres restreints aux notions de la classe (leçons, défis, séries riches, indices…) ; les
     fonctions comptent pour "fn" (leur texte change avec la minification de docs/). */
  if (profil) { const S = new Set(ids); out.regc = {};
  /* 02.12 (/entretien poids, contenu de classe découpé) : aussi les registres par notion des compétences et du Jour J
     (COMPS) et les compléments PROB_EXTRA, HINTS_EXTRA, LESSONS_EXTRA, que les modules de chapitre remplissent. TECH (grille
     du Jour J) n'y est pas : les morceaux réservés à une classe (11o, 9s, 10s) y posent les techniques de leur classe, il
     diffère déjà des sources pour les autres classes (à revoir). */
    for (const n of ["NOTIONS", "LESSONS", "LESSONS_V2", "ACTIVE", "RICH", "VAR", "VARX", "PROBX", "HINTS", "PREREQ", "GEN", "PROB", "COMPS", "PROB_EXTRA", "HINTS_EXTRA", "LESSONS_EXTRA"]) {
      const v = G(n); if (v === undefined || v === null) continue;
      /* NOTIONS : pour une classe suisse, sans les champs propres à la France (FR, againFR, labelFR, labelG (04.12) : lus seulement pour
         un profil France, src/engine.js) ; les fichiers fr_* les posent aussi sur les notions suisses. */
      if (Array.isArray(v)) out.regc[n] = H(J(v.filter((x) => x && S.has(x.id)).map((x) => profil.system === "FR" ? x : Object.fromEntries(Object.entries(x).filter(([k]) => !["FR", "againFR", "labelFR", "labelG"].includes(k))))));
      /* 01.12 : VAR / VARX : seulement les variantes utilisables par la classe (même règle que le moteur, src/engine.js :
         une fonction marquée f.co ne sert qu'aux classes du CO listées) ; une variante réservée à la 10e posée dans le paquet
         « 10s » est inerte en 9e et en 11e, sa présence dans les sources n'y change rien. */
      /* 03.12 soir (/contenu, 6e française) : même règle pour f.fr (classes françaises, morceau « fr6 » de fr_act.js). */
      else if (n === "VAR" || n === "VARX") { const own = (f) => !(f && (f.co || f.fr)) || (!!f.co && profil.system === "CH" && profil.track !== "mp" && f.co.includes(profil.grade)) || (!!f.fr && profil.system === "FR" && f.fr.includes(profil.grade));
        const use = (k) => Object.fromEntries(Object.entries(v[k] || {}).map(([lv, a]) => [lv, Array.isArray(a) ? a.filter(own) : a]).filter(([, a]) => !Array.isArray(a) || a.length)); /* niveaux vides retirés */
        out.regc[n] = H(Object.keys(v).filter((k) => S.has(k) && Object.keys(use(k)).length).sort().map((k) => k + "=" + J(use(k))).join("\n")); }
      /* 01.12 soir (/contenu, défis de 9e dans le paquet 9s) : PROBX, même règle : un défi dont la fonction porte f.co ne sert
         qu'aux classes listées (src/riche_9.js, PX9). */
      /* 04.12 après-midi (/contenu, défis du collège français) : un défi dont la fonction porte f.fr ne sert qu'aux classes FR listées */
      else if (n === "PROBX") { const own = (f) => (!(f && f.co) || (profil.system === "CH" && profil.track !== "mp" && f.co.includes(profil.grade))) && (!(f && f.fr) || (profil.system === "FR" && f.fr.includes(profil.grade)));
        out.regc[n] = H(Object.keys(v).filter((k) => S.has(k) && Array.isArray(v[k]) && v[k].some(own)).sort().map((k) => k + "=" + J(v[k].filter(own))).join("\n")); }
      else out.regc[n] = H(Object.keys(v).filter((k) => S.has(k)).sort().map((k) => k + "=" + J(v[k])).join("\n"));
    } }
  /* 01.12 (programme du 30.11 soir) : sujets RICH que la classe peut recevoir (mêmes règles que richChapter : filière,
     classes réservées, au moins une notion du catalogue), tirés à graines fixes. Avant, RICH n'entrait dans l'empreinte
     que restreint aux clés de notions (les banques ont d'autres clés : pr10, ang11…) et ses fonctions comptaient « fn » :
     une banque absente d'un paquet (cas du 30.11, riche_11c.js) passait inaperçue. */
  /* 11.12 (/entretien, defis.js par classe) : défis (DEFIS) chargés et générateurs (GEN) ; contrôle dans ordre() : aucun défi des
     sources ne manque à une classe qui a son générateur (seule condition d'enregistrement, fin de src/defis.js). */
  { const Dv = G("DEFIS"), Gv = G("GEN"); out.dfx = { defis: Dv ? Object.keys(Dv) : null, gen: Gv ? Object.keys(Gv) : [] }; }
  const RICHv = G("RICH"), Rv = G("R");
  if (profil && RICHv && Rv) { const S = new Set(ids); out.rich = {};
    const tr = profil.track === "mp" && profil.grade >= 12 ? "mp" : profil.grade >= 12 ? "col" : null;
    for (const [k, c] of Object.entries(RICHv)) {
      if (!c || !Array.isArray(c.ids) || !c.ids.some((x) => S.has(x))) continue;
      if ((c.track === "mp" && tr !== "mp") || (c.track === "col" && tr === "mp")) continue;
      if (c.grades && !(profil.system === "CH" && profil.track !== "mp" && c.grades.includes(profil.grade))) continue;
      if (c.min && profil.system === "CH" && profil.grade < c.min) continue;
      const h = [J([c.ids, c.label, c.minutes, c.minA])];
      for (const part of ["ex", "raison"]) for (const [j, f] of Object.entries(c[part] || {})) for (const sd of [1, 2]) {
        try { Rv.seed(sd); h.push(part + j + ":" + H(J(f()))); } catch (e) { h.push(part + j + ":E:" + e.message); } }
      out.rich[k] = H(h.join(","));
    } }
  return out;
}
"""

BLOQUE = r"""<script>
window.MathJax = { typesetPromise: () => Promise.resolve() };
window.__m2mTest = 1;
/* on garde le chargeur, mais on n'ouvre pas l'app (start.js) ni MathJax ; on note les segments exécutés au moment où
   le chargeur lance l'app (window.__startAt) */
(function () { const ap = Node.prototype.appendChild;
  Node.prototype.appendChild = function (n) { const src = n && n.tagName === "SCRIPT" ? n.getAttribute("src") || "" : "";
    if (/(^|\/)start\.js/.test(src)) { window.__startAt = (window.__segs || []).slice(); return n; }
    if (/vendor\/mathjax/.test(src)) return n;
    return ap.call(this, n); }; })();
window.addEventListener("error", (e) => (window.__errs = window.__errs || []).push(String(e.message) + " " + (e.filename || "").split("/").pop() + ":" + e.lineno));
</script>"""


def page_docs(dossier, profil, tout=False, apres_x=False, pas=1):
    """docs/ chargé par son vrai chargeur pour un élève de profil `profil` (ou tout le code : tout=True, comme un lien
    #q-…) ; empreinte au moment où l'app démarrerait, ou (apres_x) après le paquet « x » ajouté à la demande. Une
    empreinte par page : des générateurs gardent une mémoire (anti-répétition), une 2e empreinte dans la même page
    diffère."""
    d = Path(dossier).resolve()
    html = (d / "index.html").read_text()
    loader = re.search(r'(<script>\s*\(function \(\) \{\s*(?:// Chargement dans l.ordre des sources[^\n]*\s*)?(?://[^\n]*\s*)*var V = ".*?</script>)', html, re.S).group(1)  # 07.12 soir : chargeur minifié (sans commentaires)
    pre = ("<script>try { localStorage.clear(); sessionStorage.clear(); %s %s } catch (e) {}</script>"
           % ("localStorage.setItem('5m2m.v1', JSON.stringify({ profile: %s }));" % json.dumps(profil) if profil else "",
              "sessionStorage.setItem('m2m-ordre', '{\"tout\":1}');" if tout else ""))
    return ('<!doctype html><meta charset="utf-8"><base href="file://%s/"><main id="app"></main>' % d + pre + BLOQUE + loader
            + "<pre id=out>en cours</pre><script>" + EMPREINTE_JS + """
const __P = %s, __X = %s, __PAS = %d, __t0 = Date.now();
const __fin = (o) => { document.getElementById("out").textContent = JSON.stringify(o); };
(function __attend() {
  if (!window.__startAt) { if (Date.now() - __t0 > 60000) return __fin({ echec: "le chargeur n'a pas lancé l'app : " + ((document.getElementById("app") || {}).textContent || "").slice(0, 80) }); return setTimeout(__attend, 20); }
  const startAt = window.__startAt;
  setTimeout(() => { /* rien d'autre ne s'exécute après le lancement de l'app (plus de paquets en arrière-plan) */
    const apres = window.__segs.slice();
    /* 08.12 : chapitres différés de la classe chargés à la demande (comme un élève qui y va), APRÈS le lancement de l'app */
    /* catalogue (libellés, chapitres, statuts) et leçons au premier écran, AVANT les chapitres différés : ce que voit l'élève */
    const cat0 = __P ? H(Engine.catalog(__P).map((x) => [x.id, x.label, x.theme, x.defaultStatus, x.current, J(placeOf(x, __P)), Engine.themeLabel(Engine.themeKey(__P, x.id), __P)].join("|")).join("\\n")) : null;
    (window.loadChap ? window.loadChap(null) : Promise.resolve()).then(() => (__X ? window.loadPack("x") : Promise.resolve())).then(() => { const o = empreinte(__P, __PAS); o.startAt = startAt; o.apres = apres; o.cat0 = cat0; o.mode = window.__m2mMode(); o.x = window.__segs.slice();
      o.err = window.__errs || []; __fin(o); }, (e) => __fin({ echec: "paquet x : " + e.message }));
  }, 3000);
})();
</script>""" % (json.dumps(profil), json.dumps(apres_x), pas))


CHAP_JS = r"""
const REGS = ["VAR", "VARX", "PROBX", "TECH", "COMPS", "HINTS", "LESSONS", "LESSONS_V2", "ACTIVE", "PROB", "PROB_EXTRA", "HINTS_EXTRA", "LESSONS_EXTRA", "GEN", "PREREQ", "FINE", "RICH", "NOTIONS"];
function Jf(v) { try { return JSON.stringify(v, (k, x) => typeof x === "function" ? "fn:" + H(String(x)) + ":" + Object.keys(x).join(",") : x); } catch (e) { return "E:" + e.message; } }
function snap() { const o = {}; for (const n of REGS) { const v = G(n); if (!v) continue;
  if (Array.isArray(v)) { for (const x of v) if (x && x.id) o[n + "." + x.id] = H(String(Jf(x))); o[n + ".#"] = v.length; continue; }
  for (const k of Object.keys(v)) o[n + "." + k] = H(String(Jf(v[k]))); } return o; }
"""


def page_chap(dossier, profil, etat):
    """08.12 (chapitres à la demande) : docs/ chargé pour un élève de profil `profil` et d'état `etat` (notions, now) ; segments
    exécutés avant l'app, puis chaque chapitre différé chargé l'un après l'autre (loadChap) : clés de registres changées."""
    d = Path(dossier).resolve()
    html = (d / "index.html").read_text()
    loader = re.search(r'(<script>\s*\(function \(\) \{\s*(?:// Chargement dans l.ordre des sources[^\n]*\s*)?(?://[^\n]*\s*)*var V = ".*?</script>)', html, re.S).group(1)
    st = dict(etat, profile=profil)
    pre = "<script>try { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('5m2m.v1', %s); } catch (e) {}</script>" % json.dumps(json.dumps(st))
    return ('<!doctype html><meta charset="utf-8"><base href="file://%s/"><main id="app"></main>' % d + pre + BLOQUE + loader
            + "<pre id=out>en cours</pre><script>" + EMPREINTE_JS + CHAP_JS + """
const __t0 = Date.now(), __fin = (o) => { document.getElementById("out").textContent = JSON.stringify(o); };
(function __attend() {
  if (!window.__startAt) { if (Date.now() - __t0 > 60000) return __fin({ echec: "le chargeur n'a pas lancé l'app" }); return setTimeout(__attend, 20); }
  const startAt = window.__startAt, K = window.__ordre.K, pas = [];
  setTimeout(async () => {
    try {
      const L = Object.keys(K).map(Number).sort((a, b) => a - b).filter((i) => window.__segs.indexOf(i) < 0 && window.__ordre.C && Object.values(window.__ordre.C).some((c) => c.indexOf(i) >= 0));
      for (const i of L) { if (window.__segs.indexOf(i) >= 0) continue;
        const a = snap(), avant = window.__segs.slice(); await window.loadChap(K[i]); const b = snap();
        const nouveaux = window.__segs.filter((j) => avant.indexOf(j) < 0), ids = new Set(nouveaux.flatMap((j) => K[j] || []));
        const ch = Object.keys(Object.assign({}, a, b)).filter((k) => a[k] !== b[k]);
        pas.push({ seg: i, charges: nouveaux, hors: ch.filter((k) => !ids.has(k.slice(k.indexOf(".") + 1)) && !(k.startsWith("RICH.") && [...ids].some((x) => /^RICH_/.test(x)))), n: ch.length, ok: window.chapOk(K[i]) }); }
      __fin({ startAt, pas, err: window.__errs || [], tout: window.chapOk(null) });
    } catch (e) { __fin({ echec: String(e) }); }
  }, 2000);
})();
</script>""")


def chapitres(dossier, k, note):
    """08.12 : contrôles des chapitres différés de la classe k (tools/poids.md § « Chapitres à la demande »)."""
    ch = chargeur(dossier); p = PROFILS[k]; C = ch["C"].get(cle(p)) or []; K = ch["K"]
    mes = [i for i in C if i in K]
    if not mes: return
    # 1. aucun chapitre au premier écran sans notion travaillée ; chaque chapitre ne touche que ses notions déclarées
    o = chromium(page_chap(dossier, p, {"notions": {}}), 300000)
    if "echec" in o: note(False, "%s chapitres : %s" % (k, o["echec"])); return
    note(not any(i in K for i in o["startAt"]) and o["tout"] and not o["err"] and all(x["ok"] and not x["hors"] for x in o["pas"]),
         "%s chapitres : %d différés, aucun avant le premier écran sans notion travaillée ; chargés un à un, chaque chapitre ne touche que ses notions déclarées%s%s"
         % (k, len(mes), "".join(" ; segment %d (%s) touche %s" % (x["seg"], x["charges"], x["hors"][:6]) for x in o["pas"] if x["hors"]),
            ", erreurs JS : %s" % o["err"][:3] if o["err"] else ""))
    # 2. élève avec un chapitre en classe et une notion déjà travaillée : ces chapitres (et les antérieurs qui partagent une notion) avant le premier écran
    # 08.12 (chapitres à la demande 2) : pseudo-notion « RICH_… » = chapitre de banques RICH (préparation seulement) : jamais au
    # premier écran, sauf avec ses voisins de fermeture ; l'élève type prend ses notions dans les chapitres de vraies notions
    reel = [i for i in mes if not all(n.startswith("RICH_") for n in K[i])]
    if not reel: return
    a, b = K[reel[-1]][0], K[reel[0]][0]
    o = chromium(page_chap(dossier, p, {"notions": {b: {"status": "vu", "seen": 3}}, "now": {"ids": [a], "since": "2026-12-01"}}), 300000)
    if "echec" in o: note(False, "%s chapitres (élève en cours) : %s" % (k, o["echec"])); return
    pris = [i for i in o["startAt"] if i in K]
    note(reel[0] in pris and reel[-1] in pris and not any(all(n.startswith("RICH_") for n in K[i]) for i in pris) and all(any(n in (a, b) for n in K[i]) or any(j > i and set(K[i]) & set(K[j]) for j in pris) for i in pris) and not o["err"],
         "%s chapitres (en classe : %s, déjà travaillée : %s) : avant le premier écran %s" % (k, a, b, pris))


def page_src(profil, pas=1):
    """Sources dans l'ordre de build.py (= dist/ et pages de test) : empreinte du profil (None = tout), page neuve."""
    src = (ROOT / "build.py").read_text()
    js = json.loads("[" + re.search(r"^JS = \[(.*?)\]", src, re.M | re.S).group(1) + "]")
    js = [f for f in js if f != "app.js"]
    return ('<!doctype html><meta charset="utf-8"><main id="app"></main><script>try { localStorage.clear(); } catch (e) {}</script>' + BLOQUE
            + "".join('<script src="file://%s/src/%s"></script>' % (ROOT, f) for f in js)
            + "<pre id=out>en cours</pre><script>" + EMPREINTE_JS
            + "const __o = empreinte(%s, %d), __P = %s; __o.cat0 = __P ? H(Engine.catalog(__P).map((x) => [x.id, x.label, x.theme, x.defaultStatus, x.current, J(placeOf(x, __P)), Engine.themeLabel(Engine.themeKey(__P, x.id), __P)].join('|')).join('\\n')) : null; __o.err = window.__errs || []; document.getElementById('out').textContent = JSON.stringify(__o);</script>" % (json.dumps(profil), pas, json.dumps(profil)))


def chromium(html, budget=120000):
    import fcntl
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, dir=ROOT / "tests", prefix="_poids_") as f:
        f.write(html); p = f.name
    try:
        with open(LOCK, "w") as lk:
            if not os.environ.get("M2M_VERROU_TENU"):  # dans tools/run_tests.sh, le verrou est déjà tenu par la série
                fcntl.flock(lk, fcntl.LOCK_EX)
            r = subprocess.run(["timeout", "-k", "5", "400", "nice", "chromium", "--headless", "--disable-gpu", "--no-sandbox",
                                "--allow-file-access-from-files", "--virtual-time-budget=%d" % budget, "--dump-dom", "file://" + p],
                               capture_output=True, text=True, pass_fds=())
    finally:
        os.unlink(p)
    m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
    t = m.group(1) if m else ""
    import html as H
    t = H.unescape(t)
    try:
        return json.loads(t)
    except Exception:
        return {"echec": t[:300] or "page sans résultat"}


def compare(a, b, registres=True):
    """Différences entre deux empreintes : questions, leçons, catalogue, registres restreints à la classe (regc) et,
    si registres, registres complets."""
    diff = []
    if registres:
        for k in sorted(set(a.get("reg", {})) | set(b.get("reg", {}))):
            if a["reg"].get(k) != b["reg"].get(k):
                diff.append("registre " + k)
    for k in sorted(set(a.get("regc") or {}) | set(b.get("regc") or {})):
        if (a.get("regc") or {}).get(k) != (b.get("regc") or {}).get(k):
            diff.append("registre de la classe " + k)
    if a.get("cat") != b.get("cat"):
        diff.append("catalogue")
    if a.get("cat0") != b.get("cat0"):  # 08.12 : catalogue vu au premier écran, avant les chapitres différés
        diff.append("catalogue au premier écran")
    ra, rb = a.get("rich") or {}, b.get("rich") or {}
    for k in sorted(set(ra) | set(rb)):  # 01.12 : sujets de préparation (banques RICH) de la classe
        if ra.get(k) != rb.get(k):
            diff.append("sujet RICH " + k + ("" if k in ra and k in rb else " (absent " + ("de la version publiée" if k in ra else "des sources") + ")"))
    qa, qb = a.get("q", {}), b.get("q", {})
    for k in sorted(set(qa) | set(qb)):
        if qa.get(k) != qb.get(k):
            diff.append(k)
    return diff


def ordre(profils, dossier=DOCS, pas=1):
    """Contrôle de la suite (27.11, agent ordre) : pour chaque classe, la version publiée (dossier) exécute exactement les
    segments de la classe, dans l'ordre des sources, tous avant le lancement de l'app, rien après (sauf le paquet x à la
    demande), et donne la même empreinte que les sources (questions, leçons, catalogue, registres de la classe), au
    premier écran comme après le paquet x ; tout le code (liens #q-…) = les sources, registres complets compris."""
    res, echec = [], False

    def note(cond, msg):
        nonlocal echec
        res.append(("ok " if cond else "ÉCHEC ") + msg); print(res[-1], flush=True)
        if not cond: echec = True

    ch = chargeur(dossier)
    if ch is None:
        note(False, "%s : pas de chargeur par segments (ancienne construction ?)" % dossier); return True
    S, C, X, U, K = ch["S"], ch["C"], ch["X"], ch["U"], ch["K"]
    sx = lambda L: [i for i in L if i not in X and i not in K]  # 08.12 : chapitres différés, chargés après le lancement
    # 27.11 (tests à deux niveaux) : niveau rapide (pas > 1) = premier écran seulement, sans « tout le code »,
    # empreinte sur une notion sur `pas` ; ordre des segments, lancement et erreurs JS contrôlés pour chaque classe.
    for k in profils + (["nouveau"] if pas > 1 else ["tout", "nouveau"]):
        p = PROFILS.get(k)
        nom = "nouvel élève" if k == "nouveau" else "tout le code (#q-…)" if k == "tout" else k
        if k == "nouveau":
            o = chromium(page_docs(dossier, None), 300000)
            if "echec" in o:
                note(False, "%s : %s" % (nom, o["echec"])); continue
            note(o["startAt"] == U and sx(o["apres"]) == U and not o["err"],
                 "%s : code commun seul avant l'accueil (%d segments)%s" % (nom, len(U), "" if o["startAt"] == U else ", exécutés : %s" % o["startAt"]))
            continue
        ref = chromium(page_src(p, pas), 300000)
        if "echec" in ref or ref.get("err"):
            note(False, "%s : sources : %s" % (nom, ref.get("echec") or ref.get("err"))); continue
        attendu = list(range(len(S))) if k == "tout" else [i for i in C.get(cle(p)) or [] if i not in K] if C.get(cle(p)) else None  # 08.12 : sans chapitre différé (élève sans notion travaillée)
        for ax in ((False,) if pas > 1 else (False, True)):
            o = chromium(page_docs(dossier, p, tout=(k == "tout"), apres_x=ax, pas=pas), 300000)
            quand = "après le paquet x" if ax else "premier écran"
            if "echec" in o:
                note(False, "%s (%s) : %s" % (nom, quand, o["echec"])); continue
            d = compare(ref, o, registres=(k == "tout" and ax))
            if not ax and k != "tout":  # 11.12 (/entretien, defis.js par classe) : défis de la classe = défis des sources dont elle a le générateur
                rd, od = (ref.get("dfx") or {}).get("defis") or [], o.get("dfx") or {}
                gen, charges = set(od.get("gen") or []), set(od.get("defis") or [])
                manq = [i for i in rd if i in gen and i not in charges]
                note(bool(rd) and not manq, "%s : défis (DEFIS) : %d chargés sur %d, %d enregistrés (générateur présent), %s" % (
                    nom, len(charges), len(rd), len([i for i in rd if i in gen]), "aucun manquant" if not manq else "MANQUANTS : %s" % manq[:12]))
            note(attendu is not None and o["startAt"] == attendu and sx(o["apres"]) == sx(attendu) and not d and not o["err"],
                 "%s (%s) : %d segments exécutés dans l'ordre des sources avant l'app%s, %d notions, empreinte %s%s%s" % (
                     nom, quand, len(o["startAt"]), "" if o["startAt"] == attendu else " (ATTENDU %s, EXÉCUTÉS %s)" % (attendu, o["startAt"]),
                     len(o.get("q", {})), "identique aux sources" if not d else "DIFFÉRENTE des sources (%d : %s)" % (len(d), ", ".join(d[:12])),
                     "" if sx(o["apres"]) == sx(attendu) else ", segments exécutés APRÈS le lancement : %s" % o["apres"],
                     ", erreurs JS : %s" % o["err"][:3] if o["err"] else ""))
    if pas == 1:  # 08.12 : chapitres à la demande (classes qui en ont)
        for k in profils:
            if k in PROFILS and PROFILS[k]: chapitres(dossier, k, note)
    return echec


def main():
    a = sys.argv[1:]
    if not a or a[0] == "taille":
        taille(a[1:] or [DOCS]); return
    if a[0] in ("ordre", "empreinte"):
        prof = a[a.index("--profils") + 1].split(",") if "--profils" in a else [k for k in PROFILS if k != "nouveau"]
        d = Path(a[a.index("--dossier") + 1]) if "--dossier" in a else DOCS
        pas = int(a[a.index("--rapide") + 1]) if "--rapide" in a else 1
        sys.exit(1 if ordre(prof, d, pas) else 0)
    print(__doc__)


if __name__ == "__main__":
    main()
