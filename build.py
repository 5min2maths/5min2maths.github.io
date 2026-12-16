#!/usr/bin/env python3
"""Assemble l'app en un seul fichier HTML.
dist/5min2maths.html : page pour un lien claude.ai (sans <html>/<head>, ajoutés à la publication)
dist/index.html      : document complet, prêt pour un hébergement statique (GitHub Pages, Netlify…)
"""
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
# 15.12 (/entretien poids, ordre regroupé ; tools/poids.md, rapport tools/archive/entretien_poids_15-12.md) : fichiers SANS dépendance
# d'ordre entre eux (écritures disjointes dans les registres, mesurées morceau par morceau ; empreinte identique classe par classe)
# rapprochés par groupe de classes : leçons actives act_* (sauf 9e et 6e FR / sauf 9e / toutes ; act_11d.js reste APRÈS act_ch11c.js :
# tous deux écrivent ACTIVE.rac), ch11_fct.js après ch11_litt.js, ch11_thales.js après ch11_proba.js, ch1c_geo.js après ch1c_trig.js,
# defis.js après riche.js. ch1c_arg.js / ch1c_trous.js NON permutés (ordre de NOTIONS). 16.12 : riche_11b.js NON déplacé (gardé avant
# riche_11c.js) : il changeait l'ordre des clés de RICH, et richChapter (src/riche.js) départage les banques à égalité par cet ordre.
# Équivalence vérifiée le 16.12 classe par classe (valeur finale de chaque clé de chaque global identique ; ordre des clés seul
# changé dans ACTIVE, VAR, VARX, PROB_EXTRA, jamais parcourus dans un ordre qui compte ; rapport tools/archive/entretien_poids_16-12.md).
# Moins de segments par classe (gzip fichier par fichier) : −5,5 à −8,3 Ko gzip pour chaque classe. Contrôle : tools/poids.py ordre.
JS = ["curriculum.js", "ordre.js", "expr.js", "figures.js", "geo.js", "generators.js", "gen2.js", "gen3.js", "variantes.js", "defis_9.js", "defis_910.js", "defis_2c.js", "defis_sec2.js", "competences.js", "referentiel.js", "trx.js", "ch11_prop.js", "ch11_litt.js", "ch11_fct.js", "ch1c_eq.js", "ch1c_sys.js", "ch11_no.js", "ch11_gm.js", "ch11_ang.js", "ch11_proba.js", "ch11_thales.js", "ch1c_no.js", "ch1c_fct.js", "ch1c_alg.js", "ch1c_f2b.js", "ch11_no2.js", "ch1c_trig.js", "ch1c_geo.js", "ch_mp1.js", "ch10_no.js", "ch_mp2.js", "ch_mp3.js", "ch_mp4.js", "fr_lycee.js", "fr_2nde.js", "ch3c_ana.js", "ch3c_geo.js", "ch4c_ana.js", "ch4c_trous.js", "ch2c.js", "ch1c_arg.js", "ch1c_trous.js", "ch1c_argact.js", "ch11_rep3d.js", "perco.js", "primaire.js", "fr_college.js", "fr_1re.js", "fr_3e.js", "fr_tle.js", "fr_fin.js", "fr_trous.js", "fr_couv.js", "ref_matu.js", "ref_fr.js", "ref_co.js", "ref_mp.js", "ref_formes.js", "jesais.js", "riche.js", "defis.js", "riche_11b.js", "riche_11c.js", "riche_1c.js", "riche_sys1c.js", "riche_9.js", "riche_10.js", "riche_mp2.js", "riche_mp1.js", "riche_2c.js", "riche_col34.js", "riche_mp34.js", "reflexion.js", "curieux.js", "histoire.js", "mineraux.js", "badges.js", "backup.js", "qr.js", "lessons.js", "lessons2.js", "dyn.js", "manip.js", "active.js", "act_eq1c.js", "act_sys1c.js", "act_ch11c.js", "act_10a.js", "act_10b.js", "act_prop11.js", "act_litt11.js", "act_ch11b.js", "act_9a.js", "act_9b.js", "act_11d.js", "act_1c.js", "act_mp2.js", "act_mp34.js", "act_2c.js", "act_col34.js", "act_col34b.js", "visu.js", "act_manip.js", "act_manip2.js", "fr_act.js", "sujet.js", "qcm.js", "engine.js", "parents.js", "presente.js", "app.js"]

# 26.11 : nom de l'app centralisé dans src/curriculum.js (APP_NAME, APP_TAGLINE, APP_SHORT, APP_TITLE), reporté ici dans
# le titre de la page et le manifeste de l'app installable.
import re as _re, json as _json
APP = dict(_re.findall(r'^const (APP_[A-Z]+) = "([^"]*)";', (SRC / "curriculum.js").read_text(), _re.M))
assert {"APP_NAME", "APP_TAGLINE", "APP_SHORT", "APP_TITLE"} <= set(APP), "constantes APP_* introuvables dans src/curriculum.js"
head = """<title>""" + APP["APP_TITLE"] + """</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content=\"""" + APP["APP_TAGLINE"] + """ Chaque jour, quelques minutes de maths, à ton niveau.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=JetBrains+Mono:wght@400;600&display=swap">
<style>
""" + (SRC / "style.css").read_text() + (SRC / "parents.css").read_text() + (SRC / "presente.css").read_text() + """
</style>
<script>
window.MathJax = { tex: { inlineMath: [["\\\\(", "\\\\)"]] }, svg: { fontCache: "global" }, startup: { typeset: false, ready() { MathJax.startup.defaultReady(); MathJax.startup.input[0].preFilters.add(({ math }) => { if (window.divSign) math.math = window.divSign(math.math); }); } } };
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.min.js"></script>
"""
body = '<main id="app"></main>\n<script>\n' + "\n".join((SRC / f).read_text() for f in JS) + "\n</script>\n"
# Version (23.11, erreurs JS) : empreinte du contenu, la même que celle du cache hors ligne (sw.js), injectée dans
# const BUILD de src/app.js ; calculée avant l'injection pour rester stable d'une construction à l'autre.
import hashlib
version = hashlib.sha1((head + body + (SRC / "pwa" / "sw.js").read_text()).encode()).hexdigest()[:10]
assert 'const BUILD = "dev";' in body
body = body.replace('const BUILD = "dev";', f'const BUILD = "{version}";', 1)
# 06.12 soir (/entretien, « dist/ plante au démarrage » : ReferenceError « Cannot access 'state' before initialization ») :
# dans UN seul <script>, `typeof state` lu au chargement par un fichier placé avant app.js (getter de TECH, riche_1c.js)
# tombe dans la zone morte du `let state` d'app.js. dist/ = désormais un <script> par fichier source, comme les pages de
# test et docs/ (segments) : même exécution partout. La version (ci-dessus) reste calculée sur le texte d'un seul bloc.
_js = [(SRC / f).read_text() for f in JS]
_js[JS.index("app.js")] = _js[JS.index("app.js")].replace('const BUILD = "dev";', f'const BUILD = "{version}";', 1)
assert all("</script" not in t.lower() for t in _js), "« </script » dans une source : dist/ couperait le script"
body_dist = '<main id="app"></main>\n' + "".join("<script>\n" + t + "\n</script>\n" for t in _js)

# 24.11 (confidentialité) : polices et MathJax hébergés avec l'app (docs/vendor/, licences dans docs/vendor/LICENCES.txt) :
# plus aucune requête vers Google Fonts ni Cloudflare depuis le site publié. Seule dist/5min2maths.html (aperçu claude.ai,
# un seul fichier sans dossier à côté) garde les adresses externes.
import re, shutil
VENDOR = ROOT / "docs" / "vendor"
assert (VENDOR / "mathjax" / "tex-svg.js").exists() and (VENDOR / "fonts" / "fonts.css").exists(), "docs/vendor incomplet"
GF = re.search(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">.*?\n<link rel="stylesheet" href="https://fonts\.googleapis\.com/[^"]+">\n', head, re.S).group(0)
MJ_CDN = "https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.min.js"
MJ = "vendor/mathjax/tex-svg.js"
fonts_css = re.sub(r"/\*.*?\*/\n?", "", (VENDOR / "fonts" / "fonts.css").read_text(), flags=re.S).replace("url(", "url(vendor/fonts/")
fonts_local = ('<link rel="preload" as="font" type="font/woff2" href="vendor/fonts/atkinson-400.woff2" crossorigin>\n'
               "<style>\n" + fonts_css + "</style>\n")
head_local = head.replace(GF, fonts_local).replace(MJ_CDN, MJ)
assert "googleapis" not in head_local and "cdnjs" not in head_local
(ROOT / "dist").mkdir(exist_ok=True)
(ROOT / "dist" / "5min2maths.html").write_text(head + body_dist)
(ROOT / "dist" / "index.html").write_text(
    '<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    + head_local + "</head>\n<body>\n" + body_dist + "</body>\n</html>\n")
shutil.copytree(VENDOR, ROOT / "dist" / "vendor", dirs_exist_ok=True)
# Version GitHub Pages : application installable (manifeste, icônes, cache hors ligne)
# 23.11 (chantier F, chargement ; mesures : tools/mesure_chargement.py) : le code de l'app est servi à part
# (docs/app.js?v=<version>) : le navigateur garde alors le code déjà compilé d'une ouverture à l'autre (cache de code
# de V8, impossible pour un script en ligne de 4 Mo), et le service worker le met en cache dès l'installation.
# Polices : @font-face en ligne (docs/vendor/fonts, font-display: swap), police du texte préchargée ; MathJax :
# docs/vendor/mathjax, chargé par le chargeur ci-dessous (24.11) ; voir tools/chargement.md.
pwa_head = ('<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#2457d6">\n'
            '<link rel="icon" href="favicon.svg" type="image/svg+xml">\n<link rel="icon" href="favicon-32.png" sizes="32x32">\n'
            '<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n'
            '<meta name="apple-mobile-web-app-title" content="' + APP["APP_SHORT"] + '">\n'
            # 29.11 (commentaire de l'auteur : « un petit temps où le fond quadrillé apparaît » entre l'écran de lancement
            # d'Android et l'animation) : app installée, dès le <head>, fond uni #fbfcfe (= background_color du manifeste) et
            # page masquée jusqu'à ce que showSplash (app.js) pose l'animation ; filet de sécurité 6 s.
            '<style>html.pre-splash body{background:#fbfcfe!important}html.pre-splash body>:not(.splash){visibility:hidden}</style>\n'
            '<script>try{var t=localStorage.getItem("m2m-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}</script>\n'
    # 30.11 : aussi dans le navigateur sur tablette / ordinateur (même règle que ecranAuto de src/app.js : 700 px tactile,
    # 1024 px à la souris), une fois par jour (m2m-splash = date du jour) ; app installée : à chaque ouverture.
    '<script>try{var w=innerWidth,c=matchMedia("(pointer: coarse)").matches,j=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);'
    'if(((matchMedia("(display-mode: standalone)").matches||navigator.standalone)||(w>=700&&(c||w>=1024)&&localStorage.getItem("m2m-splash")!==j))&&location.hash.length<=1){'
            'document.documentElement.classList.add("pre-splash");setTimeout(function(){document.documentElement.classList.remove("pre-splash")},6000)}}catch(e){}</script>\n')
# 24.11 (chantier F2, chargement par niveau ; plan : tools/chargement.md) : docs/app.js = code commun ; un paquet par
# niveau (docs/p-<niveau>.js) ; docs/start.js = app.js (démarrage). Le chargeur en ligne charge les paquets requis pour
# le profil (son niveau et les niveaux inférieurs de sa filière), démarre l'app, puis charge les autres en arrière-plan.
# 02.12 (/entretien poids, contenu propre à une classe découpé ; rapport tools/archive/entretien_poids_02-12.md) : fichiers
# rangés dans le paquet des seules classes qui s'en servent, choisis par empreinte (tools/poids.py ordre : questions, leçons,
# registres de la classe, COMPS et compléments, sujets RICH identiques aux sources ; TECH identique à la version d'avant).
#   12s  = à partir de la 1re (jamais en 9e–11e)     11s = à partir de la 11e (jamais en 9e–10e)
#   10p  = à partir de la 10e (jamais en 9e)          9s  = 9e seule (automatismes de fin de primaire)
#   13n  = à partir de la 2e (Collège, MP, France ; jamais en 1re)   13c = idem sans la MP 2e
#   mp34 = MP 3e–4e et France (jamais en MP 1re–2e)  frx = France seule (la MP 2e–4e garde fr_couv.js et fr_1re.js)
DECOUPE_0212 = {
    "primaire.js": "9s",
    "ch1c_fct.js": "12s", "ch1c_f2b.js": "12s", "ch1c_alg.js": "12s", "ch1c_trous.js": "12s", "ch1c_trig.js": "12s", "ch_mp2.js": "12s",
    "ch1c_arg.js": "11s", "ch1c_argact.js": "11s", "ch11_proba.js": "11s", "ch11_rep3d.js": "11s",
    "ch1c_eq.js": "10p", "ch1c_sys.js": "10p", "act_eq1c.js": "10p", "act_sys1c.js": "10p", "ch11_gm.js": "10p", "riche_11c.js": "10p",
    "ch11_no2.js": "10p", "ch11_fct.js": "10p", "act_ch11c.js": "10p", "act_10a.js": "10p", "act_10b.js": "10p",
    "act_mp2.js": "13n", "act_2c.js": "13c", "defis_2c.js": "13c",
    "ch_mp3.js": "mp34", "ch_mp4.js": "mp34", "riche_mp34.js": "mp34", "act_mp34.js": "mp34",
    **{f: "frx" for f in ("fr_fin.js", "fr_2nde.js", "fr_lycee.js", "fr_college.js", "fr_trous.js", "fr_3e.js", "ref_fr.js", "fr_tle.js", "fr_act.js")},
}
def paquet(f):
    # 27.11 (agent poids, tools/poids.md) : histoires, questions curieuses et présentations = paquet « x », chargé en
    # arrière-plan après le premier écran ou à l'ouverture de leur page (withX, src/app.js) ; jamais avant le premier écran.
    if f in ("histoire.js", "curieux.js", "presente.js"): return "x"
    if f in DECOUPE_0212: return DECOUPE_0212[f]
    if f.startswith("fr_"): return "fr"
    if f == "visu.js": return ""  # 04.12 (/app, visualisations à la demande) : registre (titres, VISU.mount) commun ; tables leçon → visualisation
    # dans les morceaux « 11 », « 14 », « cos » ; code des animations : morceau « // @paquet v » (à la demande, comme « x »)
    if f in ("ch3c_ana.js", "act_col34.js", "act_col34b.js", "riche_col34.js"): return "14"  # 24.11 (25.11 : act_col34b.js, 2e série) : leçons actives et séries riches de 3e–4e Collège (paquet 14 : chargé en 3e et en 4e)
    if f == "ch3c_geo.js": return "14"  # 24.11 (agent c3geo) : géométrie vectorielle de l'espace, 3e Collège
    if f.startswith("ch4c"): return "15"  # 24.11 : 4e du Collège
    if f in ("ch_mp1.js", "ch_mp2.js"): return "12"  # 24.11 : versions récentes de notions partagées avec le Collège (sinlaw, trigfn, stats…) : chargées dès la 1re, toutes filières
    if f == "riche_mp2.js": return ""  # définit RX, outils communs aussi utilisés par riche_2c et riche_mp1
    if f == "act_mp2.js": return "13"  # 24.11 : leçons aussi utiles au Collège (droites, trigonométrie en 2e ; stats, quartiles en 4e)
    if f.startswith(("ch_mp", "riche_mp")) or f == "act_mp34.js": return "mp"
    if f == "ref_fr.js": return "fr"  # 25.11 : référentiel France (« Mes compétences » des profils France, 6e–Tle)
    if f == "ref_co.js": return "cos"  # 25.11 (phase CO) ; 30.11 (/entretien poids, référentiel cycle : 35 Ko) : paquet « cos », chargé en 9e–11e seulement
    if f == "ref_mp.js": return "mp"  # 26.11 (phase MP) : objectifs du plan d'études MP (« Mes compétences » en MP 1re–4e)
    if f == "ref_matu.js": return "12s"  # 25.11 : référentiel de compétences du Collège (« Mes compétences » en 1re–4e) ; 30.11 (/entretien poids) : paquet 12s, jamais chargé en 9e–11e
    if f in ("riche_1c.js", "riche_sys1c.js"): return "12s"  # 30.11 (/entretien poids) : banques RICH du Collège (richChapter : grade ≥ 12 seulement)
    if f.startswith(("ch1c", "riche_1c", "riche_sys1c")) or f in ("act_1c.js", "act_eq1c.js", "act_sys1c.js"): return "12"
    if f.startswith("riche_2c") or f == "act_2c.js": return "13"
    if f == "defis_2c.js": return "13"  # 25.11 : défis (niveau 4) propres à la 2e Collège (PROBX, co: [13])
    if f == "defis_sec2.js": return "12"  # 29.11 (/entretien poids) : défis du secondaire II (co / mp), grands problèmes de 11e et 1re Collège (morceau « 11 ») : hors du code commun
    if f == "ch2c.js": return "13"  # 24.11 (agent niv2c) : niveaux de 2e Collège ; après le paquet 12 (ch_mp2.js redéfinit droites et trigeq)
    if f in ("ch11_ang.js", "ch11_thales.js"): return "11s"  # 30.11 : générateurs Angles et Thalès de 11e : chargés à partir de la 11e, jamais en 9e–10e (empreinte identique)
    # riche_11c.js reste au paquet « 11 » (toutes les classes) : sujets pr10 et pct10 servis en 10e, ang11 / thal11 / proba11 en 1re, MP, FR (élève qui
    # coche ces notions en « Je prépare une évaluation ») ; l'empreinte (questions) ne le voit pas : contrôle tests/_rich11.html du 30.11
    # 02.12 : riche_11c.js → paquet « 10p » (DECOUPE_0212 : jamais en 9e ; l'empreinte contrôle les sujets RICH depuis le 01.12)
    if f.startswith(("ch11", "riche_11", "act_ch11")) or f in ("act_prop11.js", "act_litt11.js", "act_11d.js"): return "11"
    if f == "primaire.js": return "9"  # 27.11 (agent primaire) : automatismes de fin de primaire, 9e en grande difficulté seulement
    if f in ("riche_9.js", "act_9a.js", "act_9b.js", "defis_9.js", "defis_910.js"): return "9"  # 25.11 : defis_9.js = défis propres à la 9e (PROBX)
    if f in ("riche_10.js", "act_10a.js", "act_10b.js", "ch10_no.js"): return "10"
    return ""
# 27.11 (agent ordre, tools/poids.md § « Ordre d'exécution ») : la version publiée exécute EXACTEMENT les sources dans
# l'ordre de JS (celui des pages de test et de dist/). Avant : code commun d'abord, paquets ensuite, donc des fichiers
# écrasés au lieu de remplacer (defis.js, act_manip2.js…) et, au premier écran, des générateurs provisoires.
# Désormais : JS découpé en SEGMENTS consécutifs (docs/sNN.js) ; pour chaque classe, le chargeur exécute, dans l'ordre
# des sources, le code commun et les segments des paquets de CLASSES[classe] (ci-dessous), tous AVANT l'app (start.js) ;
# rien d'autre ne s'exécute ensuite (plus de paquets en arrière-plan ; le service worker précache tout). Changement de
# classe (ou page qui a besoin de tout : liens #q-, #l-, présentations, espace parent, #auteur) : rechargement de la page
# avec le bon jeu de segments (ensurePacks). Le paquet « x » (histoires, curieux, présentations), indépendant, peut
# s'ajouter à la fin à la demande (withX). Contrôle : tools/poids.py ordre (dans la suite), tools/poids.py empreinte.
# CLASSES[c] = paquets (étiquettes de paquet()) dont dépendent les questions de la classe c, choisis avec
# tools/poids.py empreinte (questions, leçons, registres de la classe identiques à ceux des sources complètes).
NIV = ["9", "10", "11", "12", "13", "14", "15", "mp", "fr"]
# 29.11 (/entretien poids) : paquets propres à UNE classe (banques RICH à grades, invisibles ailleurs : richChapter,
# src/riche.js) : « 9s » = 9e seule, « 10s » = 10e seule ; ni la France ni les autres classes ne les chargent (tout le code,
# liens #q-…, les a toujours).
SEULS = ["9s", "10s", "11s", "11o", "12s", "12o", "13o", "14o", "15o", "cos", "10p", "13n", "13c", "mp34", "frx", "fr6", "fr5", "fr4", "fr3", "fr10", "fr11", "fr12"]  # 05.12 nuit (suite) : « fr12 » = Tle française seule  # 05.12 nuit (/contenu) : « fr11 » = 1re française seule (morceau de fr_act.js)  # 04.12 après-midi (/contenu) : « fr10 » = 2nde française seule (morceau de fr_act.js)  # 04.12 (/contenu) : « fr3 » = 3e française seule (morceau de fr_act.js, chargé avec fr6, fr5, fr4)  # 03.12 soir (/contenu) : « fr5 » = 5e française seule (morceau de fr_act.js, chargé avec fr6) ; « fr6 » = 6e française seule (morceau de fr_act.js)  # 02.12 : 10p, 13n, 13c, mp34, frx (DECOUPE_0212)  # 03.12 (/contenu) : « 15o » = 4e Collège seule (morceau de riche_col34.js)  # 03.12 (/contenu) : « 13o » = 2e Collège seule (morceau de riche_2c.js) ; « 14o » = 3e Collège seule (morceau de riche_col34.js)  # 02.12 (/contenu) : « 12o » = 1re Collège seule (formes « prêtes pour le test », morceau de riche_1c.js)  # 30.11 : « 12s » = à partir de la 1re (Collège, MP, France), jamais en 9e–11e ; « cos » = CO 9e–11e seulement (REF_CO)
CLASSES = {  # mesures du 27.11 (tools/poids.md) : paquets de la classe et des classes inférieures (chargeur du 24.11), plus
    # ceux qui redéfinissent ses notions : 10, 11, 12 en 9e–11e (ch10_no, ch11_*, ch1c_*) ; 13 en 1re (ch2c.js : absval) ;
    # fr en MP 2e–4e (fr_couv.js : quartiles). Vérifié par tools/poids.py ordre (suite de tests).
    "9": ["9", "9s", "10", "11", "12", "cos"], "10": ["9", "10", "10s", "11", "12", "cos"], "11": ["9", "10", "11", "11s", "11o", "12", "cos"],
    "12": ["9", "10", "11", "12", "13", "11s", "12s", "12o"], "13": ["9", "10", "11", "12", "13", "11s", "12s", "13o"],
    "14": ["9", "10", "11", "12", "13", "14", "11s", "12s", "14o"], "15": ["9", "10", "11", "12", "13", "14", "15", "11s", "12s", "15o"],
    "12mp": ["9", "10", "11", "12", "mp", "11s", "12s"], "13mp": ["9", "10", "11", "12", "13", "mp", "fr", "11s", "12s"],
    "14mp": ["9", "10", "11", "12", "13", "14", "mp", "fr", "11s", "12s"], "15mp": NIV + ["11s", "12s"], "FRc": NIV + ["11s", "12s"], "FRl": NIV + ["11s", "12s"],  # 02.12 : France collège (6e–3e) / lycée (2nde–Tle)
}
# 02.12 (DECOUPE_0212) : paquets découpés, ajoutés aux classes qui s'en servent.
for _c in CLASSES:
    CLASSES[_c] = CLASSES[_c] + (["10p"] if _c != "9" else []) + (["13n"] if _c in ("13", "14", "15", "13mp", "14mp", "15mp", "FRc", "FRl") else []) \
        + (["13c"] if _c in ("13", "14", "15", "14mp", "15mp", "FRc", "FRl") else []) + (["mp34"] if _c in ("14mp", "15mp", "FRc", "FRl") else []) + (["frx"] if _c in ("FRc", "FRl") else [])
CLASSES["FR5"] = CLASSES["FRc"] + ["fr6", "fr5"]  # 03.12 soir (/contenu) : 5e française = collège français + formes de 6e (reprises) + formes de 5e (morceau « fr5 »)
CLASSES["FR4"] = CLASSES["FRc"] + ["fr6", "fr5", "fr4"]  # 04.12 (/contenu) : 4e française = collège français + formes de 6e et de 5e (reprises) + formes de 4e (morceau « fr4 »)
CLASSES["FR3"] = CLASSES["FRc"] + ["fr6", "fr5", "fr4", "fr3"]  # 04.12 (/contenu) : 3e française = collège français + formes de 6e, 5e et 4e (reprises) + formes de 3e (morceau « fr3 »)
CLASSES["FR10"] = CLASSES["FRl"] + ["fr10"]  # 04.12 après-midi (/contenu) : 2nde française = lycée français + formes de 2nde (morceau « fr10 » de fr_act.js)
CLASSES["FR12"] = CLASSES["FRl"] + ["fr12"]  # 05.12 nuit (/contenu) : Tle française = lycée français + formes de Tle (morceau « fr12 » de fr_act.js)
CLASSES["FR11"] = CLASSES["FRl"] + ["fr11"]  # 05.12 nuit (/contenu) : 1re française = lycée français + formes de 1re (morceau « fr11 » de fr_act.js)
CLASSES["FR6"] = CLASSES["FRc"] + ["fr6"]  # 03.12 soir (/contenu) : 6e française = collège français + formes de 6e (morceau « fr6 » de fr_act.js), 6e seule
TOUS = list(CLASSES)
assert all(set(v) <= set(NIV + SEULS) for v in CLASSES.values())
# 29.11 (/entretien poids) : un fichier source peut être découpé en MORCEAUX consécutifs par des lignes
# « // @paquet <étiquette> » (colonne 0, entre deux instructions de premier niveau) : le morceau qui suit va dans ce
# paquet (« - » : retour au paquet du fichier, paquet()). Les pages de test et dist/ chargent toujours le fichier entier :
# même code, même ordre. Seule la version publiée (docs/) range chaque morceau dans le segment de son paquet.
# 02.12 (/entretien poids) : morceau retiré de certaines classes (empreinte identique, tools/poids.py ordre) : étiquette
# dérivée « <paquet>-<classes retirées> », ajoutée aux classes qui gardent le paquet d'origine.
RETIRE_0212 = {  # mesures du 02.12 (empreinte de chaque classe sans le morceau, puis toutes ensemble)
    "act_2c.js": ["FRc"],
    "act_col34.js": ["FRc"],
    "act_col34b.js": ["FRc"],
    "act_mp34.js": ["FRc", "FRl"],
    "ch11_rep3d.js": ["13mp", "FRc", "FRl"],
    "ch11_litt.js@2": ["12mp", "13mp", "14mp", "15mp", "FRc", "FRl"],  # 09.12 (/contenu) : litecr, litinterp, litequiv (11e, paquet 11s) : ni MP ni France ; 15.12 : @2 (morceau « 11o » inséré avant)
    "ch1c_alg.js": ["FRc"],
    "ch1c_arg.js": ["13mp", "FRc", "FRl"],
    "ch1c_argact.js": ["13mp", "FRc", "FRl"],
    "ch1c_f2b.js": ["FRc"],
    "ch1c_trous.js": ["13mp", "FRc", "FRl"],
    "ch2c.js": ["FRc"],
    "ch3c_ana.js": ["FRc"],
    "ch3c_geo.js": ["FRc"],
    "ch4c_ana.js": ["FRc"],
    "ch4c_trous.js": ["FRc", "FRl"],
    "ch_mp2.js": ["12"],
    "ch_mp3.js": ["FRc", "FRl"],
    "ch_mp4.js": ["FRc", "FRl"],
    "defis_2c.js": ["FRc"],
    "fr_lycee.js": ["FRc"],
    "fr_tle.js": ["FRc"],
    "riche_2c.js": ["13mp", "FRc"],
    "riche_col34.js": ["FRc"],
    "riche_mp1.js": ["FRc", "FRl"],
    "riche_mp34.js": ["FRc", "FRl"],
    "riche_mp1.js@1": ["FRc", "FRl"],   # 08.12 (/entretien, chapitres à la demande 2) : morceau = chapitre RICH_mp (fichier entier)
    "riche_mp34.js@1": ["FRc", "FRl"],  # idem
    "riche_mp2.js@2": ["FRc", "FRl"],
    "act_mp34.js@1": ["FRc", "FRl"],    # 08.12 (chapitres à la demande 2) : leçons actives MP 3e (chapitre), comme le fichier
    "act_mp34.js@2": ["FRc", "FRl"],    # leçons actives MP 4e (chapitre)   # banques de la MP 2e (paquet mp, chapitre RICH_mp) : jamais en France (track « mp »)
    "reflexion.js@4": ["12", "13", "14", "15", "12mp", "13mp", "14mp", "15mp", "FRc", "FRl"],  # 16.12 (/contenu, pilote 1) : formes de réflexion de 10e–11e (paquet 10p, chapitre à la demande) : 10e et 11e seulement
    "reflexion.js@7": ["11"],  # 16.12 (/contenu, pilote 2) : modèle en barres (paquet cos, chapitre à la demande fractout pct probeq) : 9e–10e seulement
    "reflexion.js@8": ["11"],  #   (11e : plafond « tous chapitres » à 3 Ko ; morceau @7 = la ligne de marque seule)
    "variantes.js@3": ["9", "10", "11", "12", "13mp", "FRc", "FRl"],
    "variantes.js@4": ["12", "13mp", "FRc", "FRl"],
    "lessons2.js@3": ["FRc", "FRl"],  # 06.12 soir (/contenu) : rappels de technique suisses de 11e–1re (RAPPEL_X) : pas en France
    "lessons2.js@4": ["FRc", "FRl"],  # idem, 2e–4e Collège
    # 11.12 nuit (/entretien, defis.js par classe ; rapport tools/archive/entretien_defis_11-12.md) : défis (DEFIS) rangés dans le
    # paquet des classes qui ont leur générateur (GEN[id] : seule condition d'enregistrement) ; ids des défis enregistrés et
    # tirages identiques classe par classe (sonde de l'archive). @1 = paquet 10p (racprop, recipaff, défis de 1re Collège ajoutés).
    "defis.js@2": ["FRc"],         # paquet 14 : dérivées (14, 15, MP 3e–4e, lycée français)
    "defis.js@3": ["FRc"],         # paquet 15 : intégrales, probabilités, ln/exp (15, MP 4e, lycée français)
    "defis.js@4": ["FRc", "FRl"],  # paquet 15 : volrev, matrices, normale, translin (4e Collège, MP 4e)
    "defis.js@5": ["FRc", "FRl"],  # paquet mp34 : défis MP 3e–4e (eqexp, logdef, vectmp…)
}
# 07.12 nuit (/entretien poids France ; rapport tools/archive/entretien_poids_fr_07-12.md) : contenu SUISSE retiré du premier
# chargement des classes françaises (FRc → 6e–3e, FRl → 2nde–Tle), choisi par empreinte (tools/poids.py ordre : questions,
# leçons, registres de la classe, sujets RICH identiques aux sources) ; les classes suisses chargent exactement les mêmes
# fichiers qu'avant. Plafonds de tests/poids.html NON relevés.
RETIRE_FR_0712 = {
    "ref_matu.js": ["FRc", "FRl"],  # référentiel du Collège de Genève : « Mes compétences » d'un profil France lit REF_FR seulement
    "ref_mp.js": ["FRc", "FRl"],    # référentiel MP (src/referentiel.js : SYS.MP ne s'applique qu'à un profil CH MP)
    "ref_fr.js@1": ["FRc"],         # lignes du lycée de REF_FR (tools/ref_fr.py) : 6e–3e n'affichent que les années 6 à 9
    "ref_formes.js@1": ["FRc", "FRl"],  # 07.12 soir (/entretien, découpage par classe) : formes du référentiel du Collège (REF_FORMES.MATU), comme ref_matu.js
}
for _f, _sans in RETIRE_FR_0712.items():
    assert _f not in RETIRE_0212, _f
    RETIRE_0212[_f] = list(_sans)
for _v in RETIRE_0212.values():  # 03.12 soir : la 6e française (FR6) perd les mêmes morceaux que le collège français
    if "FRc" in _v: _v.extend(["FR6", "FR5", "FR4", "FR3"])
    if "FRl" in _v: _v.extend(["FR10", "FR11", "FR12"])  # 04.12 après-midi : la 2nde française perd les mêmes morceaux que le lycée français
# 07.12 soir (/entretien, DÉCOUPAGE FRANCE PAR CLASSE, décision de l'enseignant ; rapport tools/archive/entretien_decoupage_fr_07-12.md) :
# chaque classe française (FR6 = 6e, FR5 = 5e, FR4 = 4e, FR3 = 3e, FR10 = 2nde, FR11 = 1re, FR12 = Tle) ne charge au premier écran que
# ce qui sert à SON catalogue (sa classe, les classes antérieures qu'elle reprend : againFR, FR_SHOW, notions « vues »). Choisi par
# empreinte, classe par classe (questions à 10 graines, leçons, registres de la classe, sujets RICH, écran « Mes compétences » :
# lignes, liens et formes) ; tout le code (#q-…, #l-…) charge toujours tout. Les profils suisses gardent exactement les mêmes sources.
#   RETIRE_FR_CLASSE : morceaux d'autres classes (segments entiers, choisis par empreinte classe par classe) ; RETIRE_FR_MORCEAU : morceau (fichiers fr_* et ch4c_ana.js découpés en
#   IIFE successives qui partagent leurs noms par un objet global, sans changer le contenu ni l'ordre d'exécution).
FR_COL = ["FR6", "FR5", "FR4", "FR3"]
FR_TOUS = ["FRc", "FRl"] + FR_COL + ["FR10", "FR11", "FR12"]
RETIRE_FR_MORCEAU = {
    "fr_2nde.js@1": FR_COL,   # notions de 2nde (probcond, tabsignes, tauxevol, vect3e, fref, algopy)
    "fr_fin.js@1": FR_COL,    # notions du lycée (compdiff, posrelc, intmaj, suiteint)
    "fr_3e.js@1": FR_COL,     # notions du lycée (vecgeo, tabvar)
    "ch4c_ana.js@1": FR_TOUS, # notions de 4e Collège sans place en France ; même groupe que ch4c_trous.js : aucun segment de plus en 4e
}
RETIRE_FR_CLASSE = {  # morceau → classes françaises qui ne le chargent pas (segments entiers : aucun segment de plus pour la Suisse)
    "defis_sec2.js": ["FR6"],
    "defis_sec2.js@1": ["FR6"],
    "ch1c_eq.js": ["FR6"],
    "ch1c_eq.js@1": ["FR6"],
    "ch1c_eq.js@2": ["FR6"],
    "ch1c_sys.js": ["FR6", "FR5", "FR4"],
    "ch11_gm.js": ["FR6"],
    "ch11_ang.js": ["FR6"],
    "ch11_thales.js": ["FR6"],
    "ch11_proba.js": ["FR6"],
    "ch1c_no.js": ["FR6"],
    "ch1c_fct.js": ["FR6"],
    "ch1c_trig.js": ["FR6", "FR5", "FR4"],
    "ch11_fct.js": ["FR6"],
    "ch_mp2.js": ["FR6"],
    "fr_3e.js": ["FR6", "FR5"],
    "fr_3e.js@2": ["FR6", "FR5"],
    "riche_11c.js": ["FR6"],
    "riche_sys1c.js": ["FR6", "FR5", "FR4"],
    "act_eq1c.js": ["FR6"],
    "act_sys1c.js": ["FR6"],
    "act_ch11c.js": ["FR6"],
    "act_mp2.js": ["FR6"],
    "fr_tle.js": ["FR11"],
}
for _n, _c in RETIRE_FR_CLASSE.items(): RETIRE_FR_MORCEAU[_n] = list(dict.fromkeys(RETIRE_FR_MORCEAU.get(_n, []) + _c))
def retire(k, sans):
    assert k and k != "x" and all(c in CLASSES for c in sans), (k, sans)
    e = k + "-" + "-".join(sans)
    if e not in SEULS:
        SEULS.append(e)
        for c in CLASSES:
            if k in CLASSES[c] and c not in sans: CLASSES[c].append(e)
    return e
MARQUE = re.compile(r"^// @paquet (\S+)[^\n]*\n", re.M)
# 08.12 (/entretien, CHAPITRES À LA DEMANDE ; tools/poids.md § « Chapitres à la demande ») : « // @chapitre id1 id2 … » (colonne 0,
# entre deux instructions de premier niveau, à l'intérieur d'un morceau de paquet) : le morceau qui suit reste dans le paquet
# courant mais devient un CHAPITRE DIFFÉRÉ, son propre segment, chargé avant le premier écran seulement si l'élève a l'une de
# ces notions en classe (« En ce moment en classe »), en préparation, ou déjà travaillée (seen > 0) ; sinon à la demande
# (window.loadChap, src/app.js Chap). « // @chapitre - » : retour au morceau ordinaire du paquet. Drapeau CHAPITRES_DEMANDE :
# False = marques ignorées (construction identique à celle d'avant).
CHAPITRES_DEMANDE = True
MARQUE_CH = re.compile(r"^// @(paquet|chapitre) ([^\n]*)\n", re.M)
CHAP = {}  # morceau (« fichier@n ») → notions du chapitre différé
def morceaux(f):
    t = (SRC / f).read_text()
    m = [(x.start(), x.group(2).split()[0] if x.group(1) == "paquet" else ("@" + " ".join(x.group(2).split("—")[0].split()))) for x in MARQUE_CH.finditer(t)
         if x.group(1) == "paquet" or CHAPITRES_DEMANDE]
    sans_de = lambda n: list(dict.fromkeys(RETIRE_0212.get(n, []) + RETIRE_FR_MORCEAU.get(n, [])))
    if not m: return [(f, retire(paquet(f), sans_de(f)) if sans_de(f) else paquet(f), t)]
    bornes = [(0, "-")] + m
    out = []
    courant = "-"  # étiquette du dernier « @paquet » (les chapitres restent dans ce paquet)
    for j, (a, k) in enumerate(bornes):
        b = bornes[j + 1][0] if j + 1 < len(bornes) else len(t)
        ids = None
        if k.startswith("@"):
            ids = k[1:].split(); k = courant
            if ids == ["-"]: ids = None
            else: assert ids and all(re.fullmatch(r"[A-Za-z0-9_]+", x) for x in ids), (f, ids)
        else: courant = k
        k = paquet(f) if k == "-" else k
        if ids: assert k not in ("", "x", "v"), (f, "chapitre différé hors d'un paquet de classe")
        assert k in ["", "x", "v"] + NIV + SEULS, (f, k)  # 02.12 : « x » = à la demande (sujet blanc EVACOM, src/riche_11c.js)
        n = f if j == 0 else "%s@%d" % (f, j)
        if k in ("", "x", "v"): assert not (RETIRE_0212.get(n) or RETIRE_FR_MORCEAU.get(n)), n  # code commun, paquets à la demande : jamais retirés
        elif sans_de(n): k = retire(k, sans_de(n))
        if t[a:b].strip():
            out.append((n, k, t[a:b]))
            if ids: CHAP[n] = ids
    return out
PIECES = [m for f in JS if f != "app.js" for m in morceaux(f)]
TEXTE = {n: x for n, _, x in PIECES}
def groupe(k):  # k = étiquette de paquet (d'un fichier ou d'un morceau)
    if k in ("", "x", "v"): return k  # 04.12 : « v » = visualisations, à la demande
    return ",".join(c for c in TOUS if k in CLASSES[c])  # paquets requis par les mêmes classes : un seul groupe
    # (un paquet requis par toutes les classes reste hors du code commun : pas chargé pour l'écran d'entrée d'un nouvel élève)
SEG = []  # [nom publié, groupe, fichiers (morceaux : « fichier@n »)]
for f, k, _ in PIECES:  # app.js = start.js
    g = groupe(k) + ("#" + f if f in CHAP else "")  # 08.12 : un chapitre différé = son propre segment (groupe « classes#morceau »)
    if SEG and SEG[-1][1] == g: SEG[-1][2].append(f)
    else: SEG.append([None, g, [f]])
for i, s in enumerate(SEG): s[0] = "s%02d.js" % i  # même règle dans le chargeur (S = nombre de segments)
SEGS_DE = {c: [i for i, s in enumerate(SEG) if s[1] == "" or (s[1] not in ("", "x", "v") and c in s[1].split("#")[0].split(","))] for c in TOUS}
KS = {i: CHAP[s[2][0]] for i, s in enumerate(SEG) if s[2][0] in CHAP}  # 08.12 : segment de chapitre différé → ses notions
assert all(len(SEG[i][2]) == 1 for i in KS)
COMMUN = [i for i, s in enumerate(SEG) if s[1] == ""]
XS = [i for i, s in enumerate(SEG) if s[1] == "x"]
ZS = [i for i, s in enumerate(SEG) if s[1] == "v"]  # 04.12 : code des visualisations (src/visu.js), chargé à la première ouverture
TOUT = list(range(len(SEG)))
for c in TOUS:  # chaque classe : exactement les sources de ses paquets, dans l'ordre de JS
    assert [f for i in SEGS_DE[c] for f in SEG[i][2]] == [n for n, k, _ in PIECES if k == "" or k in CLASSES[c]], c
assert [f for s in SEG for f in s[2]] == [n for n, _, _ in PIECES]
assert "".join(x for _, _, x in PIECES) == "".join((SRC / f).read_text() for f in JS if f != "app.js")  # rien de perdu
app_js = (SRC / "app.js").read_text()
assert 'const BUILD = "dev";' in app_js
loader = """<script>
(function () {
  // Chargement dans l'ordre des sources (27.11, agent ordre ; build.py, tools/poids.md). S = segments (ordre de JS),
  // C = segments de chaque classe, X = paquet « x » (à la demande), U = code commun (nouvel élève),
  // Z = paquet « v » (04.12 : code des visualisations, chargé à la première ouverture d'une visualisation, VISU.load).
  var V = "%(v)s", S = %(S)s, C = %(C)s, X = %(X)s, U = %(U)s, Z = %(Z)s, K = %(K)s, T = [], done = [], mode = "", CK = null;
  // 08.12 (/entretien, chapitres à la demande) : K = segments de CHAPITRE DIFFÉRÉ → leurs notions ; chargés avant le premier
  // écran si l'élève a l'une de ces notions en classe, en préparation ou déjà travaillée, sinon à la demande (loadChap).
  // 07.12 soir (/entretien, découpage par classe) : S = NOMBRE de segments, noms s00.js, s01.js… (−0,3 Ko gzip pour chaque classe)
  for (var i = 0, n = S; i < n; i++) T.push(i);
  for (var k in K) K[k] = K[k].split(" ");
  // 09.12 (/entretien, chapitres à la demande France) : C en plages « 0-30,36-43,55 » (−0,2 Ko gzip pour toutes les classes)
  for (var c in C) C[c] = C[c] ? C[c].split(",").reduce(function (a, r) { var b = r.split("-"), x = +b[0], y = +b[b.length - 1]; for (; x <= y; x++) a.push(x); return a; }, []) : [];
  S = T.map(function (i) { return "s" + (i < 10 ? "0" : "") + i + ".js"; });
  window.__segs = done; window.__segNames = S; window.__ordre = { S: S, C: C, X: X, U: U, Z: Z, K: K }; // pour les tests
  function cle(p) {
    if (!p || typeof p !== "object") return null;
    if (p.system === "FR") { var f = +p.grade === 6 && C.FR6 ? "FR6" : +p.grade === 7 && C.FR5 ? "FR5" : +p.grade === 8 && C.FR4 ? "FR4" : +p.grade === 9 && C.FR3 ? "FR3" : +p.grade <= 9 ? "FRc" : +p.grade === 10 && C.FR10 ? "FR10" : +p.grade === 11 && C.FR11 ? "FR11" : +p.grade === 12 && C.FR12 ? "FR12" : "FRl"; return C[f] ? f : null; } // 02.12 : collège 6e–3e / lycée 2nde–Tle
    var g = +p.grade, k = g + (p.track === "mp" && g >= 12 ? "mp" : "");
    return C[k] ? k : null;
  }
  function segs(p) { var k = cle(p); return k ? C[k] : T; } // classe inconnue : tout (= sources complètes)
  function sansX(L) { return L.filter(function (i) { return X.indexOf(i) < 0 && Z.indexOf(i) < 0 && !K[i]; }); } // paquets à la demande (x, v) et chapitres différés : hors du code de la classe
  // Chapitres différés de la classe CK touchant ces notions (toutes si ids est vide), pas encore exécutés.
  function inter(a, b) { return a.some(function (n) { return b.indexOf(n) >= 0; }); }
  // Fermeture : un chapitre n'est jamais exécuté avant un chapitre antérieur (ordre des sources) qui partage une notion avec lui
  // (les formes d'une notion s'enregistrent dans l'ordre des sources : même tirage).
  function ferme(L, pool) { for (var ch = 1; ch;) { ch = 0; pool.forEach(function (j) { if (L.indexOf(j) < 0 && L.some(function (i) { return j < i && inter(K[j], K[i]); })) { L.push(j); ch = 1; } }); } return L.sort(function (x, y) { return x - y; }); }
  function chaps(ids) { var pool = (CK ? C[CK] : []).filter(function (i) { return K[i] && done.indexOf(i) < 0; });
    return ferme(pool.filter(function (i) { return !ids || inter(K[i], ids); }), pool); }
  window.chapOk = function (ids) { return mode === "tout" || !chaps(ids).length; };
  var kc = null; // chargement de chapitres en cours (un à la fois : ordre des sources entre eux)
  window.loadChap = function (ids) {
    // un segment après l'autre, arrêt au premier échec (réseau coupé : jamais un chapitre sans ceux qui le précèdent)
    var go = function () { var L = chaps(ids); return L.length ? L.reduce(function (p, i) { return p.then(function () { return charge([i]); }); }, Promise.resolve()).then(function () { try { window.dispatchEvent(new Event("m2m-chap")); } catch (e) {} }) : Promise.resolve(); };
    kc = (kc || Promise.resolve()).then(go, go);
    return kc;
  };
  // Notions utiles dès le premier écran : chapitre en classe, préparation en cours, notions déjà travaillées.
  function utiles(st) {
    var u = [], n = st && st.notions || {};
    if (st && st.now && st.now.ids) u = u.concat(st.now.ids);
    if (st && st.prep && st.prep.ids) u = u.concat(st.prep.ids);
    for (var id in n) if (n[id] && n[id].seen > 0) u.push(id);
    return u;
  }
  function url(i) { return S[i] + "?v=" + V; }
  // Code exécuté identique à celui des sources pour cette classe (tout, ou exactement ses segments, dans l'ordre).
  window.packsOk = function (p) { if (mode === "tout") return true; var a = sansX(done), b = sansX(segs(p)); return a.length === b.length && a.every(function (x, j) { return x === b[j]; }); };
  window.__m2mMode = function () { return mode; };
  // Segments exécutés dans l'ordre de la liste (téléchargés en parallèle, async = false) ; échec si l'un manque.
  function charge(L) {
    var err = null;
    return Promise.all(L.filter(function (i) { return done.indexOf(i) < 0; }).map(function (i) {
      return new Promise(function (ok) { var s = document.createElement("script"); s.src = url(i); s.async = false;
        s.onload = function () { if (!err) done.push(i); ok(); }; s.onerror = function () { err = err || new Error(S[i]); ok(); }; document.body.appendChild(s); });
    })).then(function () { if (err) throw err; });
  }
  // Classe (classe = true) ou page qui a besoin de tout : si le code exécuté n'est pas exactement le bon, on vérifie que
  // les segments sont disponibles (cache hors ligne ou réseau), puis on recharge la page avec le bon jeu ; l'app reprend
  // le choix de classe (window.__reprise). Sinon (déjà le bon code) : tout de suite.
  window.ensurePacks = function (p, classe) {
    if (classe ? window.packsOk(p) : mode === "tout") return Promise.resolve();
    var L = classe ? segs(p) : T;
    return Promise.all(L.map(function (i) { return fetch(url(i)).then(function (r) { if (!r.ok) throw new Error(S[i]); }); })).then(function () {
      try { sessionStorage.setItem("m2m-ordre", JSON.stringify(classe ? { p: p } : { tout: 1 })); } catch (e) {}
      location.reload();
      return new Promise(function () {});
    });
  };
  // Paquets « x » et « v » à la demande, ajoutés à la fin (indépendants du reste : rien ne les redéfinit, ils ne redéfinissent rien).
  var pk = {};
  window.loadPack = function (k) {
    var L = k === "x" ? X : k === "v" ? Z : null;
    if (!L) return Promise.reject(new Error("paquet " + k));
    if (!pk[k]) pk[k] = charge(L).then(function () { if (k === "x") try { window.dispatchEvent(new Event("m2m-pack")); } catch (e) {} }, function (e) { pk[k] = null; throw e; });
    return pk[k];
  };
  var st = null, o = null;
  try { st = JSON.parse(localStorage.getItem("5m2m.v1")); } catch (e) {}
  try { o = JSON.parse(sessionStorage.getItem("m2m-ordre")); sessionStorage.removeItem("m2m-ordre"); } catch (e) {}
  var first;
  if ((o && o.tout) || /^#(q-|l-|auteur|decouvrir|parents?\\b|enseignants)/.test(location.hash)) first = T; // 04.12 : #v-… = code de la classe + paquet « v »
  else if (o && o.p && cle(o.p)) { window.__reprise = o.p; first = segs(o.p); CK = cle(o.p); }
  else { first = st && st.profile ? segs(st.profile) : U; CK = st && st.profile ? cle(st.profile) : null; }
  if (first === T) mode = "tout";
  else { var ut = utiles(st), pq = first.filter(function (i) { return K[i]; }), garde = ferme(pq.filter(function (i) { return inter(K[i], ut); }), pq);
    first = first.filter(function (i) { return !K[i] || garde.indexOf(i) >= 0; }); }
  // MathJax (24.11) : chez un habitué il est en cache, on le charge tout de suite et l'app attend qu'il soit prêt
  // (pas de TeX brut à l'écran) ; pour une première visite, il vient après l'affichage (il ne prend pas la bande passante du code).
  function mathjax() { if (window.__mj) return; window.__mj = 1; var m = document.createElement("script"); m.src = "%(mj)s"; m.async = true; document.head.appendChild(m); }
  function mjReady(cb) { var t0 = Date.now(); (function w() { if ((window.MathJax && MathJax.typesetPromise) || Date.now() - t0 > 1500) cb(); else setTimeout(w, 30); })(); }
  if (st && st.profile) mathjax();
  function start() {
    window.__packsAtStart = done.slice();
    var s = document.createElement("script"); s.src = "start.js?v=" + V;
    s.onload = function () { var x = function () { window.loadPack("x").catch(function () {}); };
      if ("requestIdleCallback" in window) requestIdleCallback(x, { timeout: 3000 }); else setTimeout(x, 1500); };
    if (st && st.profile) mjReady(function () { document.body.appendChild(s); }); else { document.body.appendChild(s); setTimeout(mathjax, 0); }
  }
  // Un segment manquant (hors ligne, jamais mis en cache) : pas d'app à moitié chargée (elle servirait d'autres questions).
  function echec() {
    var a = document.getElementById("app");
    if (a) a.innerHTML = '<section class="card" style="margin:24px 16px"><h2>Pas de connexion</h2><p>L\\'app n\\'est pas encore entièrement sur cet appareil. Reconnecte-toi, puis réessaie.</p><button type="button" class="btn-primary" onclick="location.reload()">Réessayer</button></section>';
  }
  charge(first).then(start, echec);
})();
</script>
"""
head_docs = head_local.replace('<script src="' + MJ + '"></script>', "")
assert head_docs != head_local, "balise MathJax introuvable dans head"
# 11.12 (/entretien, poids ; tools/poids.md) : CSS publié minifié (commentaires, blancs ; tools/minijs.py minicss), docs/ seulement :
# −12 Ko gzip pour CHAQUE classe. dist/ et les pages de test gardent le CSS source. Équivalence : tests/poids.html (cssText de Chromium).
CSS_SRC = (SRC / "style.css").read_text() + (SRC / "parents.css").read_text() + (SRC / "presente.css").read_text()
assert head_docs.count(CSS_SRC) == 1, "bloc CSS introuvable dans head"
import sys as _sys1; _sys1.path.insert(0, str(ROOT / "tools")); _sys1.dont_write_bytecode = True
from minijs import minicss as _minicss
head_docs = head_docs.replace(CSS_SRC, _minicss(CSS_SRC))
J_ = lambda v: _json.dumps(v, separators=(",", ":"))
def plages(L):  # 09.12 : [0, 1, 2, 5] → « 0-2,5 » (décodé par le chargeur et par tools/poids.py chargeur())
    out, i = [], 0
    while i < len(L):
        j = i
        while j + 1 < len(L) and L[j + 1] == L[j] + 1: j += 1
        out.append(str(L[i]) if j == i else "%d-%d" % (L[i], L[j])); i = j + 1
    return ",".join(out)
# 01.12 (enseignant : « l'icône est là puis s'efface puis l'animation » ; « on ne veut qu'elle ») : l'écran d'ouverture
# est écrit ici, dans le HTML : il s'anime dès le premier affichage (CSS en ligne), au lieu d'attendre le code de l'app
# (fond vide entre l'écran de lancement d'Android et l'animation). Visible seulement si l'en-tête a posé pre-splash
# (style.css, .splash.boot) ; showSplash (src/app.js) le reprend et programme sa fermeture. MÊME balisage que showSplash.
_cur = (SRC / "curriculum.js").read_text()
_lg = lambda k: _re.search(r"^const " + k + r" = '(.*?)';$", _cur, _re.M).group(1)
_nm = APP["APP_NAME"]
_nm = ('<span class="splash-txt-or">' + _nm[:-1] + '</span><span class="splash-sq">²</span>') if _nm.endswith("²") else _nm
splash_boot = ('<div class="splash boot" aria-hidden="true"><div class="splash-ring"><svg class="splash-circle" viewBox="0 0 172 172"><circle cx="86" cy="86" r="82"/></svg>'
    '<div class="splash-nug">' + _lg("LOGO_NUGGET").replace('viewBox="0 0 512 512"', 'viewBox="86 128 344 270"') + '<i class="splash-glint"></i></div>' + _lg("LOGO_SQ2")
    + '<b class="spk s1">✦</b><b class="spk s2">✦</b><b class="spk s3">✦</b></div><div class="splash-txt"><div class="splash-name">' + _nm
    + '</div><div class="splash-tag">' + APP["APP_TAGLINE"] + '</div></div></div>\n'
    # même calcul de taille que showSplash ; hors pre-splash (navigateur sur téléphone, lien direct) : retiré aussitôt
    '<script>(function(){var d=document.currentScript.previousElementSibling;if(!document.documentElement.classList.contains("pre-splash")){d.remove();return}'
    # 02.12 (enseignant : « le texte est en haut ») : au lancement de l'app installée, innerHeight peut valoir 0 ou une valeur
    # provisoire : le placement est refait à chaque changement de taille (et à la première image) tant que l'écran est là.
    'd.dataset.t0=performance.now();var L=function(){if(!d.isConnected)return;var W=innerWidth,H=innerHeight;if(H<200||W<200)return;var t=d.querySelector(".splash-txt"),h=t.offsetHeight,D=Math.max(172,Math.min(.6*W,300,H-h-18-32)),o=Math.max(16,(H-(D+18+h))/2);'
    'd.style.setProperty("--sp-s",String(D/172));d.style.setProperty("--sp-y",Math.round(o+D/2-H/2)+"px");t.style.top=Math.round(o+D+18)+"px"};L();requestAnimationFrame(L);addEventListener("resize",L)})()</script>\n')
import sys as _sys0; _sys0.path.insert(0, str(ROOT / "tools")); from minijs import minify as _minify  # 07.12 soir (/entretien) : chargeur minifié comme les segments (commentaires retirés : −0,8 Ko gzip pour chaque classe)
_ldr = loader % {"v": version, "S": len(SEG), "C": J_({c: plages(L) for c, L in SEGS_DE.items()}), "X": J_(XS), "U": J_(COMMUN), "Z": J_(ZS), "K": J_({str(i): " ".join(v) for i, v in KS.items()}), "mj": MJ}
assert _ldr.startswith("<script>\n") and _ldr.endswith("</script>\n")
docs_body = splash_boot + '<main id="app"></main>\n' + "<script>\n" + _minify(_ldr[len("<script>\n"):-len("</script>\n")], serre=False) + "</script>\n"
(ROOT / "docs").mkdir(exist_ok=True)
(ROOT / "docs" / "index.html").write_text(
    '<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    + pwa_head + head_docs + "</head>\n<body>\n" + docs_body + "</body>\n</html>\n")
# Code de l'app = le script de body, BUILD compris (même contenu que dist/).
PRE = '<main id="app"></main>\n<script>\n'
assert body.startswith(PRE) and body.endswith("\n</script>\n")
# 27.11 (agent poids, tools/poids.md) : code publié minifié (tools/minijs.py : commentaires et indentation retirés,
# sauts de ligne gardés, donc mêmes numéros de ligne dans les erreurs JS ; chaînes, gabarits et regex intacts).
import sys as _sys
_sys.path.insert(0, str(ROOT / "tools")); _sys.dont_write_bytecode = True
from minijs import minify
def ecrire_js(nom, t): (ROOT / "docs" / nom).write_text(minify(t))
for vieux in list((ROOT / "docs").glob("p-*.js")) + list((ROOT / "docs").glob("s[0-9][0-9].js")) + [ROOT / "docs" / "app.js"]:
    vieux.unlink(missing_ok=True)  # anciens paquets (avant le 27.11) et segments d'une construction précédente
for nom, g, fs in SEG:
    ecrire_js(nom, "\n".join(TEXTE[f] for f in fs) + "\n")
ecrire_js("start.js", app_js.replace('const BUILD = "dev";', f'const BUILD = "{version}";', 1))
# Service worker : tous les segments dans le précache d'installation (hors ligne complet, toute classe, dès la 1re visite).
SW = (SRC / "pwa" / "sw.js").read_text()
assert '"./start.js?v=__VERSION__",' in SW
SW = SW.replace('"./start.js?v=__VERSION__",', '"./start.js?v=__VERSION__",\n  ' + ", ".join('"./%s?v=__VERSION__"' % s[0] for s in SEG) + ",", 1)
(ROOT / "docs" / "sw.js").write_text(SW.replace("__VERSION__", version))
# Données de tests/poids.html et de tools/poids.py (fichier généré, hors git) : tailles publiées brutes et gzip,
# segments (fichiers, groupe), segments de chaque classe.
import gzip
POIDS = {"files": {f.name: [len(b), len(gzip.compress(b, 9))] for f in sorted((ROOT / "docs").glob("*.js")) + [ROOT / "docs" / "index.html"] for b in [f.read_bytes()]},
         "seg": SEG, "classes": SEGS_DE, "paquets": CLASSES, "x": XS, "v": ZS, "commun": COMMUN, "chap": {str(i): v for i, v in KS.items()}, "JS": [n for n, _, _ in PIECES] + ["app.js"],
         "css": [CSS_SRC, _minicss(CSS_SRC)]}  # 11.12 : contrôle d'équivalence du CSS publié (tests/poids.html)
(ROOT / "tests" / "_poids_data.js").write_text("window.POIDS = " + _json.dumps(POIDS) + ";\n")
for f in ("icon-192.png", "icon-512.png", "icon-maskable-192.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-32.png", "favicon.svg"):  # 27.11 : logo Pépite² (tools/logo/gen_logos.py)
    shutil.copy(SRC / "pwa" / f, ROOT / "docs" / f)
MAN = _json.loads((SRC / "pwa" / "manifest.webmanifest").read_text())
MAN["name"], MAN["short_name"] = APP["APP_NAME"], APP["APP_SHORT"]
MAN["description"] = APP["APP_TAGLINE"] + " Chaque jour, quelques minutes de maths, à ton niveau."
(ROOT / "docs" / "manifest.webmanifest").write_text(_json.dumps(MAN, ensure_ascii=False, indent=2) + "\n")
(ROOT / "docs" / ".nojekyll").write_text("")
print("dist/5min2maths.html, dist/index.html et docs/index.html (GitHub Pages) :", round(len(head + body) / 1024), "Ko")
